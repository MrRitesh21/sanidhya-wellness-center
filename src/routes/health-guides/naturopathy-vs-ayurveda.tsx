import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import { MedicalEditorialMeta } from "@/components/site/MedicalEditorialMeta";
import { Reveal } from "@/components/site/primitives";
import { clinic } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildPageMeta,
  getRequestOrigin,
} from "@/lib/seo";

const COMPARISON_ROWS = [
  {
    dimension: "Core Philosophy",
    dimensionHi: "मुख्य सिद्धांत",
    naturopathy:
      "Panchamahabhuta (earth, water, air, warmth, space/rest) and supporting self-regulation through habits and external physical modalities.",
    ayurveda:
      "Tridosha (Vata, Pitta, Kapha), Agni (digestive fire), Dhatu balance, and classical personalized Prakriti assessment.",
  },
  {
    dimension: "Use of Oral Medicines",
    dimensionHi: "औषधियों का उपयोग",
    naturopathy:
      "Drugless (Niraushadha)—does not prescribe herbal tablets, kwaths, or herbo-mineral formulations; relies on food as nourishment.",
    ayurveda:
      "Includes classical single herbs, polyherbal decoctions (Kwath/Churna/Vati), Rasayana, and regulated Bhasma preparations.",
  },
  {
    dimension: "Primary Therapies",
    dimensionHi: "प्रमुख उपचार पद्धतियाँ",
    naturopathy:
      "Hydrotherapy (hip/spinal baths, compresses), solar mud packs, steam bath, acupressure, Sujok, therapeutic yoga, and Satvik diet.",
    ayurveda:
      "Oral formulations, Abhyanga (medicated oil massage), Shirodhara, Swedana, and Panchakarma detox procedures.",
  },
  {
    dimension: "Herb–Drug Interaction Risk",
    dimensionHi: "दवाओं के साथ परस्पर क्रिया",
    naturopathy:
      "No oral herbal-metallic compound interactions since no oral herbs are dispensed; dietary/fasting & thermal safety checks still apply.",
    ayurveda:
      "Certain concentrated herbs (e.g., affecting blood sugar, coagulation, liver enzymes, or BP) require physician screening with prescription drugs.",
  },
  {
    dimension: "Role at Sanidhya (Lucknow)",
    dimensionHi: "सानिध्य क्लिनिक में उपलब्धता",
    naturopathy: `Primary OPD focus at Sanidhya Naturopathy Center (₹${clinic.consultationFee}, ${clinic.consultationDuration}) with Dr. Kamal Kishore.`,
    ayurveda:
      "We do not sell packaged Ayurvedic medicines; consultations focus strictly on drug-free naturopathic & yogic OPD care.",
  },
];

const REFERENCES = [
  {
    label: "Ministry of AYUSH, Government of India",
    detail:
      "Distinct statutory definitions, educational curricula (BNYS vs BAMS), and clinical scopes of Naturopathy and Ayurveda.",
  },
  {
    label: "CCRYN (Central Council for Research in Yoga & Naturopathy)",
    detail:
      "Drugless therapeutic definitions of hydrotherapy, mud therapy, fasting physiology, and therapeutic yoga.",
  },
  {
    label: "World Health Organization (WHO)",
    detail:
      "WHO Benchmarks for training and practice in traditional and complementary medicine systems.",
  },
];

export const Route = createFileRoute("/health-guides/naturopathy-vs-ayurveda")({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    const pathname = "/health-guides/naturopathy-vs-ayurveda";
    const title = "Naturopathy vs Ayurveda: Differences & Safe Choice | Sanidhya";
    const description =
      "Side-by-side comparison of Naturopathy and Ayurveda: drugless physical therapies vs herbal medicines, interaction safety with prescribed drugs, and choosing OPD care in Lucknow.";
    return buildPageMeta({
      origin,
      pathname,
      type: "article",
      title,
      description,
      keywords:
        "naturopathy vs ayurveda, difference between naturopathy and ayurveda, drugless naturopathy Lucknow, Sanidhya Naturopathy",
      datePublished: "2026-12-15",
      dateModified: "2026-12-15",
      schemas: [
        buildBreadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Health Guides", path: "/health-guides" },
          { name: "Naturopathy vs Ayurveda", path: pathname },
        ]),
        buildArticleSchema({
          origin,
          pathname,
          headline: "Naturopathy vs Ayurveda: Differences, Overlap & Choosing Safely",
          description,
          datePublished: "2026-12-15",
          dateModified: "2026-12-15",
          lastReviewed: "2026-12-15",
          citations: [
            "Ministry of AYUSH, Government of India",
            "CCRYN Drugless Naturopathy Guidelines",
            "WHO Traditional Medicine Benchmarks",
          ],
        }),
      ],
    });
  },
  component: NaturopathyVsAyurvedaPage,
});

