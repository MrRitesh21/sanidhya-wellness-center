import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Clock,
  ExternalLink,
  FileText,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { OpdBookingFlow } from "@/components/site/OpdBookingFlow";
import { clinic, fullAddress, whatsappLink } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";
import { useClinicData } from "@/lib/clinicSync";
import {
  buildBreadcrumbSchema,
  buildPageMeta,
  buildWebPageSchema,
  getRequestOrigin,
  resolveAbsoluteUrl,
} from "@/lib/seo";
import { Reveal } from "@/components/site/primitives";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/booking")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { reason?: string; service?: string; concern?: string } => ({
    ...(typeof search["reason"] === "string" ? { reason: search["reason"] } : {}),
    ...(typeof search["service"] === "string" ? { service: search["service"] } : {}),
    ...(typeof search["concern"] === "string" ? { concern: search["concern"] } : {}),
  }),
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    return buildPageMeta({
      origin,
      pathname: "/booking",
      title: "Book OPD Appointment & Digital Token | Sanidhya Naturopathy Center",
      description:
        "Book an OPD appointment with Dr. Kamal Kishore at Sanidhya Naturopathy Center, Jankipuram, Lucknow. ₹600 fee paid at clinic, instant digital OPD token, DPDP Act 2023 compliant.",
      keywords:
        "Doctor OPD appointment Lucknow, Dr Kamal Kishore booking, Dr Kamal booking, Naturopathy appointment Jankipuram, Digital OPD token Lucknow",
      schemas: [
        buildBreadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Booking", path: "/booking" },
        ]),
        buildWebPageSchema({
          origin,
          pathname: "/booking",
          type: "MedicalWebPage",
          name: "OPD Appointment Booking — Sanidhya Naturopathy Center",
          description:
            "Book an OPD appointment with Dr. Kamal Kishore at Sanidhya Naturopathy Center, Jankipuram, Lucknow. ₹600 fee paid at clinic, instant digital OPD token, DPDP Act 2023 compliant.",
          extra: {
            potentialAction: {
              "@type": "ReserveAction",
              target: resolveAbsoluteUrl(origin, "/booking"),
              name: "Book OPD Appointment",
            },
          },
        }),
      ],
    });
  },
  pendingMs: 80,
  pendingComponent: BookingPagePending,
  component: BookingPage,
});

