import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  MapPin,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { MedicalEditorialMeta } from "@/components/site/MedicalEditorialMeta";
import { Reveal } from "@/components/site/primitives";
import { DEFAULT_DOCTOR } from "@/lib/appointment";
import { clinic } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";
import {
  buildBreadcrumbSchema,
  buildPageMeta,
  buildWebPageSchema,
  getRequestOrigin,
  resolveAbsoluteUrl,
} from "@/lib/seo";

const GUIDES = [
  {
    to: "/health-guides/complete-guide-to-naturopathy-in-lucknow" as const,
    categoryEn: "Pillar Guide",
    categoryHi: "मुख्य मार्गदर्शिका",
    readTime: "7 min read",
    titleEn: "Complete Guide to Naturopathy in Lucknow: OPD Care, Therapies & Safety",
    titleHi: "लखनऊ में प्राकृतिक चिकित्सा की संपूर्ण मार्गदर्शिका: OPD सेवाएं, पद्धतियाँ व सुरक्षा",
    summaryEn:
      "Understand how OPD day-care naturopathy works in Lucknow, what conditions seek supportive care, how it differs from inpatient sanatoriums, and when hospital medicine comes first.",
    summaryHi:
      "जानें लखनऊ में OPD डे-केयर प्राकृतिक चिकित्सा कैसे काम करती है, किन समस्याओं में यह सहायक है और कब अस्पताल की आपातकालीन जांच जरूरी होती है।",
  },
  {
    to: "/health-guides/what-to-expect-naturopathy-consultation" as const,
    categoryEn: "Patient Preparation",
    categoryHi: "परामर्श तैयारी",
    readTime: "5 min read",
    titleEn: "What to Expect in a 45–60 Minute Naturopathy OPD Consultation",
    titleHi: "45–60 मिनट के प्राकृतिक चिकित्सा OPD परामर्श में क्या होता है?",
    summaryEn:
      "Step-by-step walkthrough of case-taking with Dr. Kamal Kishore (₹600 OPD fee paid at clinic), which medical reports to bring, how protocols are chosen, and video OPD options.",
    summaryHi:
      "डॉ. कमल किशोर के साथ केस-टेकिंग प्रक्रिया, ₹600 OPD शुल्क, साथ लाने योग्य रिपोर्ट और ऑनलाइन वीडियो परामर्श की पूरी जानकारी।",
  },
  {
    to: "/health-guides/naturopathy-vs-ayurveda" as const,
    categoryEn: "Clinical Comparison",
    categoryHi: "तुलनात्मक गाइड",
    readTime: "6 min read",
    titleEn: "Naturopathy vs Ayurveda: Differences, Overlap & Choosing Safely",
    titleHi: "प्राकृतिक चिकित्सा (Naturopathy) बनाम आयुर्वेद: अंतर, समानता व सुरक्षित चुनाव",
    summaryEn:
      "An objective, side-by-side comparison of diagnostic philosophy, herbal formulations vs drugless physical modalities, training pathways, and complementary use with modern medicine.",
    summaryHi:
      "औषधीय आयुर्वेद और दवा-रहित प्राकृतिक चिकित्सा के बीच सिद्धांत, उपचार पद्धति और एलोपैथिक दवाओं के साथ समन्वय का निष्पक्ष तुलनात्मक अध्ययन।",
  },
  {
    to: "/health-guides/acupressure-benefits-limitations-precautions" as const,
    categoryEn: "Therapy Evidence & Safety",
    categoryHi: "लाभ व सावधानियाँ",
    readTime: "6 min read",
    titleEn: "Acupressure & Sujok: Evidence, Benefits, Limitations & Contraindications",
    titleHi: "एक्यूप्रेशर व सुजोक: लाभ, वैज्ञानिक साक्ष्य की सीमाएं एवं सावधानियाँ",
    summaryEn:
      "Balanced clinical overview of manual acupressure and Sujok correspondence therapy—where studies show supportive symptom comfort, what evidence does not support, and red-flag exclusions.",
    summaryHi:
      "जानें किन दर्द या तनाव स्थितियों में एक्यूप्रेशर सहायक हो सकता है, इसके साक्ष्य की सीमाएं क्या हैं और किन अवस्थाओं में दबाव नहीं देना चाहिए।",
  },
  {
    to: "/health-guides/visiting-sanidhya-jankipuram-guide" as const,
    categoryEn: "Local Visit Guide",
    categoryHi: "क्लिनिक यात्रा गाइड",
    readTime: "4 min read",
    titleEn: "Visiting Sanidhya Naturopathy Center in Jankipuram, Lucknow: Practical Guide",
    titleHi: "सानिध्य नैचुरोपैथी सेंटर, जानकीपुरम (लखनऊ) आने के लिए व्यावहारिक गाइड",
    summaryEn:
      "Exact Sector I landmarks, corridor travel times across Lucknow, Metro/auto links, wheelchair-accessible ground-floor suites, OPD hours, and what to carry.",
    summaryHi:
      "सेक्टर I जानकीपुरम का सटीक पता, लखनऊ के विभिन्न क्षेत्रों से यात्रा समय, मेट्रो/ऑटो विकल्प, व्हीलचेयर सुविधा व OPD समय।",
  },
  {
    to: "/health-guides/usui-reiki-healing-guide-lucknow" as const,
    categoryEn: "Reiki & Relaxation",
    categoryHi: "रेकी व विश्राम",
    readTime: "5 min read",
    titleEn: "Usui Reiki Healing & Level I–II Courses in Lucknow: What to Know",
    titleHi: "लखनऊ में उसुई रेकी हीलिंग व लेवल I–II प्रशिक्षण: संपूर्ण जानकारी",
    summaryEn:
      "Clear guide to one-on-one Usui Reiki healing sessions, Level I vs Level II attunement workshops, practitioner selection standards, and evidence boundaries.",
    summaryHi:
      "व्यक्तिगत उसुई रेकी सत्र, लेवल I व II प्रशिक्षण कार्यशाला, केंद्र चयन के मानक और वैज्ञानिक साक्ष्य की सीमाओं पर स्पष्ट मार्गदर्शिका।",
  },
];

