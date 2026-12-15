export type ConversionEventName =
  | "form_submission"
  | "booking_form_submit"
  | "corporate_quote_request"
  | "rental_enquiry_submit"
  | "tour_enquiry_submit"
  | "contact_form_submit"
  | "whatsapp_click"
  | "phone_click"
  | "email_click"
  | "booking_confirmed";

export interface SafeAnalyticsParams {
  form_type?: string;
  trip_type?: string;
  service_slug?: string;
  city?: string;
  cta_location?: string;
  page_path?: string;
  booking_ref?: string;
  value?: number;
  currency?: string;
}

const PII_KEYS = new Set([
  "name",
  "customerName",
  "contactName",
  "email",
  "phone",
  "mobile",
  "address",
  "pickupLocation",
  "dropLocation",
]);

/**
 * Dispatches conversion events to GA4 (gtag) and GTM (dataLayer) without ever sending PII.
 */
export function trackConversionEvent(
  eventName: ConversionEventName,
  params: SafeAnalyticsParams = {}
) {
  if (typeof window === "undefined") return;

  const cleanParams: Record<string, string | number> = {
    page_path: params.page_path || window.location.pathname,
  };

  Object.entries(params).forEach(([k, v]) => {
    if (PII_KEYS.has(k) || v === undefined || v === null || v === "") return;
    if (typeof v === "string" || typeof v === "number") {
      cleanParams[k] = v;
    }
  });

  const w = window as any;
  if (typeof w.gtag === "function") {
    w.gtag("event", eventName, cleanParams);
  }
  if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({
      event: eventName,
      ...cleanParams,
    });
  }
}
