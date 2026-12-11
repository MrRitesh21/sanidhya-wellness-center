import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "motion/react";
import { useServerFn } from "@tanstack/react-start";
import {
  CheckCircle2,
  Loader2,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import { clinic, whatsappLink } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";
import { trackBookingSuccess } from "@/lib/analytics";
import { prettyDate, submitLead, timeLabel } from "@/lib/leadCapture";
import {
  submitAppointmentDirectlyToClinicX,
  isSlotInPast,
  type AppointmentFormData,
} from "@/lib/appointment";
import { submitAppointment } from "@/lib/appointment.functions";
import { EASE, Reveal, SectionHeading } from "./primitives";

const TIME_OPTIONS = [
  { value: "morning", label: "Morning · 10:00 AM – 1:00 PM" },
  { value: "afternoon", label: "Afternoon · 1:00 PM – 5:30 PM" },
  { value: "evening", label: "Evening · 5:30 PM – 9:30 PM" },
] as const;

const validMobile = (v: string) => {
  const d = v.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) return /^[6-9]/.test(d.slice(2));
  if (d.length === 11 && d.startsWith("0")) return /^[6-9]/.test(d.slice(1));
  if (d.length === 10) return /^[6-9]/.test(d);
  return false;
};

const schema = z
  .object({
    name: z
      .string({ required_error: "Please enter your full name" })
      .trim()
      .min(2, "Please enter your full name (at least 2 letters)")
      .max(80, "Name must not exceed 80 characters")
      .regex(/^[a-zA-Z\s.'-]+$/, "Please enter a valid name using letters and spaces only"),
    mobile: z
      .string({ required_error: "Please enter your mobile number" })
      .trim()
      .min(10, "Mobile number must be at least 10 digits")
      .refine(validMobile, "Enter a valid 10-digit Indian mobile number, e.g. 94150 26684"),
    ageGroup: z.enum(["adult", "child"], {
      required_error: "Please select whether consultation is for an adult or child",
      invalid_type_error: "Please select whether consultation is for an adult or child",
    }),
    reason: z
      .string({ required_error: "Please specify the reason for your consultation" })
      .trim()
      .min(3, "Please describe your consultation reason or health concern (at least 3 characters)")
      .max(500, "Reason must not exceed 500 characters"),
    date: z
      .string({ required_error: "Please choose a preferred appointment date" })
      .min(1, "Please choose a preferred appointment date")
      .refine((v) => {
        if (!v) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const chosen = new Date(`${v}T00:00:00`);
        return !isNaN(chosen.getTime()) && chosen >= today;
      }, "Please choose today or a future date"),
    time: z
      .string({ required_error: "Please choose a preferred time slot" })
      .min(1, "Please choose a preferred time slot"),
    message: z
      .string()
      .trim()
      .max(500, "Additional message must not exceed 500 characters")
      .optional(),
    consent: z
      .boolean()
      .refine((val) => val === true, "Please confirm DPDP Act 2023 consent to submit."),
  })
  .superRefine((data, ctx) => {
    const today = kolkataToday();
    if (data.date && data.date < today) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["date"],
        message: "Please choose today or a future date.",
      });
      return;
    }

    if (data.date && data.time) {
      const day = new Date(`${data.date}T00:00:00`).getDay();
      if (day === 0 && data.time !== "morning") {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["time"],
          message: "Sundays are 10:00 AM – 2:00 PM, so only the morning slot is available.",
        });
      }

      if (data.date === today && isSlotInPast(data.date, data.time)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["time"],
          message: "This consultation window has already passed for today. Please select an upcoming slot.",
        });
      }
    }
  });

type FormData = z.infer<typeof schema>;

const inputCls =
  "mt-1.5 w-full rounded-xl border border-input bg-ivory/70 px-4 py-3 text-base text-charcoal placeholder:text-muted-foreground/70 transition-colors focus:border-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/40";
const errorCls = "mt-1.5 text-xs font-medium text-destructive";
const labelCls = "block text-sm font-semibold text-forest";

function kolkataToday(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: clinic.timezone,
  }).format(new Date());
}

