import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/clinic";
import { SERVICES_HI, useLanguage } from "@/lib/i18n";
import { Reveal, SectionHeading } from "./primitives";
import { cn } from "@/lib/utils";

const HOME_CATEGORIES = [
  { id: "naturopathy", labelEn: "Naturopathy Therapies", labelHi: "प्राकृतिक थैरेपी" },
  { id: "consultation", labelEn: "Consultations & Diet", labelHi: "परामर्श व आहार" },
  { id: "yoga", labelEn: "Yoga & Meditation", labelHi: "योग व ध्यान" },
  { id: "reiki", labelEn: "Reiki & Courses", labelHi: "रेकी व प्रशिक्षण" },
] as const;

type TreatmentHref =
  | "/treatments/naturopathy"
  | "/treatments/hydrotherapy-mud-therapy"
  | "/treatments/acupressure-sujok-lucknow"
  | "/treatments/spine-back-pain"
  | "/treatments/gut-metabolic-care"
  | "/treatments/diet-nutrition"
  | "/treatments/yoga-reiki-lucknow"
  | "/treatments/reiki-healing-lucknow";

const SERVICE_GUIDE_MAP: Record<string, { to: TreatmentHref; labelEn: string; labelHi: string }> = {
  consultation: {
    to: "/treatments/naturopathy",
    labelEn: "Naturopathy OPD guide",
    labelHi: "प्राकृतिक चिकित्सा मार्गदर्शिका",
  },
  "holistic-planning": {
    to: "/treatments/naturopathy",
    labelEn: "Integrated care guide",
    labelHi: "समेकित योजना विवरण",
  },
  hydrotherapy: {
    to: "/treatments/hydrotherapy-mud-therapy",
    labelEn: "Hydrotherapy & Mud guide",
    labelHi: "जल व मिट्टी मार्गदर्शिका",
  },
  "mud-therapy": {
    to: "/treatments/hydrotherapy-mud-therapy",
    labelEn: "Hydrotherapy & Mud guide",
    labelHi: "जल व मिट्टी मार्गदर्शिका",
  },
  "steam-bath": {
    to: "/treatments/hydrotherapy-mud-therapy",
    labelEn: "Steam Bath guide",
    labelHi: "स्टीम बाथ विवरण",
  },
  acupressure: {
    to: "/treatments/acupressure-sujok-lucknow",
    labelEn: "Acupressure & Sujok guide",
    labelHi: "एक्यूप्रेशर मार्गदर्शिका",
  },
  sujok: {
    to: "/treatments/acupressure-sujok-lucknow",
    labelEn: "Acupressure & Sujok guide",
    labelHi: "सुजोक मार्गदर्शिका",
  },
  "yoga-classes": {
    to: "/treatments/yoga-reiki-lucknow",
    labelEn: "Yoga & Reiki guide",
    labelHi: "योग व रेकी मार्गदर्शिका",
  },
  "yoga-nidra": {
    to: "/treatments/yoga-reiki-lucknow",
    labelEn: "Yoga & Reiki guide",
    labelHi: "योग निद्रा मार्गदर्शिका",
  },
  "reiki-healing": {
    to: "/treatments/reiki-healing-lucknow",
    labelEn: "Reiki Healing guide",
    labelHi: "रेकी हीलिंग मार्गदर्शिका",
  },
  "reiki-training": {
    to: "/treatments/reiki-healing-lucknow",
    labelEn: "Reiki Level I & II courses",
    labelHi: "रेकी लेवल I-II कोर्स",
  },
  "past-life-regression": {
    to: "/treatments/reiki-healing-lucknow",
    labelEn: "Reiki & spiritual sessions",
    labelHi: "रेकी व ध्यान सत्र",
  },
  srt: {
    to: "/treatments/reiki-healing-lucknow",
    labelEn: "Reiki & S.R.T. guide",
    labelHi: "रेकी व S.R.T. विवरण",
  },
  "spiritual-therapy": {
    to: "/treatments/reiki-healing-lucknow",
    labelEn: "Reiki & contemplative care",
    labelHi: "रेकी व शांति परामर्श",
  },
  "diet-nutrition": {
    to: "/treatments/diet-nutrition",
    labelEn: "Satvik Diet & Nutrition guide",
    labelHi: "सात्विक आहार मार्गदर्शिका",
  },
};

const SERVICE_CATEGORY_MAP: Record<string, string> = {
  consultation: "consultation",
  "wellness-guidance": "consultation",
  "lifestyle-counselling": "consultation",
  "diet-nutrition": "consultation",
  "holistic-planning": "consultation",
  followups: "consultation",
  "mental-wellbeing": "consultation",
  "stress-management": "consultation",
  hydrotherapy: "naturopathy",
  "mud-therapy": "naturopathy",
  "steam-bath": "naturopathy",
  acupressure: "naturopathy",
  sujok: "naturopathy",
  "yoga-relaxation": "yoga",
  "stress-mindfulness": "yoga",
  "yoga-classes": "yoga",
  "yoga-nidra": "yoga",
  meditation: "yoga",
  "reiki-healing": "reiki",
  "reiki-training": "reiki",
  "past-life-regression": "reiki",
  srt: "reiki",
  "spiritual-therapy": "reiki",
};

