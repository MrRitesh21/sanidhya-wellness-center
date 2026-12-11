import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Accessibility,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import { clinic, formatTime, fullAddress, getOpenStatus, hours, whatsappLink } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";
import { submitLead } from "@/lib/leadCapture";
import { buildBreadcrumbSchema, buildPageMeta, getRequestOrigin } from "@/lib/seo";
import { Reveal, SectionHeading } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

const validMobile = (v: string) => {
  const d = v.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) return /^[6-9]/.test(d.slice(2));
  if (d.length === 11 && d.startsWith("0")) return /^[6-9]/.test(d.slice(1));
  if (d.length === 10) return /^[6-9]/.test(d);
  return false;
};

const contactSchema = z.object({
  name: z
    .string({ required_error: "Please enter your full name" })
    .trim()
    .min(2, "Please enter your full name (at least 2 letters)")
    .max(80, "Name must not exceed 80 characters")
    .regex(/^[a-zA-Z\s.'-]+$/, "Please enter a valid name using letters and spaces only"),
  phone: z
    .string({ required_error: "Please enter your mobile number" })
    .trim()
    .min(10, "Mobile number must be at least 10 digits")
    .refine(validMobile, "Enter a valid 10-digit Indian mobile number (e.g. 94150 26684)"),
  message: z
    .string({ required_error: "Please enter your message or enquiry" })
    .trim()
    .min(5, "Please enter your message (at least 5 characters)")
    .max(1000, "Message must not exceed 1000 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export const Route = createFileRoute("/contact")({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    return buildPageMeta({
      origin,
      pathname: "/contact",
      title: "Contact & Location | Sanidhya Naturopathy Center, Jankipuram, Lucknow",
      description:
        "Visit Sanidhya Naturopathy Center at H-D/98, Sector I Main Road, Jankipuram, Lucknow 226021. View opening hours, map directions, and contact +91 94150 26684.",
      keywords:
        "Contact Sanidhya Naturopathy Center, Naturopathy clinic Sector I Jankipuram Lucknow, Sanidhya clinic address phone hours",
      schemas: [
        buildBreadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact Sanidhya Naturopathy Center",
          description:
            "Address, opening hours, map directions, and direct callback enquiry for Sanidhya Naturopathy Center in Lucknow.",
        },
      ],
    });
  },
  component: ContactPage,
});

const MAP_EMBED =
  "https://www.google.com/maps?q=Sanidhya%20Naturopathy%20Center%2C%20Sector%20I%2C%20Jankipuram%2C%20Lucknow%2C%20Uttar%20Pradesh%20226021&output=embed";

const DIRECTIONS = [
  {
    from: "From Engineering College Chauraha",
    route:
      "Head north toward Jankipuram on the main arterial road and turn onto Sector I Main Road at Janki Vihar Colony; the clinic is at H-D/98.",
  },
  {
    from: "From Tedhi Pulia / Ring Road",
    route:
      "Take the Jankipuram Ring Road access toward Sector I. Usually 10 to 12 minutes in normal traffic.",
  },
  {
    from: "From Aliganj / Kursi Road",
    route:
      "Drive north along Kursi Road and turn left via the Sector I connector road into Janki Vihar Colony.",
  },
];