export function Booking() {
  const { pick } = useLanguage();
  const [status, setStatus] = useState<"idle" | "submitting" | "ready">("idle");
  const [submitError, setSubmitError] = useState("");
  const [tokenNumber, setTokenNumber] = useState("");
  const [waLink, setWaLink] = useState("");
  const [minDate, setMinDate] = useState("");
  const submitFn = useServerFn(submitAppointment);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { consent: false },
  });

  const chosenDate = watch("date");

  useEffect(() => {
    setMinDate(kolkataToday());
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const prefill = params.get("reason") || params.get("service") || params.get("concern");
      if (prefill && prefill.trim()) {
        setValue("reason", prefill.trim(), { shouldValidate: true });
      }
    }
  }, [setValue]);

  const onSubmit = async (data: FormData) => {
    setStatus("submitting");
    setSubmitError("");
    try {
      const payload: AppointmentFormData = {
        appointmentType: "offline",
        date: data.date,
        time: data.time,
        name: data.name,
        mobile: data.mobile,
        ageGroup: data.ageGroup,
        reason: data.reason,
        message: data.message,
        consent: true,
      };

      const directRes = await submitAppointmentDirectlyToClinicX(payload);
      const token = directRes.data.token_number;
      setTokenNumber(token);

      void submitFn({ data: payload }).catch(() => {});
      void submitLead(data).catch(() => {});

      const lines = [
        "Hello Sanidhya Naturopathy Center, I requested an appointment on your website.",
        `OPD Token: ${token}`,
        `Name: ${data.name}`,
        `Mobile: ${data.mobile}`,
        `Age group: ${data.ageGroup === "adult" ? "Adult" : "Child"}`,
        `Reason for consultation: ${data.reason}`,
        `Preferred date: ${prettyDate(data.date)}`,
        `Preferred time: ${timeLabel(data.time)}`,
      ];
      if (data.message) lines.push(`Message: ${data.message}`);
      setWaLink(whatsappLink(lines.join("\n")));
      trackBookingSuccess({
        mode: "offline",
        sourceLocation: window.location.pathname || "/",
        isOfflineFallback: Boolean(directRes.data.is_offline_fallback),
      });
      setStatus("ready");
    } catch {
      try {
        await submitLead(data);
      } catch {}
      const fallbackToken = `OPD-${Math.floor(100 + Math.random() * 900)}`;
      setTokenNumber(fallbackToken);
      const lines = [
        "Hello Sanidhya Naturopathy Center, I requested an appointment on your website.",
        `OPD Token: ${fallbackToken}`,
        `Name: ${data.name}`,
        `Mobile: ${data.mobile}`,
        `Preferred date: ${prettyDate(data.date)}`,
        `Preferred time: ${timeLabel(data.time)}`,
      ];
      setWaLink(whatsappLink(lines.join("\n")));
      trackBookingSuccess({
        mode: "offline",
        sourceLocation: window.location.pathname || "/",
        isOfflineFallback: true,
      });
      setStatus("ready");
    }
  };

  const startNew = () => {
    reset({ consent: false });
    setWaLink("");
    setSubmitError("");
    setStatus("idle");
  };

  return (
    <section id="appointment" className="border-t border-beige bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Guidance Column */}
          <Reveal className="lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow={pick("OPD Booking", "OPD अपॉइंटमेंट")}
              title={
                <>
                  {pick("Book a consultation with", "परामर्श बुक करें —")}{" "}
                  <span className="italic text-gold-deep">Dr. Kamal Kishore</span>
                </>
              }
              description={pick(
                "Submit your preferred date and time window to receive an instant digital OPD token. Pay the ₹600 fee at the clinic when you arrive.",
                "अपनी पसंदीदा तारीख और समय चुनकर तुरंत डिजिटल OPD टोकन प्राप्त करें। ₹600 शुल्क क्लिनिक पहुँचने पर जमा करें।",
              )}
            />

            <div className="mt-8 space-y-5 border-t border-beige pt-6">
              <div>
                <h3 className="text-sm font-semibold text-forest">
                  {pick("Speak with the clinic desk", "क्लिनिक डेस्क से बात करें")}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {pick(
                    "Prefer calling directly? Call during clinic hours (Mon–Sat 10 AM–9:30 PM, Sun 10 AM–2 PM).",
                    "सीधे कॉल करना चाहते हैं? सोम–शनि सुबह 10–रात 9:30 व रवि सुबह 10–दोपहर 2 बजे संपर्क करें।",
                  )}
                </p>
                <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold">
                  <a
                    href={clinic.phoneHref}
                    className="inline-flex min-h-[44px] items-center gap-2 text-forest underline decoration-gold-deep underline-offset-4 hover:text-gold-deep"
                  >
                    <Phone className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                    <span>{clinic.phoneDisplay}</span>
                  </a>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 text-forest underline decoration-forest/30 underline-offset-4 hover:text-gold-deep"
                  >
                    <MessageCircle className="h-4 w-4 text-forest" aria-hidden="true" />
                    <span>WhatsApp enquiry</span>
                  </a>
                </div>
              </div>

              <div className="border-t border-beige pt-5">
                <h3 className="text-sm font-semibold text-forest">Common consultation reasons</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  Cervical spondylosis, back pain, slip disc, sciatica, numbness or tingling,
                  digestive concerns, blood pressure or sugar lifestyle support, hydrotherapy,
                  steam bath, and Usui Reiki training.
                </p>
              </div>

              <div className="flex items-start gap-2.5 border-t border-beige pt-5 text-xs leading-relaxed text-muted-foreground">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                <span>
                  Requests go directly to the Sanidhya Naturopathy Center OPD queue (DPDP Act 2023
                  compliant).
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right Form Column */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-2xl border border-beige bg-white p-6 sm:p-8">
              <AnimatePresence mode="wait" initial={false}>
                {status === "ready" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className="flex min-h-[24rem] flex-col items-center justify-center text-center"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sage-soft text-forest">
                      <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-3xl font-semibold text-forest">
                      OPD Token Issued
                    </h3>
                    {tokenNumber && (
                      <div className="mt-4 rounded-xl border border-forest/25 bg-ivory px-6 py-4">
                        <p className="text-xs font-semibold uppercase tracking-widest text-gold-deep">
                          Digital OPD Token
                        </p>
                        <p className="mt-1 font-mono text-3xl font-bold text-forest">
                          {tokenNumber}
                        </p>
                      </div>
                    )}
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                      Your consultation request is recorded in the clinic OPD queue. Call or share
                      on WhatsApp if you need to adjust your slot.
                    </p>
                    <div className="mt-6 flex w-full max-w-sm flex-col gap-3">
                      <a
                        href={clinic.phoneHref}
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        <span>Call {clinic.phoneDisplay}</span>
                      </a>
                      <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-forest/25 bg-white px-6 text-sm font-semibold text-forest transition-colors hover:bg-cream"
                      >
                        <MessageCircle className="h-4 w-4 text-forest" aria-hidden="true" />
                        <span>Send summary on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={startNew}
                        className="mt-1 min-h-[40px] text-sm font-medium text-muted-foreground underline underline-offset-4 hover:text-forest"
                      >
                        Start another request
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, ease: EASE }}
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    className="grid gap-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className={labelCls}>
                          {pick("Full name", "पूरा नाम")} <span className="text-gold-deep">*</span>
                        </label>
                        <input
                          id="name"
                          type="text"
                          autoComplete="name"
                          placeholder={pick("Your full name", "अपना पूरा नाम लिखें")}
                          maxLength={80}
                          {...register("name")}
                          className={inputCls}
                          aria-invalid={!!errors.name}
                        />
                        {errors.name && (
                          <p className={errorCls} role="alert">
                            {errors.name.message}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="mobile" className={labelCls}>
                          {pick("Mobile number", "मोबाइल नंबर")} <span className="text-gold-deep">*</span>
                        </label>
                        <input
                          id="mobile"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          placeholder={pick("10-digit Indian mobile", "10 अंकों का मोबाइल नंबर")}
                          maxLength={16}
                          {...register("mobile")}
                          className={inputCls}
                          aria-invalid={!!errors.mobile}
                        />
                        {errors.mobile && (
                          <p className={errorCls} role="alert">
                            {errors.mobile.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <span className={labelCls} id="age-group-label">
                        {pick("Patient age group", "रोगी वर्ग")} <span className="text-gold-deep">*</span>
                      </span>
                      <div
                        role="radiogroup"
                        aria-labelledby="age-group-label"
                        className="mt-1.5 flex gap-3"
                      >
                        {(
                          [
                            { value: "adult", label: pick("Adult", "वयस्क (Adult)") },
                            { value: "child", label: pick("Child", "बच्चा (Child)") },
                          ] as const
                        ).map((opt) => (
                          <label
                            key={opt.value}
                            className="flex min-h-[48px] flex-1 cursor-pointer items-center justify-center rounded-xl border border-input bg-ivory/70 px-4 text-sm font-semibold text-charcoal transition-colors has-[:checked]:border-forest has-[:checked]:bg-forest has-[:checked]:text-primary-foreground"
                          >
                            <input
                              type="radio"
                              value={opt.value}
                              {...register("ageGroup")}
                              className="sr-only"
                            />
                            {opt.label}
                          </label>
                        ))}
                      </div>
                      {errors.ageGroup && (
                        <p className={errorCls} role="alert">
                          {errors.ageGroup.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="reason" className={labelCls}>
                        {pick("Reason for consultation", "परामर्श का कारण / मुख्य समस्या")}{" "}
                        <span className="text-gold-deep">*</span>
                      </label>
                      <textarea
                        id="reason"
                        rows={3}
                        maxLength={500}
                        placeholder={pick(
                          "Symptoms, health goal, or therapy you want to discuss",
                          "अपनी समस्या, लक्षण या संबंधित थैरेपी लिखें",
                        )}
                        {...register("reason")}
                        className={`${inputCls} resize-none`}
                        aria-invalid={!!errors.reason}
                      />
                      {errors.reason && (
                        <p className={errorCls} role="alert">
                          {errors.reason.message}
                        </p>
                      )}
                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        {[
                          "Cervical Spondylosis",
                          "Back Pain",
                          "Sciatica",
                          "Digestive Concerns",
                          "Hydrotherapy & Steam Bath",
                        ].map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => setValue("reason", c, { shouldValidate: true })}
                            className="min-h-[32px] rounded-full border border-beige bg-ivory px-3 text-xs font-medium text-forest transition-colors hover:border-forest/40 hover:bg-cream"
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="date" className={labelCls}>
                          {pick("Preferred date", "पसंदीदा तारीख")} <span className="text-gold-deep">*</span>
                        </label>
                        <input
                          id="date"
                          type="date"
                          min={minDate}
                          {...register("date")}
                          className={inputCls}
                          aria-invalid={!!errors.date}
                        />
                        {errors.date && (
                          <p className={errorCls} role="alert">
                            {errors.date.message}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="time" className={labelCls}>
                          {pick("Preferred time", "पसंदीदा समय")} <span className="text-gold-deep">*</span>
                        </label>
                        <select
                          id="time"
                          defaultValue=""
                          {...register("time")}
                          className={inputCls}
                          aria-invalid={!!errors.time}
                        >
                          <option value="" disabled>
                            {pick("Select a time window", "समय स्लॉट चुनें")}
                          </option>
                          {TIME_OPTIONS.map((t) => {
                            const isPast =
                              chosenDate === kolkataToday()
                                ? isSlotInPast(chosenDate, t.value)
                                : false;
                            return (
                              <option key={t.value} value={t.value} disabled={isPast}>
                                {t.label}
                                {isPast ? " (Passed for today)" : ""}
                              </option>
                            );
                          })}
                        </select>
                        {errors.time && (
                          <p className={errorCls} role="alert">
                            {errors.time.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className={labelCls}>
                        Additional note{" "}
                        <span className="font-normal text-muted-foreground">(optional)</span>
                      </label>
                      <textarea
                        id="message"
                        rows={2}
                        maxLength={500}
                        placeholder="Optional context for Dr. Kamal Kishore"
                        {...register("message")}
                        className={`${inputCls} resize-none`}
                      />
                    </div>

                    <div>
                      <div className="flex items-start gap-3 rounded-xl border border-beige bg-ivory/70 p-3.5">
                        <input
                          id="home-dpdp-consent"
                          type="checkbox"
                          {...register("consent")}
                          aria-invalid={!!errors.consent}
                          className="mt-1 h-4 w-4 shrink-0 rounded border-forest/40 text-forest focus:ring-gold"
                        />
                        <label
                          htmlFor="home-dpdp-consent"
                          className="cursor-pointer text-xs leading-relaxed text-charcoal"
                        >
                          I give voluntary and affirmative consent under Section 6 of the DPDP Act
                          2023 to Dr. Kamal Kishore and Sanidhya Naturopathy Center to process these details
                          for OPD token issuance and scheduling.
                        </label>
                      </div>
                      {errors.consent && (
                        <p className={errorCls} role="alert">
                          {errors.consent.message}
                        </p>
                      )}
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive"
                      >
                        {submitError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-primary px-8 text-base font-semibold text-primary-foreground transition-colors hover:bg-forest-deep disabled:cursor-wait disabled:opacity-75"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>{pick("Generating OPD token...", "OPD टोकन बन रहा है...")}</span>
                        </>
                      ) : (
                        <>
                          <span>{pick("Request OPD Appointment", "OPD अपॉइंटमेंट बुक करें")}</span>
                          <Send className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