function NaturopathyVsAyurvedaPage() {
  const { pick } = useLanguage();

  return (
    <div className="pt-20 sm:pt-24">
      <article>
        <header className="border-b border-beige bg-cream py-14 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <nav aria-label="Breadcrumb" className="text-xs font-medium text-muted-foreground">
              <Link to="/" className="hover:text-forest">
                {pick("Home", "होम")}
              </Link>
              <span className="mx-2">/</span>
              <Link to="/health-guides" className="hover:text-forest">
                {pick("Health Guides", "स्वास्थ्य मार्गदर्शिकाएँ")}
              </Link>
              <span className="mx-2">/</span>
              <span className="text-forest">
                {pick("Naturopathy vs Ayurveda", "नैचुरोपैथी बनाम आयुर्वेद")}
              </span>
            </nav>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
              {pick(
                "Clinical Comparison · 6 min read · Reviewed 2026-12-15",
                "तुलनात्मक गाइड · 6 मिनट पठन · समीक्षित 2026-12-15",
              )}
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.1] text-forest sm:text-5xl">
              {pick(
                "Naturopathy vs Ayurveda: Differences, Overlap & Choosing Safely",
                "प्राकृतिक चिकित्सा (Naturopathy) बनाम आयुर्वेद: अंतर, समानता व सुरक्षित चुनाव",
              )}
            </h1>

            <div
              role="region"
              aria-label="Quick Answer"
              className="mt-7 rounded-2xl border border-gold-deep/30 bg-ivory p-5 sm:p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-deep">
                {pick("Quick Answer", "त्वरित उत्तर")}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-charcoal sm:text-base">
                {pick(
                  "The main difference is that Naturopathy is strictly drugless—using water, mud, steam, acupressure, yoga, and everyday food without oral medicines—whereas Ayurveda uses classical herbal and mineral formulations alongside Panchakarma. Both share Indian lifestyle principles like Dinacharya, seasonal eating, and digestive balance, and neither should replace emergency or prescribed hospital medication.",
                  "मुख्य अंतर यह है कि प्राकृतिक चिकित्सा पूरी तरह दवा-रहित है—इसमें जल, मिट्टी, भाप, एक्यूप्रेशर, योग और घर के आहार का उपयोग होता है—जबकि आयुर्वेद में जड़ी-बूटी व औषधीय योग के साथ पंचकर्म किया जाता है। दोनों ही दिनचर्या व पाचन संतुलन को महत्व देते हैं।",
                )}
              </p>
            </div>

            <div
              lang="hi"
              className="mt-4 rounded-xl border border-beige bg-white px-5 py-4 text-xs leading-relaxed text-charcoal sm:text-sm"
            >
              <strong className="font-semibold text-forest">
                हिन्दी सारांश — सही विकल्प कैसे चुनें:{" "}
              </strong>
              यदि आप बिना किसी अतिरिक्त गोली या काढ़े के केवल आहार, जल-मिट्टी चिकित्सा, एक्यूप्रेशर
              और योग के माध्यम से अपनी एलोपैथिक दवाओं के साथ सुरक्षित पूरक सहयोग चाहते हैं, तो
              सानिध्य नैचुरोपैथी सेंटर (लखनऊ) की OPD सेवाएं उपयुक्त हो सकती हैं।
            </div>
          </div>
        </header>

        <div className="bg-ivory py-14 sm:py-20">
          <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6">
            <Reveal>
              <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
                {pick("Side-by-Side Comparison", "मुख्य अंतर तालिका")}
              </h2>
              <div className="mt-5 overflow-x-auto rounded-2xl border border-beige bg-white">
                <table className="w-full min-w-[660px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-beige bg-cream text-xs font-semibold uppercase tracking-wider text-forest">
                      <th className="px-5 py-4">{pick("Dimension", "मानदंड")}</th>
                      <th className="px-5 py-4">{pick("Naturopathy", "प्राकृतिक चिकित्सा")}</th>
                      <th className="px-5 py-4">{pick("Ayurveda", "आयुर्वेद")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-beige">
                    {COMPARISON_ROWS.map((row) => (
                      <tr key={row.dimension} className="align-top">
                        <td className="px-5 py-4 font-semibold text-forest">
                          {pick(row.dimension, row.dimensionHi)}
                        </td>
                        <td className="px-5 py-4 text-charcoal">{row.naturopathy}</td>
                        <td className="px-5 py-4 text-muted-foreground">{row.ayurveda}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>

            <Reveal className="rounded-2xl border border-beige bg-white p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-forest">
                {pick(
                  "Where They Overlap — And Why Transparency Matters",
                  "समानताएं और पारदर्शिता क्यों जरूरी है",
                )}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                {pick(
                  "Both systems emphasize timely, freshly cooked meals, adequate sleep, seasonal adaptation, and calming the nervous system. However, patients taking blood thinners, diabetes tablets, thyroid hormone, or blood-pressure prescriptions often worry about unlabelled powders or herb-drug interactions. At Sanidhya Naturopathy Center, no packaged bottles or unregulated compounds are sold—care relies strictly on verified physical modalities, Satvik kitchen habits, and open coordination with your existing physician.",
                  "दोनों पद्धतियाँ ताजे भोजन, समयबद्ध नींद और तनाव कम करने पर बल देती हैं। जो मरीज पहले से शुगर, बीपी, थायरॉयड या खून पतला करने की दवा ले रहे हैं, उनके लिए दवा-रहित प्राकृतिक चिकित्सा सुरक्षित रहती है क्योंकि सानिध्य में कोई पैकेज्ड चूर्ण या काढ़ा नहीं दिया जाता।",
                )}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-charcoal">
                {[
                  "Choose Naturopathy OPD if you prefer drug-free physical therapies (mud, hydrotherapy, acupressure, yoga) alongside your existing prescriptions.",
                  "Consult a qualified BAMS physician if you specifically seek classical Ayurvedic herbal medicines or Panchakarma.",
                  "Never combine unverified self-bought herbal supplements with prescription drugs without informing your treating doctor.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <div className="flex items-start gap-3 rounded-2xl border border-gold-deep/30 bg-cream p-6">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
              <div className="text-xs leading-relaxed text-charcoal sm:text-sm">
                <strong className="font-semibold text-forest">
                  {pick("Clinical Caution: ", "चिकित्सकीय सावधानी: ")}
                </strong>
                {pick(
                  "Neither Naturopathy nor Ayurveda replaces emergency surgical care, insulin in Type-1 diabetes, or urgent cardiology/neurology intervention. Always disclose every therapy and supplement you take to all treating clinicians.",
                  "न तो प्राकृतिक चिकित्सा और न ही आयुर्वेद आपातकालीन सर्जरी, टाइप-1 मधुमेह में इंसुलिन या गंभीर हृदय/न्यूरोलॉजिकल इलाज का विकल्प है। अपने सभी डॉक्टरों को अपने उपचार की पूरी जानकारी दें।",
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/booking"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-forest-deep"
              >
                <span>{pick("Book ₹600 OPD Consultation", "₹600 OPD परामर्श बुक करें")}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/treatments/naturopathy"
                className="rounded-full border border-beige bg-white px-4 py-2.5 text-xs font-semibold text-forest hover:bg-cream"
              >
                Naturopathy Pillar Page
              </Link>
              <Link
                to="/treatments/hydrotherapy-mud-therapy"
                className="rounded-full border border-beige bg-white px-4 py-2.5 text-xs font-semibold text-forest hover:bg-cream"
              >
                Hydrotherapy & Mud Therapy
              </Link>
              <Link
                to="/doctor"
                className="rounded-full border border-beige bg-white px-4 py-2.5 text-xs font-semibold text-forest hover:bg-cream"
              >
                Dr. Kamal Kishore
              </Link>
            </div>

            <MedicalEditorialMeta
              publishedDate="2026-12-15"
              lastReviewedDate="2026-12-15"
              references={REFERENCES}
              contraindicationsEn="Avoid thermal modalities (steam bath, hot packs) in fever, pregnancy, or uncontrolled hypertension, and avoid unsupervised herbal mixtures if you have kidney, liver, or coagulation disorders. Never stop prescribed medicines without medical guidance."
              contraindicationsHi="बुखार, गर्भावस्था या अनियंत्रित बीपी में स्टीम बाथ न लें, तथा किडनी/लिवर रोग में बिना चिकित्सकीय सलाह के कोई भी हर्बल मिश्रण न लें। नियमित दवाएं स्वयं बंद न करें।"
            />
          </div>
        </div>
      </article>
    </div>
  );
}
