import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertCircle, ArrowRight, CheckCircle2, Droplets, Phone, Salad, Sun } from "lucide-react";
import { clinic, fullAddress } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";
import { buildBreadcrumbSchema, buildPageMeta, getRequestOrigin } from "@/lib/seo";
import { Reveal } from "@/components/site/primitives";

const PLAN_ITEMS = [
  {
    icon: Salad,
    title: "Household-Practical Satvik Nutrition",
    text: "Adjustment of meal intervals, evening dinner timing, fiber ratios, hydration, and everyday seasonal produce adapted to ordinary Indian kitchens without pre-packaged powders.",
  },
  {
    icon: Droplets,
    title: "Abdominal Mud Packs & Sitz/Hip Baths",
    text: "Solar-prepared clean mineral clay packs applied to the abdomen paired with temperature-specific hip baths to support sluggish bowel habits and abdominal warmth.",
  },
  {
    icon: Sun,
    title: "Dinacharya & Autonomic Breathwork",
    text: "Structured waking timings, post-meal short walks, and daily Pranayama (Anulom Vilom, Bhramari) supporting metabolic regularity and calmer vascular tone.",
  },
];

export const Route = createFileRoute("/treatments/gut-metabolic-care")({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    return buildPageMeta({
      origin,
      pathname: "/treatments/gut-metabolic-care",
      title: "Digestive, Sugar & BP Lifestyle Support Lucknow | Sanidhya",
      description:
        "Naturopathic dietary planning, mud packs, hydrotherapy, and daily routine structuring with Dr. Kamal Kishore for digestion, acidity, blood sugar, and blood pressure support in Lucknow.",
      keywords:
        "digestive naturopathy Lucknow, acidity constipation mud therapy Jankipuram, diabetes lifestyle support Lucknow, high blood pressure naturopathy Lucknow",
      schemas: [
        buildBreadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Gut & Metabolic Care", path: "/treatments/gut-metabolic-care" },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          name: "Digestive, Blood Sugar & Blood Pressure Naturopathic Support",
          description:
            "Lifestyle, dietary, mud-pack, and hydrotherapy protocols offered at Sanidhya Naturopathy Center, Jankipuram, Lucknow.",
          lastReviewed: "2026-12-10",
        },
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Digestive & Metabolic Naturopathic Consultation",
          serviceType: "Digestive and Metabolic Lifestyle Support",
          provider: {
            "@type": "MedicalClinic",
            name: clinic.name,
            address: fullAddress,
            telephone: clinic.phoneDisplay,
          },
          areaServed: "Lucknow, Uttar Pradesh",
        },
      ],
    });
  },
  component: GutMetabolicPage,
});

function GutMetabolicPage() {
  const { pick } = useLanguage();
  return (
    <div className="pt-20 sm:pt-24">
      <section className="border-b border-beige bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-muted-foreground">
            <Link to="/" className="hover:text-forest">
              {pick("Home", "होम")}
            </Link>
            <span className="mx-2">/</span>
            <Link to="/services" className="hover:text-forest">
              {pick("Services", "सेवाएं")}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-forest">{pick("Gut & Metabolic Care", "पाचन व मेटाबॉलिक देखभाल")}</span>
          </nav>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
                {pick("Digestion, Sugar & BP Support · Jankipuram, Lucknow", "पाचन, शुगर व बीपी देखभाल · जानकीपुरम, लखनऊ")}
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-forest sm:text-5xl lg:text-6xl">
                {pick("Practical routine &", "व्यावहारिक दिनचर्या व")}{" "}
                <span className="italic text-gold-deep">{pick("digestive care", "पाचन देखभाल")}</span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {pick(
                  "Consultations with Dr. Kamal Kishore (₹600 OPD) review meal schedules, HbA1c/lipid records, abdominal comfort, mud packs, and hip baths.",
                  "डॉ. कमल किशोर (₹600 OPD) के साथ भोजन समय, HbA1c/लिपिड रिपोर्ट, पेट की समस्याओं, मिट्टी लेप व कटि स्नान का मार्गदर्शन।",
                )}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/booking"
              search={{ reason: "Digestive / Sugar / BP Support" }}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
            >
              <span>{pick("Book OPD Consultation", "OPD परामर्श बुक करें")}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={clinic.phoneHref}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-forest/25 bg-white px-5 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
            >
              <Phone className="h-4 w-4 text-gold-deep" aria-hidden="true" />
              <span>Call {clinic.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="grid gap-10 lg:grid-cols-3">
            {PLAN_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-beige bg-white p-6 sm:p-8"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-beige bg-cream text-forest">
                    <Icon className="h-5 w-5 text-gold-deep" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 font-display text-2xl font-semibold text-forest">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </article>
              );
            })}
          </Reveal>

          <Reveal delay={0.08} className="mt-12 grid gap-8 lg:grid-cols-12">
            <div className="rounded-2xl border border-beige bg-white p-6 sm:p-8 lg:col-span-7">
              <h2 className="font-display text-2xl font-semibold text-forest">
                Typical Concerns Addressed Alongside Medical Monitoring
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  "Chronic acidity, bloating & heartburn",
                  "Constipation & sluggish bowel rhythm",
                  "Type-2 blood sugar routine support",
                  "Blood pressure & stress lifestyle habits",
                  "Weight consistency without crash diets",
                  "Afternoon lethargy & irregular meal timing",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-charcoal">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-start gap-3.5 rounded-2xl border border-gold-deep/30 bg-cream p-6 sm:p-7 lg:col-span-5">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
              <div className="text-xs leading-relaxed text-charcoal sm:text-sm">
                <strong className="font-semibold text-forest">
                  Important Medication &amp; Physician Guidance:{" "}
                </strong>
                Dietary changes, fasting intervals, and naturopathy routines complement—and never
                replace—prescribed diabetes or blood-pressure drugs. Always bring recent lab
                reports and adjust prescribed medicines only with your endocrinologist or primary
                physician.
              </div>
            </div>
          </Reveal>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/services"
              className="inline-flex min-h-[44px] items-center rounded-full border border-forest/25 bg-white px-5 text-xs font-semibold text-forest hover:bg-cream"
            >
              Explore all 23 clinic services
            </Link>
            <Link
              to="/lucknow"
              className="inline-flex min-h-[44px] items-center rounded-full border border-forest/25 bg-white px-5 text-xs font-semibold text-forest hover:bg-cream"
            >
              Lucknow directions &amp; video OPD options
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
