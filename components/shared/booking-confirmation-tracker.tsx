"use client";

import { useEffect } from "react";
import { trackConversionEvent } from "@/lib/analytics";

export default function BookingConfirmationTracker({ bookingNumber }: { bookingNumber: string }) {
  useEffect(() => {
    if (!bookingNumber || typeof window === "undefined") return;
    const key = `tt_tracked_booking_${bookingNumber}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
    trackConversionEvent("booking_confirmed", {
      booking_ref: bookingNumber,
      form_type: "razorpay_booking_success",
    });
  }, [bookingNumber]);

  return null;
}
