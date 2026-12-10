import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/clinic";
import { Reveal, SectionHeading } from "./primitives";
import { cn } from "@/lib/utils";

const HOME_CATEGORIES = [
  { id: "naturopathy", label: "Naturopathy Therapies" },
  { id: "consultation", label: "Consultations & Diet" },
  { id: "yoga", label: "Yoga & Meditation" },
  { id: "reiki", label: "Reiki & Courses" },
] as const;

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

  const visibleServices = services.filter((s) => SERVICE_CATEGORY_MAP[s.id] === activeCategory);

  return (
    <section id="services" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            eyebrow="Services & Modalities"
            title={
              <>
                Clinic therapies &amp; <span className="italic text-gold-deep">consultations</span>
              </>
            }
            description="Select a discipline below to view available therapies, or open the full guide to search all 23 offerings by symptom."
          />
          <Link
            to="/services"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-full border border-forest/25 bg-white px-5 text-sm font-semibold text-forest transition-colors hover:bg-ivory lg:self-auto"
          >
            <span>Explore all {services.length} services</span>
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
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Clean Ruled Directory */}
        <Reveal className="mt-2">
          <div className="grid gap-x-12 md:grid-cols-2">
            {visibleServices.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between gap-3 border-b border-beige py-6 sm:flex-row sm:items-start"
              >
                <div className="max-w-md">
                  <h3 className="font-display text-2xl font-semibold text-forest">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </div>
                <Link
                  to="/booking"
                  search={{ reason: service.title }}
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 self-start text-sm font-semibold text-gold-deep transition-colors hover:text-forest"
                >
                  <span>Book OPD</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-beige pt-6">
          <p className="text-xs text-muted-foreground">
            Suitability and session frequency for each therapy are confirmed during your initial
            consultation with Dr. Kamal Kishore.
          </p>
          <div className="flex flex-wrap gap-4 text-xs font-semibold text-forest">
            <Link to="/treatments/spine-back-pain" className="underline underline-offset-4 hover:text-gold-deep">
              Spine &amp; Sciatica
            </Link>
            <Link to="/treatments/gut-metabolic-care" className="underline underline-offset-4 hover:text-gold-deep">
              Digestion, Sugar &amp; BP
            </Link>
            <Link to="/treatments/yoga-reiki-lucknow" className="underline underline-offset-4 hover:text-gold-deep">
              Yoga &amp; Usui Reiki
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
