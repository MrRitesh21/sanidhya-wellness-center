import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, CheckCircle2, Moon, Phone, Sun } from "lucide-react";
import { clinic } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";
import {
  buildBreadcrumbSchema,
  buildPageMeta,
  buildWebPageSchema,
  clinicAddressSchema,
  clinicRef,
  getRequestOrigin,
} from "@/lib/seo";
import { MedicalEditorialMeta } from "@/components/site/MedicalEditorialMeta";
import { Reveal } from "@/components/site/primitives";

const PROGRAMS = [
  {
    icon: Sun,
    badge: "Daily Practice",
    title: "Regular Yoga & Joint Mobility",
    summary:
      "Structured asana and Sukshma Vyayama sessions tailored for posture alignment, shoulder/hip mobility, stamina, and safe progression for beginners and older adults.",
    bullets: [
      "Guided spinal mobility & breathing alignment",
      "Modifications for knee, lumbar, or desk stiffness",
      "Small in-person practice hall in Sector I, Jankipuram",
    ],
  },
  {
    icon: Moon,
    badge: "Rest & Breathwork",
    title: "Yoga Nidra, Pranayama & Stress Recovery",
    summary:
      "Conscious guided relaxation (Yoga Nidra) paired with classical Pranayama (Anulom Vilom, Bhramari, Sheetali) to manage sleep disturbance, burnout, and workday tension.",
    bullets: [
      "45-minute supine Yoga Nidra guided sessions",
      "Practical 5-minute office breathing resets",
      "Evening routine planning for consistent sleep",
    ],
  },
  {
    icon: Award,
    badge: "Certified Workshops",
    title: "Usui Reiki Level I & Level II Courses",
    summary:
      "In-person Reiki attunements and structured certificate training covering foundational self-care hand placements (Level I) through traditional symbols and distance work (Level II).",
    bullets: [
      "Weekend & flexible Lucknow training batches",
      "Printed manuals, supervised drills & completion certificate",
      "Direct practitioner ethics and practice guidance",
    ],
  },
];

export const Route = createFileRoute("/treatments/yoga-reiki-lucknow")({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    return buildPageMeta({
      origin,
      pathname: "/treatments/yoga-reiki-lucknow",
      title: "Therapeutic Yoga, Yoga Nidra & Reiki Courses Lucknow | Sanidhya",
      description:
        "Regular yoga classes, Yoga Nidra for stress and sleep, and certified Usui Reiki Level I & II workshops at Sanidhya Naturopathy Center, Jankipuram, Lucknow.",
      keywords:
        "yoga classes Jankipuram Lucknow, Yoga Nidra insomnia Lucknow, Reiki healing Lucknow, Reiki Level 1 2 certification course Lucknow",
      schemas: [
        buildBreadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Yoga & Reiki", path: "/treatments/yoga-reiki-lucknow" },
        ]),
        buildWebPageSchema({
          origin,
          pathname: "/treatments/yoga-reiki-lucknow",
          type: "MedicalWebPage",
          name: "Therapeutic Yoga, Yoga Nidra & Usui Reiki Courses in Lucknow",
          description:
            "Adaptive yoga classes, breathwork, Yoga Nidra, and certified Usui Reiki training in Sector I, Jankipuram.",
          datePublished: "2026-12-15",
          lastReviewed: "2026-12-15",
          includeReviewer: true,
        }),
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Therapeutic Yoga Classes & Yoga Nidra Sessions",
          serviceType: "Therapeutic Yoga and Stress Management",
          provider: clinicRef(origin),
          areaServed: "Lucknow, Uttar Pradesh",
        },
        {
          "@context": "https://schema.org",
          "@type": "Course",
          name: "Usui Reiki Level I & Level II Certificate Training (Lucknow)",
          description:
            "In-person certificate workshops covering First Degree attunements and Second Degree traditional symbols in Jankipuram, Lucknow.",
          provider: clinicRef(origin),
          hasCourseInstance: {
            "@type": "CourseInstance",
            courseMode: "Onsite",
            location: {
              "@type": "Place",
              name: clinic.name,
              address: clinicAddressSchema(),
            },
          },
        },
      ],
    });
  },
  component: YogaReikiPage,
});

