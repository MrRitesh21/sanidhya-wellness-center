import { afterEach, describe, expect, it, vi } from "vitest";
import {
  trackBookingSuccess,
  trackDirectionsClick,
  trackEvent,
  trackPhoneClick,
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

  it("emits call, WhatsApp, and directions events without PII", () => {
    const gtag = vi.fn();
    window.gtag = gtag;

    expect(trackPhoneClick("/")).toBe(true);
    expect(trackWhatsAppClick("/contact")).toBe(true);
    expect(trackDirectionsClick("/lucknow")).toBe(true);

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
