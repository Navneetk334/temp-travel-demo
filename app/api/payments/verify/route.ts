import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import Razorpay from "razorpay";
import { reconcileCapturedPayment } from "@/lib/payment-reconciliation";

function safeHexEqual(a: string, b: string): boolean {
  if (!a || !b || a.length !== b.length) return false;
  return crypto.timingSafeEqual(Buffer.from(a, "utf8"), Buffer.from(b, "utf8"));
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const razorpay_order_id =
      typeof body?.razorpay_order_id === "string" ? body.razorpay_order_id.trim() : "";
    const razorpay_payment_id =
      typeof body?.razorpay_payment_id === "string" ? body.razorpay_payment_id.trim() : "";
    const razorpay_signature =
      typeof body?.razorpay_signature === "string" ? body.razorpay_signature.trim() : "";

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json({ error: "Missing Razorpay payment parameters" }, { status: 400 });
    }

    const secret = process.env.RAZORPAY_KEY_SECRET || "placeholder_secret";
    const keyId = process.env.RAZORPAY_KEY_ID || "rzp_test_placeholder";

    // 1. Verify Razorpay checkout HMAC-SHA256 signature
    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (!safeHexEqual(expectedSignature, razorpay_signature)) {
      // Invalid checkout signature must NEVER mutate RazorpayPayment or Booking records
      return NextResponse.json({ error: "Invalid payment signature" }, { status: 400 });
    }

    // 2. When live/test Razorpay API keys are configured, verify payment is genuinely CAPTURED
    let expectedAmountPaise: number | undefined;
    let expectedCurrency: string | undefined;
    let fetchedGatewayPayload: unknown;

    const hasRealKeys =
      Boolean(process.env.RAZORPAY_KEY_ID) &&
      Boolean(process.env.RAZORPAY_KEY_SECRET) &&
      keyId !== "rzp_test_placeholder" &&
      secret !== "placeholder_secret";

    if (hasRealKeys) {
      const razorpay = new Razorpay({ key_id: keyId, key_secret: secret });
      const rzpPayment = await razorpay.payments.fetch(razorpay_payment_id);

      if (!rzpPayment || rzpPayment.order_id !== razorpay_order_id) {
        return NextResponse.json(
          { error: "Razorpay payment does not belong to this order" },
          { status: 400 }
        );
      }

      if (rzpPayment.status !== "captured") {
        // Never mark authorized-only or failed payments as settled/confirmed
        return NextResponse.json(
          {
            error: `Payment is in status '${rzpPayment.status}' and has not been captured`,
            status: rzpPayment.status === "authorized" ? "AUTHORIZED_NOT_CAPTURED" : "NOT_CAPTURED",
          },
          { status: rzpPayment.status === "authorized" ? 202 : 400 }
        );
      }

      expectedAmountPaise = Number(rzpPayment.amount);
      expectedCurrency = rzpPayment.currency;
      fetchedGatewayPayload = rzpPayment;
    }

    // 3. Reconcile BOTH RazorpayPayment and Booking atomically
    const result = await reconcileCapturedPayment({
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      razorpaySignature: razorpay_signature,
      expectedAmountPaise,
      expectedCurrency,
      gatewayResponse: fetchedGatewayPayload,
      source: "verify",
    });

    if (!result.ok) {
      const status = result.code === "ORDER_NOT_FOUND" ? 404 : 400;
      return NextResponse.json({ error: result.message, code: result.code }, { status });
    }

    return NextResponse.json({
      success: true,
      message: "Payment verified and booking reconciled successfully",
      bookingId: result.bookingId,
      bookingConfirmedNow: result.bookingConfirmedNow,
      alreadyReconciled: result.alreadyReconciled,
    });
  } catch (error: any) {
    console.error("Razorpay Verify Error:", error);
    return NextResponse.json({ error: "Failed to verify payment" }, { status: 500 });
  }
}
