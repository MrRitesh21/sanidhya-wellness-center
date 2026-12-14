import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useReducedMotion } from "motion/react";
import {
  Accessibility,
  ArrowUpRight,
  Clock,
  Leaf,
  MapPin,
  Pause,
  Phone,
  Play,
  Stethoscope,
} from "lucide-react";
import heroMassage from "@/assets/hero-massage.webp";
import heroMassageMobile from "@/assets/hero-massage-mobile.webp";
import heroHerbs from "@/assets/hero-herbs.webp";
import heroHerbsMobile from "@/assets/hero-herbs-mobile.webp";
import heroAcupressure from "@/assets/hero-acupressure.webp";
import heroAcupressureMobile from "@/assets/hero-acupressure-mobile.webp";
import heroWellness from "@/assets/hero-wellness.webp";
import heroWellnessMobile from "@/assets/hero-wellness-mobile.webp";
import { clinic } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";
import { useClinicData } from "@/lib/clinicSync";
import { DEFAULT_DOCTOR } from "@/lib/appointment";
import { cn } from "@/lib/utils";
import { Stars } from "./Stars";

export const HERO_PRIMARY_IMAGE = heroMassage;
export const HERO_PRIMARY_MOBILE_IMAGE = heroMassageMobile;

const HERO_SLIDES = [
  {
    src: heroMassage,
    mobileSrc: heroMassageMobile,
    alt: "Naturopathy practitioner performing herbal lepam therapy with brass bowls and poultice at Sanidhya Naturopathy Center in Jankipuram, Lucknow",
    objectPosition: "object-[74%_24%] sm:object-[68%_center]",
  },
  {
    src: heroHerbs,
    mobileSrc: heroHerbsMobile,
    alt: "Herbal potli pouches, brass botanical bowls, and natural oils prepared at Sanidhya Naturopathy Center",
    objectPosition: "object-[70%_center] sm:object-center",
  },
  {
    src: heroAcupressure,
    mobileSrc: heroAcupressureMobile,
    alt: "Focused foot reflexology and acupressure session at Sanidhya Naturopathy Center, Jankipuram",
    objectPosition: "object-[72%_center] sm:object-center",
  },
  {
    src: heroWellness,
    mobileSrc: heroWellnessMobile,
    alt: "Sunlit natural consultation room surrounded by greenery at Sanidhya Naturopathy Center, Lucknow",
    objectPosition: "object-center",
  },
] as const;