const REFERENCES = [
  {
    label: "Ministry of AYUSH / CCRYN",
    detail:
      "Central Council for Research in Yoga & Naturopathy educational standards and clinical scope guidelines.",
  },
  {
    label: "ICMR–National Institute of Nutrition (NIN)",
    detail: "Dietary Guidelines for Indians (2024) for evidence-based everyday nutritional advice.",
  },
  {
    label: "NCCIH (National Institutes of Health)",
    detail:
      "Complementary health summaries outlining benefits, uncertainty, and contraindications for manual and mind-body therapies.",
  },
];

export const Route = createFileRoute("/health-guides/")({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    const pathname = "/health-guides";
    return buildPageMeta({
      origin,
      pathname,
      title: "Health Guides & Patient Education | Sanidhya Naturopathy Center",
      description:
        "Physician-reviewed naturopathy health guides from Sanidhya Naturopathy Center, Jankipuram, Lucknow: consultation prep, Naturopathy vs Ayurveda, acupressure safety, and local visitor guide.",
      keywords:
        "naturopathy health guides Lucknow, Sanidhya Naturopathy patient guide, naturopathy vs ayurveda, acupressure precautions, Dr Kamal Kishore articles",
      datePublished: "2026-12-15",
      dateModified: "2026-12-15",
      schemas: [
        buildBreadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Health Guides", path: pathname },
        ]),
        buildWebPageSchema({
          origin,
          pathname,
          type: "CollectionPage",
          name: "Sanidhya Naturopathy Health Guides",
          description:
            "Clinically reviewed patient education articles covering OPD naturopathy in Lucknow, preparation, comparisons, and safety.",
          datePublished: "2026-12-15",
          lastReviewed: "2026-12-15",
          includeReviewer: true,
          extra: {
            hasPart: GUIDES.map((g) => ({
              "@type": "Article",
              headline: g.titleEn,
              url: resolveAbsoluteUrl(origin, g.to),
            })),
          },
        }),
      ],
    });
  },
  component: HealthGuidesHubPage,
});

