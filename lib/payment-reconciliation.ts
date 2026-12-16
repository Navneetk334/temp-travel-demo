import prisma from "@/lib/prisma";

export type DbPaymentStatus = "PENDING" | "SUCCESS" | "FAILED" | "REFUNDED";

/**
 * Explicit permitted payment state transitions mapped to Prisma PaymentStatus.
 * Prevents any older/out-of-order event from regressing a settled or refunded payment.
 */
export const PERMITTED_PAYMENT_TRANSITIONS: Record<DbPaymentStatus, ReadonlyArray<DbPaymentStatus>> = {
  PENDING: ["PENDING", "SUCCESS", "FAILED"],
  SUCCESS: ["REFUNDED"],
  FAILED: ["FAILED"],
  REFUNDED: [],
};

export function canTransitionPaymentStatus(from: DbPaymentStatus, to: DbPaymentStatus): boolean {
  if (from === to) return true;
  return PERMITTED_PAYMENT_TRANSITIONS[from]?.includes(to) ?? false;
}

export interface ReconcilePaymentInput {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature?: string;
  expectedAmountPaise?: number;
  expectedCurrency?: string;
  gatewayResponse?: unknown;
  source: "verify" | "webhook";
  webhookEventId?: string;
}

export type ReconcilePaymentResult =
  | {
      ok: true;
      alreadyReconciled: boolean;
      bookingConfirmedNow: boolean;
      overcollectionFlagged: boolean;
      paymentId: string;
      bookingId: string;
    }
  | {
      ok: false;
      code:
        | "ORDER_NOT_FOUND"
        | "AMOUNT_MISMATCH"
        | "CURRENCY_MISMATCH"
        | "PAYMENT_ID_CONFLICT"
        | "INVALID_STATE_TRANSITION";
      message: string;
    };

function mergeGatewayMeta(
  existing: unknown,
  incoming: unknown,
  extra: Record<string, unknown>
): Record<string, unknown> {
  const prev =
    existing && typeof existing === "object" && !Array.isArray(existing)
      ? (existing as Record<string, unknown>)
      : {};
  const next =
    incoming && typeof incoming === "object" && !Array.isArray(incoming)
      ? (incoming as Record<string, unknown>)
      : {};
  return { ...prev, ...next, ...extra };
}

/**
 * Idempotently reconciles a captured Razorpay payment and its associated Booking inside a DB transaction.
 * - Uses atomic conditional booking update (WHERE status = 'PENDING') so concurrent requests never double-confirm.
 * - Flags overcollection if a second captured payment settles for a booking that already has a different SUCCESS payment.
 */
export async function reconcileCapturedPayment(
  input: ReconcilePaymentInput
): Promise<ReconcilePaymentResult> {
  return prisma.$transaction(async (tx) => {
    const existingPayment = await tx.razorpayPayment.findUnique({
      where: { razorpayOrderId: input.razorpayOrderId },
      include: { booking: true },
    });

    if (!existingPayment) {
      return {
        ok: false,
        code: "ORDER_NOT_FOUND",
        message: `Payment record for order ${input.razorpayOrderId} not found`,
      };
    }

    if (
      input.expectedCurrency &&
      existingPayment.currency.toUpperCase() !== input.expectedCurrency.toUpperCase()
    ) {
      return {
        ok: false,
        code: "CURRENCY_MISMATCH",
        message: `Currency mismatch: expected ${existingPayment.currency}, got ${input.expectedCurrency}`,
      };
    }

    const dbAmountPaise = Math.round(Number(existingPayment.amount) * 100);
    if (
      typeof input.expectedAmountPaise === "number" &&
      input.expectedAmountPaise !== dbAmountPaise
    ) {
      return {
        ok: false,
        code: "AMOUNT_MISMATCH",
        message: `Amount mismatch: expected ${dbAmountPaise} paise, got ${input.expectedAmountPaise} paise`,
      };
    }

    const currentStatus = existingPayment.status as DbPaymentStatus;
    if (!canTransitionPaymentStatus(currentStatus, "SUCCESS")) {
      return {
        ok: false,
        code: "INVALID_STATE_TRANSITION",
        message: `Cannot transition payment ${existingPayment.id} from ${currentStatus} to SUCCESS`,
      };
    }

    if (
      currentStatus === "SUCCESS" &&
      existingPayment.razorpayPaymentId &&
      existingPayment.razorpayPaymentId !== input.razorpayPaymentId
    ) {
      return {
        ok: false,
        code: "PAYMENT_ID_CONFLICT",
        message: `Order ${input.razorpayOrderId} is already settled with payment ${existingPayment.razorpayPaymentId}`,
      };
    }

    // Detect duplicate webhook event ID if already recorded
    const prevMeta =
      existingPayment.gatewayResponse &&
      typeof existingPayment.gatewayResponse === "object" &&
      !Array.isArray(existingPayment.gatewayResponse)
        ? (existingPayment.gatewayResponse as Record<string, unknown>)
        : {};
    const prevEvents = Array.isArray(prevMeta.processedWebhookEventIds)
      ? (prevMeta.processedWebhookEventIds as string[])
      : [];

    // Check if another order/payment on this booking is already SUCCESS (genuine second captured payment)
    const otherSuccessPayments = await tx.razorpayPayment.findMany({
      where: {
        bookingId: existingPayment.bookingId,
        status: "SUCCESS",
        id: { not: existingPayment.id },
      },
      select: { id: true, razorpayPaymentId: true },
    });
    const overcollectionFlagged = otherSuccessPayments.length > 0;

    // Atomic conditional update: only one concurrent transaction can flip PENDING -> CONFIRMED
    const confirmResult = await tx.booking.updateMany({
      where: {
        id: existingPayment.bookingId,
        status: "PENDING",
      },
      data: {
        status: "CONFIRMED",
      },
    });
    const bookingConfirmedNow = confirmResult.count === 1;

    const alreadyHasEvent =
      Boolean(input.webhookEventId) && prevEvents.includes(input.webhookEventId!);
    const paymentNeedsUpdate =
      currentStatus !== "SUCCESS" ||
      existingPayment.razorpayPaymentId !== input.razorpayPaymentId ||
      (Boolean(input.razorpaySignature) && !existingPayment.razorpaySignature) ||
      overcollectionFlagged;

    if (paymentNeedsUpdate || (input.webhookEventId && !alreadyHasEvent)) {
      const nextEvents =
        input.webhookEventId && !alreadyHasEvent
          ? [...prevEvents, input.webhookEventId].slice(-20)
          : prevEvents;

      const mergedGatewayResponse = mergeGatewayMeta(
        existingPayment.gatewayResponse,
        input.gatewayResponse,
        {
          lastReconciledBy: input.source,
          lastReconciledAt: new Date().toISOString(),
          processedWebhookEventIds: nextEvents,
          ...(overcollectionFlagged
            ? {
                overcollectionReview: true,
                priorSettledPayments: otherSuccessPayments.map((p) => p.razorpayPaymentId || p.id),
              }
            : {}),
        }
      );

      await tx.razorpayPayment.update({
        where: { id: existingPayment.id },
        data: {
          status: "SUCCESS",
          razorpayPaymentId: input.razorpayPaymentId,
          ...(input.razorpaySignature ? { razorpaySignature: input.razorpaySignature } : {}),
          gatewayResponse: mergedGatewayResponse as any,
        },
      });
    }

    return {
      ok: true,
      alreadyReconciled: !paymentNeedsUpdate && !bookingConfirmedNow,
      bookingConfirmedNow,
      overcollectionFlagged,
      paymentId: existingPayment.id,
      bookingId: existingPayment.bookingId,
    };
  });
}