function BookingPagePending() {
  return (
    <div className="pt-20 sm:pt-24">
      <section className="border-b border-beige bg-cream py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
            Doctor OPD Scheduling
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-forest sm:text-5xl">
            Book Doctor Consultation
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">Preparing live OPD slots...</p>
        </div>
      </section>
      <section className="bg-ivory py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="min-h-[420px] rounded-2xl border border-beige bg-white p-8 flex items-center justify-center">
            <p className="font-display text-2xl font-semibold text-forest">
              Loading booking slots...
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

const FAQS = [
  {
    q: "Do I need a referral or advance payment?",
    a: "No referral or online advance is required. Reserve your time slot online and pay the ₹600 consultation fee at the clinic after meeting Dr. Kamal Kishore.",
  },
  {
    q: "How long is a typical consultation?",
    a: "First consultations run 45 to 60 minutes so Dr. Kamal Kishore can review past reports, digestion, posture, sleep, and daily schedule.",
  },
  {
    q: "How does the Digital OPD Token work?",
    a: "Once you submit the booking form, a digital OPD token is issued immediately and can be shared to WhatsApp or saved to Google Calendar.",
  },
  {
    q: "Can I book therapies like hydrotherapy or herbal steam baths?",
    a: "Yes. Following your initial consultation, the clinic schedules specific therapy suites suited to your evaluation.",
  },
  {
    q: "How do I reschedule or cancel?",
    a: "Call +91 94150 26684 or message on WhatsApp before your slot to move your appointment.",
  },
];

function BookingPage() {
  const { pick } = useLanguage();
  const managedClinic = useClinicData();
  const search = Route.useSearch();
  const prefilledReason = search.reason || search.service || search.concern || "";

  return (
    <div className="pt-20 sm:pt-24">
      <section className="border-b border-beige bg-cream py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-muted-foreground">
            <Link to="/" className="hover:text-forest">
              {pick("Home", "होम")}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-forest">{pick("Booking", "OPD बुकिंग")}</span>
          </nav>

          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
            {pick(
              "Jankipuram, Lucknow · Instant OPD Token",
              "जानकीपुरम, लखनऊ · तुरंत डिजिटल OPD टोकन",
            )}
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-forest sm:text-5xl">
            {pick("Book Doctor", "डॉक्टर")}{" "}
            <span className="italic text-gold-deep">
              {pick("OPD Consultation", "OPD परामर्श बुक करें")}
            </span>
          </h1>
          <p className="mt-3 text-base text-muted-foreground">
            {managedClinic.doctor_name || "Dr. Kamal Kishore"} · ₹
            {managedClinic.consultation_fee || 600}{" "}
            {pick(
              "fee (pay at clinic) · In-clinic or WhatsApp video consultation.",
              "शुल्क (क्लिनिक पर देय) · क्लिनिक विज़िट या व्हाट्सएप वीडियो परामर्श।",
            )}{" "}
            <Link
              to="/consultation-fees"
              className="font-semibold text-forest underline decoration-gold-deep underline-offset-4 hover:text-gold-deep"
            >
              {pick("View fee details →", "शुल्क विवरण देखें →")}
            </Link>
          </p>
        </div>
      </section>

      <section className="bg-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <OpdBookingFlow initialReason={prefilledReason} />
        </div>
      </section>

      <section className="border-t border-beige bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="space-y-5 lg:col-span-5">
                <h2 className="font-display text-2xl font-semibold text-forest">
                  Before your visit
                </h2>

                <div className="space-y-4 border-t border-beige pt-5">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                    <div className="text-xs">
                      <p className="font-semibold text-forest">Clinic Address</p>
                      <p className="mt-0.5 leading-relaxed text-muted-foreground">{fullAddress}</p>
                      <a
                        href={clinic.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1 font-semibold text-gold-deep hover:text-forest"
                      >
                        <span>Open Google Maps</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                    <div className="text-xs">
                      <p className="font-semibold text-forest">OPD Working Hours</p>
                      <p className="mt-0.5 text-muted-foreground">
                        Mon–Sat: 10:00 AM – 9:30 PM
                        <br />
                        Sunday: 10:00 AM – 2:00 PM
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <FileText
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                      aria-hidden="true"
                    />
                    <div className="text-xs">
                      <p className="font-semibold text-forest">What to Bring</p>
                      <p className="mt-0.5 leading-relaxed text-muted-foreground">
                        Recent blood work, MRI/X-ray reports, and current prescriptions. Wear loose,
                        comfortable clothing.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-beige pt-4 text-xs">
                    <div>
                      <p className="font-semibold text-forest">Need help booking?</p>
                      <p className="text-muted-foreground">{clinic.phoneDisplay}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={clinic.phoneHref}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-beige bg-white text-forest hover:bg-ivory"
                        aria-label={`Call ${clinic.phoneDisplay}`}
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <a
                        href={whatsappLink(
                          "Hello Sanidhya, I have a question regarding my appointment.",
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-ivory hover:bg-forest-deep"
                        aria-label="Chat on WhatsApp"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <h2 className="font-display text-2xl font-semibold text-forest">
                  Booking questions
                </h2>

                <div className="mt-4">
                  <Accordion
                    type="single"
                    collapsible
                    defaultValue="faq-0"
                    className="w-full divide-y divide-beige border-y border-beige"
                  >
                    {FAQS.map((faq, index) => (
                      <AccordionItem
                        key={faq.q}
                        value={`faq-${index}`}
                        className="border-0 bg-transparent"
                      >
                        <AccordionTrigger className="py-4 text-left font-display text-lg font-semibold text-forest hover:no-underline">
                          {faq.q}
                        </AccordionTrigger>
                        <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                          {faq.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                    <span>Appointment data is protected under DPDP Act 2023 regulations.</span>
                  </span>
                  <Link
                    to="/privacy-policy"
                    className="font-semibold text-forest underline underline-offset-4 hover:text-gold-deep"
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    to="/medical-disclaimer"
                    className="font-semibold text-forest underline underline-offset-4 hover:text-gold-deep"
                  >
                    Medical Disclaimer
                  </Link>
                  <Link
                    to="/consultation-fees"
                    className="font-semibold text-forest underline underline-offset-4 hover:text-gold-deep"
                  >
                    Consultation Fees
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