function HealthGuidesHubPage() {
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
            <span className="text-forest">{pick("Health Guides", "स्वास्थ्य मार्गदर्शिकाएँ")}</span>
          </nav>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
                {pick(
                  "Patient Education · Clinically Reviewed by Dr. Kamal Kishore",
                  "रोगी शिक्षा · डॉ. कमल किशोर द्वारा समीक्षित",
                )}
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-forest sm:text-5xl lg:text-6xl">
                {pick("Honest, practical", "स्पष्ट व व्यावहारिक")}{" "}
                <span className="italic text-gold-deep">
                  {pick("health guides", "स्वास्थ्य मार्गदर्शिकाएँ")}
                </span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {pick(
                  "Clear explanations of naturopathy therapies, evidence boundaries, contraindications, and OPD visit logistics in Jankipuram, Lucknow.",
                  "जानकीपुरम, लखनऊ में प्राकृतिक चिकित्सा, साक्ष्य की सीमाएं, सावधानियाँ और OPD विज़िट से जुड़ी प्रमाणिक जानकारी।",
                )}
              </p>
            </div>
          </div>

          <div
            role="region"
            aria-label="Quick Answer"
            className="mt-8 rounded-2xl border border-gold-deep/30 bg-ivory p-5 sm:p-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-deep">
              {pick("Quick Answer", "त्वरित उत्तर")}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-charcoal sm:text-base">
              {pick(
                `Sanidhya Health Guides are patient-education resources authored and reviewed by ${DEFAULT_DOCTOR.name} at ${clinic.name}, Lucknow. Each guide states what naturopathic therapies can support, where scientific evidence is limited, when hospital care is necessary, and exact OPD consultation details (₹${clinic.consultationFee}, ${clinic.consultationDuration}, ${clinic.careFormat}).`,
                `सानिध्य स्वास्थ्य मार्गदर्शिकाएँ ${DEFAULT_DOCTOR.name} द्वारा समीक्षित रोगी-शिक्षा लेख हैं। प्रत्येक लेख स्पष्ट बताता है कि प्राकृतिक चिकित्सा कहाँ सहायक है, वैज्ञानिक साक्ष्य की सीमाएं क्या हैं और आपात स्थिति में अस्पताल कब जाना आवश्यक है।`,
              )}
            </p>
          </div>

          <div
            lang="hi"
            className="mt-4 rounded-xl border border-beige bg-white px-5 py-4 text-xs leading-relaxed text-charcoal sm:text-sm"
          >
            <strong className="font-semibold text-forest">
              हिन्दी सारांश — सानिध्य स्वास्थ्य मार्गदर्शिकाएँ (लखनऊ):{" "}
            </strong>
            यहाँ लखनऊ में प्राकृतिक चिकित्सा, पहली OPD जांच की तैयारी, आयुर्वेद बनाम नैचुरोपैथी,
            एक्यूप्रेशर के लाभ व सावधानियाँ तथा जानकीपुरम क्लिनिक पहुँचने की पूरी जानकारी दी गई है।
            यह सामग्री केवल शैक्षिक है और चिकित्सकीय सलाह का विकल्प नहीं है।
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {GUIDES.map((guide) => (
              <article
                key={guide.to}
                className="flex flex-col justify-between rounded-2xl border border-beige bg-white p-6 transition-colors hover:border-gold-deep/45 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-gold-deep">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      {pick(guide.categoryEn, guide.categoryHi)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {guide.readTime}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-semibold leading-snug text-forest">
                    <Link to={guide.to} className="hover:text-gold-deep">
                      {pick(guide.titleEn, guide.titleHi)}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {pick(guide.summaryEn, guide.summaryHi)}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-beige pt-4 text-xs">
                  <span className="text-muted-foreground">Reviewed 2026-12-15</span>
                  <Link
                    to={guide.to}
                    className="inline-flex items-center gap-1 font-semibold text-forest hover:text-gold-deep"
                  >
                    <span>{pick("Read guide", "पूरी गाइड पढ़ें")}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </Reveal>

          <Reveal
            delay={0.08}
            className="mt-12 grid gap-6 rounded-2xl border border-beige bg-white p-6 sm:grid-cols-3 sm:p-8"
          >
            <div className="flex items-start gap-3">
              <Stethoscope className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
              <div>
                <h2 className="font-display text-xl font-semibold text-forest">
                  {pick("Treatment Pillars", "चिकित्सा पृष्ठ")}
                </h2>
                <ul className="mt-2.5 space-y-1.5 text-sm">
                  <li>
                    <Link
                      to="/treatments/naturopathy"
                      className="text-forest underline decoration-beige underline-offset-4 hover:text-gold-deep"
                    >
                      Naturopathy Overview
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/treatments/diet-nutrition"
                      className="text-forest underline decoration-beige underline-offset-4 hover:text-gold-deep"
                    >
                      Satvik Diet & Nutrition
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/services"
                      className="text-forest underline decoration-beige underline-offset-4 hover:text-gold-deep"
                    >
                      All 23 Clinic Services
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
              <div>
                <h2 className="font-display text-xl font-semibold text-forest">
                  {pick("OPD Visits & Fees", "OPD परामर्श व शुल्क")}
                </h2>
                <ul className="mt-2.5 space-y-1.5 text-sm">
                  <li>
                    <Link
                      to="/consultation-fees"
                      className="text-forest underline decoration-beige underline-offset-4 hover:text-gold-deep"
                    >
                      ₹600 OPD Fee & Clinic Policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/doctor"
                      className="text-forest underline decoration-beige underline-offset-4 hover:text-gold-deep"
                    >
                      Meet {DEFAULT_DOCTOR.name}
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/booking"
                      className="text-forest underline decoration-beige underline-offset-4 hover:text-gold-deep"
                    >
                      Book Digital OPD Token
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
              <div>
                <h2 className="font-display text-xl font-semibold text-forest">
                  {pick("Clinic Location & Safety", "स्थान व सुरक्षा नीति")}
                </h2>
                <ul className="mt-2.5 space-y-1.5 text-sm">
                  <li>
                    <Link
                      to="/lucknow"
                      className="text-forest underline decoration-beige underline-offset-4 hover:text-gold-deep"
                    >
                      Lucknow Corridors & Directions
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/medical-disclaimer"
                      className="inline-flex items-center gap-1 text-forest underline decoration-beige underline-offset-4 hover:text-gold-deep"
                    >
                      <ShieldCheck className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                      <span>Medical Disclaimer</span>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>

          <MedicalEditorialMeta
            publishedDate="2026-12-15"
            lastReviewedDate="2026-12-15"
            references={REFERENCES}
            contraindicationsEn="All health guides are informational and do not constitute an individual diagnosis. Seek immediate medical emergency care for acute chest pain, breathlessness, sudden neurological deficit, high fever, or trauma, and never stop prescribed medicines without consulting your doctor."
            contraindicationsHi="सभी स्वास्थ्य मार्गदर्शिकाएँ केवल शैक्षिक जानकारी हेतु हैं। सीने में दर्द, सांस फूलना, अचानक कमजोरी या गंभीर चोट की स्थिति में तुरंत आपातकालीन चिकित्सा लें और बिना डॉक्टर की सलाह के नियमित दवाएं बंद न करें।"
          />
        </div>
      </section>
    </div>
  );
}
