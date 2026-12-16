import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";
import prisma from "@/lib/prisma";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || "rzp_test_placeholder",
  key_secret: process.env.RAZORPAY_KEY_SECRET || "placeholder_secret",
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const bookingId = typeof body?.bookingId === "string" ? body.bookingId.trim() : "";

    if (!bookingId) {
      return NextResponse.json({ error: "Missing required bookingId" }, { status: 400 });
    }

    // Load trusted booking and existing payments from DB — never trust client-supplied amounts
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: { payments: true },
    });

    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    if (["CONFIRMED", "IN_PROGRESS", "COMPLETED", "CANCELLED"].includes(booking.status)) {
      return NextResponse.json(
        { error: `Booking cannot accept a new payment in status ${booking.status}` },
        { status: 409 }
      );
    }

    const alreadyPaid = booking.payments.some((p) => p.status === "SUCCESS");
    if (alreadyPaid) {
      return NextResponse.json(
        { error: "Booking already has a settled payment" },
        { status: 409 }
      );
    }

    const trustedAmount =
      Number(booking.netAmount) > 0 ? Number(booking.netAmount) : Number(booking.totalAmount);

    if (!Number.isFinite(trustedAmount) || trustedAmount <= 0) {
      return NextResponse.json({ error: "Invalid booking payable amount" }, { status: 400 });
    }

    // If client passed an amount, reject mismatches instead of trusting it
    if (body?.amount !== undefined && body?.amount !== null) {
      const clientAmount = Number(body.amount);
      if (!Number.isFinite(clientAmount) || Math.abs(clientAmount - trustedAmount) > 0.01) {
        return NextResponse.json(
          { error: "Amount mismatch with authoritative booking total" },
          { status: 400 }
        );
      }
    }

    const orderOptions = {
      amount: Math.round(trustedAmount * 100),
      currency: "INR",
      receipt: `receipt_${booking.bookingNumber}`,
    };

    const order = await razorpay.orders.create(orderOptions);

    if (!order || !order.id) {
      throw new Error("Failed to create Razorpay order");
    }

    await prisma.razorpayPayment.create({
      data: {
        bookingId: booking.id,
        razorpayOrderId: order.id,
        amount: trustedAmount,
        currency: "INR",
        status: "PENDING",
      },
    });

    return NextResponse.json({
      orderId: order.id,
      amount: orderOptions.amount,
      currency: orderOptions.currency,
    });
  } catch (error: any) {
    console.error("Razorpay Order Error:", error);
    return NextResponse.json({ error: error.message || "Failed to initiate payment" }, { status: 500 });
  }
}