function YogaReikiPage() {
  const { pick, isHindi } = useLanguage();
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
            <span className="text-forest">{pick("Yoga & Reiki", "योग व रेकी")}</span>
          </nav>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
                {pick(
                  "Sector I Practice Hall · Jankipuram, Lucknow",
                  "सेक्टर I अभ्यास कक्ष · जानकीपुरम, लखनऊ",
                )}
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-forest sm:text-5xl lg:text-6xl">
                {pick("Therapeutic Yoga, Yoga Nidra &", "चिकित्सकीय योग, योग निद्रा एवं")}{" "}
                <span className="italic text-gold-deep">{pick("Usui Reiki", "उसुई रेकी")}</span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {pick(
                  "Daily mobility classes, breath-led sleep recovery, and in-person Reiki Level I & II certificate batches at Sanidhya Naturopathy Center.",
                  "दैनिक योगाभ्यास कक्षाएं, गहरी नींद व तनाव से राहत हेतु योग निद्रा और प्रमाणित रेकी लेवल I व II प्रशिक्षण बैच।",
                )}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/booking"
              search={{ reason: "Yoga / Reiki Training" }}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
            >
              <span>{pick("Enquire for Batches & Sessions", "बैच व सत्र की जानकारी लें")}</span>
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

          <aside
            aria-label="Quick Answer"
            className="mt-8 rounded-2xl border border-beige bg-white p-5 sm:p-6"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
              {pick("Quick Answer", "संक्षिप्त उत्तर")}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-charcoal sm:text-base">
              {pick(
                "Sanidhya Naturopathy Center in Sector I, Jankipuram, Lucknow conducts adaptive therapeutic yoga classes, 45-minute Yoga Nidra sleep-restoration sessions, classical Pranayama, and in-person Usui Reiki Level I & Level II certificate workshops with traditional attunements and printed manuals.",
                "सानिध्य नैचुरोपैथी सेंटर, सेक्टर I जानकीपुरम लखनऊ में दैनिक चिकित्सीय योग कक्षाएं, 45 मिनट के योग निद्रा व प्राणायाम सत्र तथा पारंपरिक अट्यूनमेंट व प्रमाणपत्र सहित उसुई रेकी लेवल I व II प्रशिक्षण बैच संचालित होते हैं।",
              )}
            </p>
            {!isHindi && (
              <p
                lang="hi"
                className="mt-2.5 border-t border-beige pt-2.5 text-xs leading-relaxed text-muted-foreground"
              >
                <strong>हिन्दी सारांश:</strong> जानकीपुरम, लखनऊ में चिकित्सकीय योग, अनिद्रा व तनाव
                के लिए योग निद्रा तथा प्रमाणित रेकी लेवल 1 और 2 प्रशिक्षण उपलब्ध है।
              </p>
            )}
          </aside>
        </div>
      </section>

      <section className="bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="grid gap-8 lg:grid-cols-3">
            {PROGRAMS.map((prog) => {
              const Icon = prog.icon;
              return (
                <article
                  key={prog.title}
                  className="flex flex-col justify-between rounded-2xl border border-beige bg-white p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-beige bg-cream text-forest">
                        <Icon className="h-5 w-5 text-gold-deep" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-beige bg-ivory px-3 py-1 text-xs font-semibold text-forest">
                        {prog.badge}
                      </span>
                    </div>
                    <h2 className="mt-5 font-display text-2xl font-semibold text-forest">
                      {prog.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {prog.summary}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-beige pt-4">
                      {prog.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-sm text-charcoal">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-4 pt-3">
                    <Link
                      to="/booking"
                      search={{ reason: prog.title }}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-forest hover:text-gold-deep"
                    >
                      <span>Book evaluation or batch slot</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    {prog.badge === "Certified Workshops" && (
                      <Link
                        to="/treatments/reiki-healing-lucknow"
                        className="inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-gold-deep underline underline-offset-4 hover:text-forest"
                      >
                        <span>Full Usui Reiki guide &amp; FAQs →</span>
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </Reveal>

          <MedicalEditorialMeta
            publishedDate="2026-12-15"
            lastReviewedDate="2026-12-15"
            contraindicationsEn="Therapeutic yoga postures and breath-retention exercises (Kumbhaka) are modified or avoided in uncontrolled hypertension, recent abdominal/eye surgery, hernia, or acute disc herniation. Reiki is non-invasive complementary relaxation and does not replace psychiatric or medical diagnosis."
            contraindicationsHi="अनियंत्रित उच्च रक्तचाप, हाल की सर्जरी, हर्निया या तीव्र स्लिप डिस्क में कठिन योगासन व कुंभक प्राणायाम नहीं कराए जाते। रेकी केवल पूरक विश्राम पद्धति है और किसी चिकित्सा या मनोचिकित्सा का विकल्प नहीं है।"
            references={[
              {
                label: "CCRYN (Ministry of AYUSH, Government of India)",
                detail:
                  "Standardized therapeutic yoga and Yoga Nidra relaxation practices for stress and mobility.",
              },
              {
                label: "NCCIH (National Center for Complementary and Integrative Health)",
                detail:
                  "Evidence and safety overview on yoga, breathing practices, and Reiki relaxation.",
              },
            ]}
          />

          <div className="mt-10 flex flex-wrap gap-2.5 border-t border-beige pt-6 text-xs font-semibold text-forest">
            <Link
              to="/services"
              className="rounded-full border border-forest/25 bg-white px-4 py-2 hover:bg-cream"
            >
              All 23 Services
            </Link>
            <Link
              to="/treatments/naturopathy"
              className="rounded-full border border-forest/25 bg-white px-4 py-2 hover:bg-cream"
            >
              Naturopathy OPD
            </Link>
            <Link
              to="/consultation-fees"
              className="rounded-full border border-forest/25 bg-white px-4 py-2 hover:bg-cream"
            >
              ₹600 Consultation Fees
            </Link>
            <Link
              to="/lucknow"
              className="rounded-full border border-forest/25 bg-white px-4 py-2 hover:bg-cream"
            >
              Lucknow Directions
            </Link>
            <Link
              to="/treatments/spine-back-pain"
              className="rounded-full border border-forest/25 bg-white px-4 py-2 hover:bg-cream"
            >
              Spine &amp; Sciatica
            </Link>
            <Link
              to="/treatments/gut-metabolic-care"
              className="rounded-full border border-forest/25 bg-white px-4 py-2 hover:bg-cream"
            >
              Gut &amp; Metabolic Care
            </Link>
            <Link
              to="/treatments/reiki-healing-lucknow"
              className="rounded-full border border-forest/25 bg-white px-4 py-2 hover:bg-cream"
            >
              Usui Reiki Healing &amp; Courses
            </Link>
            <Link
              to="/treatments/acupressure-sujok-lucknow"
              className="rounded-full border border-forest/25 bg-white px-4 py-2 hover:bg-cream"
            >
              Acupressure &amp; Sujok
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