/**
 * Records a payment.failed webhook only for PENDING payments; never regresses SUCCESS or REFUNDED.
 */
export async function reconcileFailedPayment(input: {
  razorpayOrderId: string;
  razorpayPaymentId?: string;
  gatewayResponse?: unknown;
  webhookEventId?: string;
}) {
  return prisma.$transaction(async (tx) => {
    const existing = await tx.razorpayPayment.findUnique({
      where: { razorpayOrderId: input.razorpayOrderId },
    });
    if (!existing) return { ok: false as const, reason: "ORDER_NOT_FOUND" as const };

    const currentStatus = existing.status as DbPaymentStatus;
    if (!canTransitionPaymentStatus(currentStatus, "FAILED")) {
      return { ok: true as const, ignoredRegression: true, status: currentStatus };
    }

    await tx.razorpayPayment.update({
      where: { id: existing.id },
      data: {
        status: "FAILED",
        ...(input.razorpayPaymentId && !existing.razorpayPaymentId
          ? { razorpayPaymentId: input.razorpayPaymentId }
          : {}),
        gatewayResponse: mergeGatewayMeta(existing.gatewayResponse, input.gatewayResponse, {
          lastFailedAt: new Date().toISOString(),
          ...(input.webhookEventId ? { lastFailedEventId: input.webhookEventId } : {}),
        }) as any,
      },
    });

    return { ok: true as const, ignoredRegression: false, status: "FAILED" as const };
  });
}

/**
 * Records a refund event (full or partial). Only transitions SUCCESS -> REFUNDED when full,
 * or preserves SUCCESS with partialRefund audit metadata when partial.
 */
export async function reconcileRefundEvent(input: {
  razorpayPaymentId: string;
  refundAmountPaise?: number;
  gatewayResponse?: unknown;
  webhookEventId?: string;
}) {
  return prisma.$transaction(async (tx) => {
    const existing = await tx.razorpayPayment.findUnique({
      where: { razorpayPaymentId: input.razorpayPaymentId },
    });
    if (!existing) return { ok: false as const, reason: "PAYMENT_NOT_FOUND" as const };

    const currentStatus = existing.status as DbPaymentStatus;
    if (currentStatus !== "SUCCESS" && currentStatus !== "REFUNDED") {
      return { ok: true as const, ignored: true, status: currentStatus };
    }

    const totalPaise = Math.round(Number(existing.amount) * 100);
    const isFullRefund =
      typeof input.refundAmountPaise === "number" ? input.refundAmountPaise >= totalPaise : true;

    const nextStatus: DbPaymentStatus = isFullRefund ? "REFUNDED" : "SUCCESS";

    await tx.razorpayPayment.update({
      where: { id: existing.id },
      data: {
        status: nextStatus,
        gatewayResponse: mergeGatewayMeta(existing.gatewayResponse, input.gatewayResponse, {
          refundType: isFullRefund ? "FULL" : "PARTIAL",
          refundAmountPaise: input.refundAmountPaise ?? totalPaise,
          lastRefundAt: new Date().toISOString(),
          ...(input.webhookEventId ? { lastRefundEventId: input.webhookEventId } : {}),
        }) as any,
      },
    });

    return { ok: true as const, ignored: false, status: nextStatus, isFullRefund };
  });
}