export function Hero() {
  const { pick } = useLanguage();
  const managedClinic = useClinicData();
  const doctorName = managedClinic.doctor_name || DEFAULT_DOCTOR.name;
  const consultationFee = managedClinic.consultation_fee || DEFAULT_DOCTOR.consultationFee;

  const [mounted, setMounted] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [enableCarouselSlides, setEnableCarouselSlides] = useState(false);
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setMounted(true);
    if (prefersReduced) return;
    const warmTimer = window.setTimeout(() => {
      setEnableCarouselSlides(true);
    }, 3500);
    return () => window.clearTimeout(warmTimer);
  }, [prefersReduced]);

  useEffect(() => {
    if (!mounted || prefersReduced || paused) return;
    const timer = window.setInterval(() => {
      setEnableCarouselSlides(true);
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [mounted, prefersReduced, paused]);

  const primarySlide = HERO_SLIDES[0];

  return (
    <div id="top">
      {/* Full-Viewport Minimal Sanctuary Hero */}
      <section className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-forest-deep text-ivory">
        {/* Crossfading Naturopathy Photography — Slide 0 loads alone for fastest LCP */}
        <div className="pointer-events-none absolute inset-0">
          <img
            src={primarySlide.src}
            srcSet={`${primarySlide.mobileSrc} 760w, ${primarySlide.src} 1280w`}
            sizes="100vw"
            alt={primarySlide.alt}
            width={1280}
            height={854}
            fetchPriority="high"
            loading="eager"
            decoding="sync"
            className={cn(
              "hero-image-settle absolute inset-0 h-full w-full object-cover",
              primarySlide.objectPosition,
              prefersReduced
                ? "opacity-100"
                : cn(
                    "transition-[opacity,transform] duration-[1400ms] ease-out",
                    activeSlide === 0 ? "opacity-100 scale-100" : "opacity-0 scale-[1.03]",
                  ),
            )}
          />

          {enableCarouselSlides &&
            !prefersReduced &&
            HERO_SLIDES.slice(1).map((slide, idx) => {
              const index = idx + 1;
              const isActive = activeSlide === index;
              return (
                <img
                  key={slide.src}
                  src={slide.src}
                  srcSet={`${slide.mobileSrc} 760w, ${slide.src} 1280w`}
                  sizes="100vw"
                  alt=""
                  aria-hidden="true"
                  width={1280}
                  height={854}
                  loading="lazy"
                  decoding="async"
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1400ms] ease-out",
                    slide.objectPosition,
                    isActive ? "opacity-100 scale-100" : "opacity-0 scale-[1.03]",
                  )}
                />
              );
            })}
        </div>

        {/* Directional Deep-Forest Contrast Scrim (No Glassmorphism) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(10,27,20,0.82)_0%,rgba(10,27,20,0.68)_52%,rgba(10,27,20,0.92)_100%)] lg:bg-[linear-gradient(96deg,rgba(10,27,20,0.92)_0%,rgba(12,31,23,0.78)_45%,rgba(12,31,23,0.28)_100%)]"
        />

        {/* Minimal Asymmetric Editorial Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-28 sm:px-6 sm:py-32">
          <div className="hero-text-settle max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-forest-deep px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              <Leaf className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{pick("Sector I · Jankipuram, Lucknow", "सेक्टर I · जानकीपुरम, लखनऊ")}</span>
            </p>

            <h1 className="mt-6 font-display text-[2.4rem] font-semibold leading-[1.05] tracking-tight text-ivory text-balance sm:text-5xl lg:text-[4.1rem]">
              {pick("Naturopathy Centre in", "जानकीपुरम, लखनऊ में")}{" "}
              <span className="italic font-medium text-gold">
                {pick("Jankipuram, Lucknow", "प्राकृतिक चिकित्सा केंद्र")}
              </span>
            </h1>

            <p className="mt-4 font-display text-xl font-medium tracking-wide text-ivory/95 sm:text-2xl">
              {pick(
                "Sanidhya Naturopathy Center — Reconnect with Nature, Rediscover Your Wellbeing",
                "सानिध्य नैचुरोपैथी सेंटर — प्रकृति से जुड़ें, स्वस्थ जीवन पुनः पाएं",
              )}
            </p>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-ivory/85 sm:text-lg">
              {pick(
                `OPD day-care consultations with ${doctorName} (₹${consultationFee}, paid at clinic) for hydrotherapy, mud therapy, herbal steam bath, acupressure, Sujok, yoga, and Usui Reiki.`,
                `${doctorName} से 45–60 मिनट के OPD परामर्श (₹${consultationFee} क्लिनिक पर देय) — जल व मिट्टी चिकित्सा, हर्बल स्टीम बाथ, एक्यूप्रेशर, सुजोक, योग और रेकी प्रशिक्षण।`,
              )}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Link
                to="/booking"
                preload="render"
                className="group inline-flex min-h-[50px] items-center justify-between gap-4 rounded-full bg-ivory pl-6 pr-2 py-1.5 text-sm font-semibold text-forest-deep transition-colors duration-150 hover:bg-cream active:scale-[0.98] sm:justify-center"
              >
                <span>{pick("Book OPD Appointment", "OPD अपॉइंटमेंट बुक करें")}</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-deep text-ivory transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>

              <a
                href={clinic.phoneHref}
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full border border-ivory/35 bg-forest-deep px-6 text-sm font-semibold text-ivory transition-colors duration-150 hover:border-ivory hover:bg-ivory hover:text-forest-deep active:scale-[0.98]"
              >
                <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>{pick(`Call ${clinic.phoneDisplay}`, `कॉल ${clinic.phoneDisplay}`)}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Minimal Slide Controls (WCAG Pause + Slide Selectors, Hidden under Reduced Motion) */}
        {mounted && !prefersReduced && (
          <div className="absolute right-4 bottom-20 z-20 flex items-center gap-2 sm:right-6 sm:bottom-8">
            <div className="flex items-center" role="group" aria-label="Hero photography slides">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => {
                    setEnableCarouselSlides(true);
                    setActiveSlide(idx);
                  }}
                  aria-label={`View clinic photograph ${idx + 1} of ${HERO_SLIDES.length}`}
                  aria-current={activeSlide === idx ? "true" : undefined}
                  className="flex min-h-[36px] min-w-[28px] items-center justify-center px-1"
                >
                  <span
                    className={cn(
                      "block h-1.5 rounded-full transition-all duration-300",
                      activeSlide === idx ? "w-6 bg-gold" : "w-2 bg-ivory/45 hover:bg-ivory/80",
                    )}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume background transitions" : "Pause background transitions"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/25 bg-forest-deep text-ivory/90 transition-colors hover:border-ivory/50 hover:text-gold"
            >
              {paused ? (
                <Play className="h-3 w-3" aria-hidden="true" />
              ) : (
                <Pause className="h-3 w-3" aria-hidden="true" />
              )}
            </button>
          </div>
        )}
      </section>

      {/* Minimal Trust Bar Directly Below Hero */}
      <section aria-label="Clinic trust summary" className="border-b border-beige bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-7">
          <div className="grid gap-5 divide-y divide-beige sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            <a
              href={clinic.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-1 pt-1 sm:pt-0 lg:pr-6"
            >
              <div className="flex items-center gap-2">
                <Stars rating={clinic.rating} starClass="h-3.5 w-3.5" />
                <span className="text-sm font-bold text-forest transition-colors group-hover:text-gold-deep tabular-nums">
                  {clinic.rating} / 5.0
                </span>
              </div>
              <span className="text-xs text-muted-foreground">
                {pick(
                  `${clinic.reviewCount} verified Google reviews`,
                  `${clinic.reviewCount} सत्यापित गूगल समीक्षाएं`,
                )}
              </span>
            </a>

            <Link
              to="/consultation-fees"
              className="group flex flex-col gap-1 pt-4 sm:pt-0 lg:px-6"
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-forest group-hover:text-gold-deep">
                <Stethoscope className="h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                <span className="tabular-nums">
                  {pick(
                    `₹${consultationFee} OPD Consultation`,
                    `₹${consultationFee} OPD परामर्श शुल्क`,
                  )}
                </span>
              </div>
              <span className="text-xs text-muted-foreground">
                {pick(
                  "45–60 min evaluation · Paid at clinic",
                  "45–60 मिनट परामर्श · क्लिनिक पर देय",
                )}
              </span>
            </Link>

            <div className="flex flex-col gap-1 pt-4 sm:pt-0 lg:px-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-forest">
                <Clock className="h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                <span>{pick("Mon–Sat 10 AM – 9:30 PM", "सोम–शनि सुबह 10 – रात 9:30")}</span>
              </div>
              <span className="text-xs text-muted-foreground">
                {pick("Sunday 10:00 AM – 2:00 PM", "रविवार सुबह 10:00 – दोपहर 2:00")}
              </span>
            </div>

            <div className="flex flex-col gap-1 pt-4 sm:pt-0 lg:pl-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-forest">
                <MapPin className="h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                <span>{pick("H-D/98, Sector I, Jankipuram", "H-D/98, सेक्टर I, जानकीपुरम")}</span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <Accessibility className="h-3.5 w-3.5 shrink-0 text-forest" aria-hidden="true" />
                <span>
                  {pick("Wheelchair-accessible ground floor", "भूतल पर सहज प्रवेश व पार्किंग")}
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
