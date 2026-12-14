/**
 * Privacy-respecting GA4 conversion tracking helper.
 * Emits events to Google Analytics (gtag) when configured via VITE_GA_MEASUREMENT_ID
 * and strictly avoids sending patient PII (names, phone numbers, symptoms).
 */

type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      target: string | Date,
      params?: EventParams,
    ) => void;
    dataLayer?: unknown[];
  }
}

function cleanParams(params: EventParams = {}): Record<string, string | number | boolean> {
  const result: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== "") result[k] = v;
  }
  return result;
}

export function trackEvent(eventName: string, params: EventParams = {}): boolean {
  if (typeof window === "undefined") return false;
  const payload = cleanParams(params);
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, payload);
    return true;
  }
  return false;
}

export function trackPhoneClick(sourceLocation: string): boolean {
  return trackEvent("contact_call_click", {
    event_category: "engagement",
    source_location: sourceLocation,
    method: "telephone",
  });
}

export function trackWhatsAppClick(sourceLocation: string): boolean {
  return trackEvent("contact_whatsapp_click", {
    event_category: "engagement",
    source_location: sourceLocation,
    method: "whatsapp",
  });
}

export function trackDirectionsClick(sourceLocation: string): boolean {
  return trackEvent("directions_click", {
    event_category: "engagement",
    source_location: sourceLocation,
    method: "google_maps",
  });
}

export function trackBookCtaClick(sourceLocation: string): boolean {
  return trackEvent("cta_book_click", {
    event_category: "conversion_funnel",
    source_location: sourceLocation,
  });
}

export function trackModalEvent(action: "open" | "dismiss", sourceLocation: string): boolean {
  return trackEvent(`quick_callback_${action}`, {
    event_category: "engagement",
    source_location: sourceLocation,
  });
}

export function trackPostBookingWhatsApp(
  mode: "offline" | "online" | "quick_callback",
  sourceLocation: string,
): boolean {
  return trackEvent("post_booking_whatsapp_click", {
    event_category: "conversion_funnel",
    booking_mode: mode,
    source_location: sourceLocation,
    method: "whatsapp",
  });
}

export function trackBookingSuccess({
  mode,
  sourceLocation,
  isOfflineFallback,
}: {
  mode: "offline" | "online" | "quick_callback";
  sourceLocation: string;
  isOfflineFallback?: boolean;
}): void {
  const base = {
    currency: "INR",
    value: 600,
    booking_mode: mode,
    source_location: sourceLocation,
    ...(isOfflineFallback !== undefined ? { fallback_token: isOfflineFallback } : {}),
  };
  trackEvent("book_appointment_success", base);
  trackEvent("generate_lead", base);
}
