import { afterEach, describe, expect, it, vi } from "vitest";
import {
  trackBookCtaClick,
  trackBookingSuccess,
  trackDirectionsClick,
  trackEvent,
  trackModalEvent,
  trackPhoneClick,
  trackPostBookingWhatsApp,
  trackWhatsAppClick,
} from "@/lib/analytics";

describe("GA4 conversion analytics", () => {
  afterEach(() => {
    delete window.gtag;
  });

  it("no-ops safely when gtag is not initialized", () => {
    expect(trackEvent("test_event", { source_location: "hero" })).toBe(false);
    expect(trackPhoneClick("/booking")).toBe(false);
  });

  it("emits call, WhatsApp, directions, CTA, and modal events without PII", () => {
    const gtag = vi.fn();
    window.gtag = gtag;

    expect(trackPhoneClick("/")).toBe(true);
    expect(trackWhatsAppClick("/contact")).toBe(true);
    expect(trackDirectionsClick("/lucknow")).toBe(true);
    expect(trackBookCtaClick("/services")).toBe(true);
    expect(trackModalEvent("open", "/")).toBe(true);
    expect(trackPostBookingWhatsApp("offline", "/booking")).toBe(true);

    expect(gtag).toHaveBeenNthCalledWith(1, "event", "contact_call_click", {
      event_category: "engagement",
      source_location: "/",
      method: "telephone",
    });
    expect(gtag).toHaveBeenNthCalledWith(2, "event", "contact_whatsapp_click", {
      event_category: "engagement",
      source_location: "/contact",
      method: "whatsapp",
    });
    expect(gtag).toHaveBeenNthCalledWith(3, "event", "directions_click", {
      event_category: "engagement",
      source_location: "/lucknow",
      method: "google_maps",
    });
    expect(gtag).toHaveBeenNthCalledWith(4, "event", "cta_book_click", {
      event_category: "conversion_funnel",
      source_location: "/services",
    });
    expect(gtag).toHaveBeenNthCalledWith(5, "event", "quick_callback_open", {
      event_category: "engagement",
      source_location: "/",
    });
    expect(gtag).toHaveBeenNthCalledWith(6, "event", "post_booking_whatsapp_click", {
      event_category: "conversion_funnel",
      booking_mode: "offline",
      source_location: "/booking",
      method: "whatsapp",
    });
  });

  it("emits book_appointment_success and generate_lead on confirmed booking", () => {
    const gtag = vi.fn();
    window.gtag = gtag;

    trackBookingSuccess({ mode: "offline", sourceLocation: "/booking", isOfflineFallback: false });

    expect(gtag).toHaveBeenCalledWith("event", "book_appointment_success", {
      currency: "INR",
      value: 600,
      booking_mode: "offline",
      source_location: "/booking",
      fallback_token: false,
    });
    expect(gtag).toHaveBeenCalledWith("event", "generate_lead", {
      currency: "INR",
      value: 600,
      booking_mode: "offline",
      source_location: "/booking",
      fallback_token: false,
    });
  });
});