export function Services() {
  const [activeCategory, setActiveCategory] = useState<string>("naturopathy");
  const { pick } = useLanguage();

  const visibleServices = services.filter((s) => SERVICE_CATEGORY_MAP[s.id] === activeCategory);

  return (
    <section id="services" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            eyebrow={pick("Services & Modalities", "थैरेपी एवं सेवाएं")}
            title={
              <>
                {pick("Clinic therapies &", "क्लिनिक थैरेपी व")}{" "}
                <span className="italic text-gold-deep">{pick("consultations", "परामर्श")}</span>
              </>
            }
            description={pick(
              "Select a discipline below to view available therapies, or open the full guide to search all 23 offerings by symptom.",
              "नीचे अपनी आवश्यकतानुसार श्रेणी चुनें या लक्षणों के आधार पर सभी 23 प्राकृतिक सेवाएं देखें।",
            )}
          />
          <Link
            to="/services"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-full border border-forest/25 bg-white px-5 text-sm font-semibold text-forest transition-colors hover:bg-ivory lg:self-auto"
          >
            <span>
              {pick(
                `Explore all ${services.length} services`,
                `सभी ${services.length} सेवाएं देखें`,
              )}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Category Filter */}
        <div
          role="tablist"
          aria-label="Therapy categories"
          className="mt-10 flex flex-wrap gap-2 border-b border-beige pb-4"
        >
          {HOME_CATEGORIES.map((cat) => {
            const selected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "min-h-[44px] rounded-full px-5 text-sm font-semibold transition-colors",
                  selected
                    ? "bg-primary text-primary-foreground"
                    : "border border-beige bg-white text-forest hover:bg-ivory",
                )}
              >
                {pick(cat.labelEn, cat.labelHi)}
              </button>
            );
          })}
        </div>

        {/* Clean Ruled Directory */}
        <Reveal className="mt-2">
          <div className="grid gap-x-12 md:grid-cols-2">
            {visibleServices.map((service) => {
              const hi = SERVICES_HI[service.id];
              const guide = SERVICE_GUIDE_MAP[service.id];
              return (
                <article
                  key={service.id}
                  className="flex flex-col justify-between gap-3 border-b border-beige py-6 sm:flex-row sm:items-start"
                >
                  <div className="max-w-md">
                    <h3 className="font-display text-2xl font-semibold text-forest">
                      {pick(service.title, hi?.title || service.title)}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {pick(service.description, hi?.description || service.description)}
                    </p>
                    {guide && (
                      <Link
                        to={guide.to}
                        className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-forest underline underline-offset-4 hover:text-gold-deep"
                      >
                        <span>{pick(guide.labelEn, guide.labelHi)}</span>
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                  <Link
                    to="/booking"
                    search={{ reason: service.title }}
                    className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 self-start text-sm font-semibold text-gold-deep transition-colors hover:text-forest"
                  >
                    <span>{pick("Book OPD", "बुक करें")}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-beige pt-6">
          <p className="text-xs text-muted-foreground">
            {pick(
              "Suitability and session frequency for each therapy are confirmed during your initial consultation with Dr. Kamal Kishore.",
              "प्रत्येक थैरेपी की उपयुक्तता और सत्र संख्या डॉ. कमल किशोर द्वारा प्रारंभिक परामर्श में तय की जाती है।",
            )}
          </p>
          <div className="flex flex-wrap gap-4 text-xs font-semibold text-forest">
            <Link
              to="/treatments/naturopathy"
              className="underline underline-offset-4 hover:text-gold-deep"
            >
              {pick("Naturopathy Care", "प्राकृतिक चिकित्सा")}
            </Link>
            <Link
              to="/treatments/spine-back-pain"
              className="underline underline-offset-4 hover:text-gold-deep"
            >
              {pick("Spine & Sciatica", "रीढ़ व साइटिका")}
            </Link>
            <Link
              to="/treatments/hydrotherapy-mud-therapy"
              className="underline underline-offset-4 hover:text-gold-deep"
            >
              {pick("Hydrotherapy & Mud", "जल व मिट्टी चिकित्सा")}
            </Link>
            <Link
              to="/treatments/acupressure-sujok-lucknow"
              className="underline underline-offset-4 hover:text-gold-deep"
            >
              {pick("Acupressure & Sujok", "एक्यूप्रेशर व सुजोक")}
            </Link>
            <Link
              to="/treatments/gut-metabolic-care"
              className="underline underline-offset-4 hover:text-gold-deep"
            >
              {pick("Digestion, Sugar & BP", "पाचन, शुगर व बीपी")}
            </Link>
            <Link
              to="/treatments/diet-nutrition"
              className="underline underline-offset-4 hover:text-gold-deep"
            >
              {pick("Diet & Nutrition", "आहार व पोषण")}
            </Link>
            <Link
              to="/treatments/yoga-reiki-lucknow"
              className="underline underline-offset-4 hover:text-gold-deep"
            >
              {pick("Yoga & Yoga Nidra", "योग व योग निद्रा")}
            </Link>
            <Link
              to="/treatments/reiki-healing-lucknow"
              className="underline underline-offset-4 hover:text-gold-deep"
            >
              {pick("Usui Reiki Healing & Courses", "उसुई रेकी हीलिंग व कोर्स")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
