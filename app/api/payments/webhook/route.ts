import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import {
  reconcileCapturedPayment,
  reconcileFailedPayment,
  reconcileRefundEvent,
} from "@/lib/payment-reconciliation";

function safeHexEqual(a: string, b: string): boolean {
  if (!a || !b || a.length !== b.length) return false;
  return crypto.timingSafeEqual(Buffer.from(a, "utf8"), Buffer.from(b, "utf8"));
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = (req.headers.get("x-razorpay-signature") || "").trim();
    const webhookEventId = (req.headers.get("x-razorpay-event-id") || "").trim() || undefined;

    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || "placeholder_webhook_secret";

    const expectedSignature = crypto
      .createHmac("sha256", webhookSecret)
      .update(rawBody)
      .digest("hex");

    // Invalid webhook signature MUST be rejected before any business-state mutation
    if (!safeHexEqual(expectedSignature, signature)) {
      console.warn("Razorpay Webhook: Invalid Signature received.");
      return new NextResponse("Invalid Signature", { status: 400 });
    }

    const payload = JSON.parse(rawBody);
    const event = payload?.event;

    if (event === "payment.authorized") {
      // Authorized-only payments are NOT captured; booking stays PENDING
      return new NextResponse("Authorized noted (awaiting capture)", { status: 200 });
    }

    if (event === "payment.captured") {
      const paymentEntity = payload?.payload?.payment?.entity;
      const orderId = paymentEntity?.order_id;
      const paymentId = paymentEntity?.id;

      if (!orderId || !paymentId || paymentEntity?.status !== "captured") {
        return new NextResponse("Ignored non-captured payload", { status: 200 });
      }

      const result = await reconcileCapturedPayment({
        razorpayOrderId: orderId,
        razorpayPaymentId: paymentId,
        expectedAmountPaise:
          typeof paymentEntity.amount === "number" ? paymentEntity.amount : undefined,
        expectedCurrency: paymentEntity.currency,
        gatewayResponse: paymentEntity,
        source: "webhook",
        webhookEventId,
      });

      if (!result.ok) {
        if (result.code === "ORDER_NOT_FOUND") {
          console.error(`Razorpay Webhook: ${result.message}`);
          return new NextResponse("Order not found", { status: 200 });
        }
        console.error(`Razorpay Webhook reconciliation rejected: ${result.message}`);
        return new NextResponse(result.message, { status: 400 });
      }

      if (result.alreadyReconciled) {
        return new NextResponse("Already Processed", { status: 200 });
      }

      console.log(
        `Razorpay Webhook: Reconciled payment for order ${orderId} (bookingConfirmedNow=${result.bookingConfirmedNow}, overcollection=${result.overcollectionFlagged})`
      );
    }

    if (event === "payment.failed") {
      const paymentEntity = payload?.payload?.payment?.entity;
      const orderId = paymentEntity?.order_id;
      if (orderId) {
        await reconcileFailedPayment({
          razorpayOrderId: orderId,
          razorpayPaymentId: paymentEntity?.id,
          gatewayResponse: paymentEntity,
          webhookEventId,
        });
      }
    }

    if (event === "refund.processed" || event === "refund.created") {
      const refundEntity = payload?.payload?.refund?.entity;
      const paymentId = refundEntity?.payment_id;
      if (paymentId) {
        await reconcileRefundEvent({
          razorpayPaymentId: paymentId,
          refundAmountPaise:
            typeof refundEntity?.amount === "number" ? refundEntity.amount : undefined,
          gatewayResponse: refundEntity,
          webhookEventId,
        });
      }
    }

    return new NextResponse("OK", { status: 200 });
  } catch (error) {
    console.error("POST /api/payments/webhook error:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