function ContactPage() {
  const { pick } = useLanguage();
  const [today, setToday] = useState<string | null>(null);
  const [status, setStatus] = useState<{ open: boolean; label: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  useEffect(() => {
    setToday(
      new Intl.DateTimeFormat("en-GB", {
        timeZone: clinic.timezone,
        weekday: "long",
      }).format(new Date()),
    );
    setStatus(getOpenStatus());
  }, []);

  const onQuickSubmit = async (data: ContactFormData) => {
    setSubmitting(true);
    setError("");
    try {
      const todayIso = new Intl.DateTimeFormat("en-CA", {
        timeZone: clinic.timezone,
      }).format(new Date());

      await submitLead({
        name: data.name,
        mobile: data.phone,
        ageGroup: "adult",
        reason: "General Inquiry / Contact Form",
        date: todayIso,
        time: "morning",
        message: data.message,
      });
      setSubmitted(true);
      reset();
    } catch {
      setError("Unable to submit enquiry right now. Please call us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-20 sm:pt-24">
      <section className="border-b border-beige bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-muted-foreground">
            <Link to="/" className="hover:text-forest">
              {pick("Home", "होम")}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-forest">{pick("Contact", "संपर्क")}</span>
          </nav>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
                {pick("Sector I, Jankipuram, Lucknow", "सेक्टर I, जानकीपुरम, लखनऊ")}
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-forest sm:text-5xl lg:text-6xl">
                {pick("Contact &", "संपर्क एवं")}{" "}
                <span className="italic text-gold-deep">{pick("directions", "क्लिनिक पता")}</span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              {status && (
                <div className="inline-flex items-center gap-2 rounded-full border border-beige bg-white px-4 py-2 text-xs font-semibold text-forest">
                  <span
                    className={cn("h-2 w-2 rounded-full", status.open ? "bg-forest" : "bg-gold-deep")}
                    aria-hidden="true"
                  />
                  <span>{status.label}</span>
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 grid gap-6 border-t border-beige pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <Phone className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                Phone
              </p>
              <a
                href={clinic.phoneHref}
                className="mt-1.5 inline-block text-base font-semibold text-forest hover:text-gold-deep"
              >
                {clinic.phoneDisplay}
              </a>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <MessageCircle className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
                WhatsApp
              </p>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-1 text-base font-semibold text-forest hover:text-gold-deep"
              >
                <span>Message clinic desk</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                Address
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-charcoal">{fullAddress}</p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <Accessibility className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                Visitor Access
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-charcoal">
                Step-free entrance and visitor parking available.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Hours & Map */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                align="left"
                eyebrow="Weekly Schedule"
                title={
                  <>
                    Clinic <span className="italic text-gold-deep">hours</span>
                  </>
                }
              />

              <div className="mt-8 rounded-2xl border border-beige bg-white p-6">
                <div className="flex items-center justify-between border-b border-beige pb-3 text-xs font-medium text-muted-foreground">
                  <span>Day</span>
                  <span>Asia/Kolkata (IST)</span>
                </div>
                <ul className="mt-2 divide-y divide-beige">
                  {hours.map((row) => {
                    const isToday = today === row.day;
                    return (
                      <li
                        key={row.day}
                        className={cn(
                          "flex items-center justify-between py-3 text-sm",
                          isToday && "font-semibold text-forest",
                        )}
                      >
                        <span className="flex items-center gap-2">
                          {row.day}
                          {isToday && (
                            <span className="rounded-full bg-sage-soft px-2 py-0.5 text-[11px] font-semibold text-forest">
                              Today
                            </span>
                          )}
                        </span>
                        <span className="tabular-nums text-charcoal">
                          {formatTime(row.open)} – {formatTime(row.close)}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <Link
                  to="/booking"
                  className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
                >
                  <span>Book OPD Appointment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="flex h-full min-h-[26rem] flex-col overflow-hidden rounded-2xl border border-beige bg-cream">
                <iframe
                  title="Map showing Sanidhya Naturopathy Center in Jankipuram, Lucknow"
                  src={MAP_EMBED}
                  width={800}
                  height={520}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="h-full min-h-[22rem] w-full flex-1 border-0"
                />
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-beige bg-white px-5 py-3.5">
                  <span className="text-xs text-muted-foreground">{fullAddress}</span>
                  <a
                    href={clinic.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-forest px-4 text-xs font-semibold text-ivory transition-colors hover:bg-forest-deep"
                  >
                    <span>Open Directions</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Route Landmarks */}
      <section className="bg-forest py-20 text-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            tone="light"
            align="left"
            eyebrow="Route Landmarks"
            title={
              <>
                Reaching <span className="italic text-gold">Sector I, Jankipuram</span>
              </>
            }
          />

          <div className="mt-10 grid gap-8 border-t border-ivory/15 pt-8 md:grid-cols-3">
            {DIRECTIONS.map((dir) => (
              <div key={dir.from}>
                <Compass className="h-5 w-5 text-gold" aria-hidden="true" />
                <h3 className="mt-3 font-display text-xl font-semibold text-ivory">{dir.from}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/80">{dir.route}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Enquiry Form */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <SectionHeading
            align="left"
            eyebrow="Enquiry Form"
            title={
              <>
                Send a <span className="italic text-gold-deep">callback</span> request
              </>
            }
            description="Ask a question about timings, therapies, or directions."
          />

          <Reveal delay={0.08} className="mt-8">
            <div className="rounded-2xl border border-beige bg-white p-6 sm:p-8">
              {submitted ? (
                <div className="py-6 text-center">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sage-soft text-forest">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-forest">
                    Enquiry Received
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Thank you. The clinic desk will call back on your mobile number.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 min-h-[40px] rounded-full border border-forest/25 px-5 text-xs font-semibold text-forest hover:bg-cream"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onQuickSubmit)} noValidate className="space-y-5">
                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-destructive/30 bg-destructive/10 p-3.5 text-xs font-medium text-destructive"
                    >
                      {error}
                    </div>
                  )}

                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-semibold text-forest">
                      Full name <span className="text-gold-deep">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      maxLength={80}
                      {...register("name")}
                      placeholder="Your full name"
                      className="mt-1.5 w-full rounded-xl border border-input bg-ivory/70 px-4 py-3 text-base text-charcoal focus:border-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/40"
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-destructive" role="alert">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-semibold text-forest">
                      Mobile number <span className="text-gold-deep">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      maxLength={16}
                      {...register("phone")}
                      placeholder="10-digit Indian mobile"
                      className="mt-1.5 w-full rounded-xl border border-input bg-ivory/70 px-4 py-3 text-base text-charcoal focus:border-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/40"
                      aria-invalid={!!errors.phone}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-medium text-destructive" role="alert">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-semibold text-forest">
                      Message <span className="text-gold-deep">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      maxLength={1000}
                      {...register("message")}
                      placeholder="Your question for the clinic desk"
                      className="mt-1.5 w-full resize-none rounded-xl border border-input bg-ivory/70 px-4 py-3 text-base text-charcoal focus:border-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/40"
                      aria-invalid={!!errors.message}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs font-medium text-destructive" role="alert">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep disabled:cursor-wait disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Callback Request</span>
                        <Send className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-2 pt-1 text-xs text-muted-foreground">
                    <ShieldCheck className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                    <span>Confidential enquiry sent directly to the clinic desk.</span>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
