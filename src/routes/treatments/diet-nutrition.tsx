import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Droplets,
  Phone,
  Utensils,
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
  clinicRef,
  getRequestOrigin,
  physicianRef,
  resolveAbsoluteUrl,
} from "@/lib/seo";

const NUTRITION_ROWS = [
  {
    focus: "Acidity, Reflux & Bloating",
    focusHi: "एसिडिटी, जलन व गैस",
    adjustments:
      "Earlier light dinner (2–3 hours before sleep), warm water pacing, cooked vegetables, limiting excess fried/ultra-spicy late snacks.",
    monitoring:
      "Evaluate persistent pain, nocturnal reflux, or unexplained weight loss with a gastroenterologist.",
  },
  {
    focus: "Constipation & Sluggish Bowel",
    focusHi: "कब्ज़ व मंद पाचन",
    adjustments:
      "Gradual soluble/insoluble fiber from seasonal fruits, soaked seeds, whole grains, and steady daytime hydration.",
    monitoring:
      "Sudden bowel habit changes, blood in stool, or anemia require conventional diagnostic workup.",
  },
  {
    focus: "Blood Sugar Routine Support",
    focusHi: "ब्लड शुगर दिनचर्या सहयोग",
    adjustments:
      "Consistent meal intervals, fiber-first plate order, reduced refined sugars, and post-meal light walking.",
    monitoring:
      "Bring recent HbA1c/fasting logs; never skip meals or alter insulin/oral tablets without your physician.",
  },
  {
    focus: "Blood Pressure & Fluid Balance",
    focusHi: "रक्तचाप व सोडियम संतुलन",
    adjustments:
      "Moderation of table/pickle sodium, potassium-rich fresh produce (when kidney function is normal), calm unhurried meals.",
    monitoring:
      "Patients with kidney disease or on specific diuretics must follow nephrologist/cardiologist mineral limits.",
  },
  {
    focus: "Sustainable Weight & Energy",
    focusHi: "संतुलित वजन व ऊर्जा",
    adjustments:
      "Structured three-meal rhythm without crash starvation, adequate protein from dals/dairy/nuts, mindful portion pacing.",
    monitoring:
      "Screen thyroid, iron, or vitamin B12 deficiencies via lab testing when fatigue persists.",
  },
];

const REFERENCES = [
  {
    label: "ICMR–National Institute of Nutrition (ICMR-NIN)",
    detail:
      "Dietary Guidelines for Indians (2024): balanced My Plate for the Day proportions, dietary fiber, safe hydration, and salt/sugar moderation.",
  },
  {
    label: "Ministry of AYUSH / CCRYN",
    detail:
      "Naturopathic Dietetics (Ahara Chikitsa) framework emphasizing seasonal, freshly cooked whole foods and digestive rest.",
  },
  {
    label: "World Health Organization (WHO)",
    detail:
      "WHO Healthy Diet and Sodium Intake Guidelines for adults managing lifestyle metabolic risk factors.",
  },
];

export const Route = createFileRoute("/treatments/diet-nutrition")({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    const pathname = "/treatments/diet-nutrition";
    return buildPageMeta({
      origin,
      pathname,
      title: "Satvik Diet & Nutrition Guidance in Lucknow | Sanidhya Naturopathy",
      description:
        "Household-practical Satvik diet and nutritional planning with Dr. Kamal Kishore in Jankipuram, Lucknow. Sustainable meal timing, digestive ease, and metabolic routine support.",
      keywords:
        "naturopathy diet plan Lucknow, Satvik diet consultation Jankipuram, digestive nutrition guidance Lucknow, Dr Kamal Kishore diet",
      datePublished: "2026-12-15",
      dateModified: "2026-12-15",
      schemas: [
        buildBreadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Diet & Nutrition", path: pathname },
        ]),
        buildWebPageSchema({
          origin,
          pathname,
          type: "MedicalWebPage",
          name: "Satvik Diet & Clinical Nutrition Guidance in Lucknow",
          description:
            "Indian-kitchen dietary planning and digestive routine guidance offered during 45–60 minute OPD consultations at Sanidhya Naturopathy Center.",
          datePublished: "2026-12-15",
          lastReviewed: "2026-12-15",
          includeReviewer: true,
        }),
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Satvik Diet & Naturopathic Nutrition Guidance",
          serviceType: "Nutritional and Lifestyle Counselling",
          provider: clinicRef(origin),
          performer: physicianRef(origin),
          areaServed: "Lucknow, Uttar Pradesh",
          url: resolveAbsoluteUrl(origin, pathname),
        },
      ],
    });
  },
  component: DietNutritionPage,
});

function DietNutritionPage() {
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
            <span className="text-forest">{pick("Diet & Nutrition", "आहार व पोषण")}</span>
          </nav>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
                {pick("Ahara Chikitsa · Jankipuram, Lucknow", "आहार चिकित्सा · जानकीपुरम, लखनऊ")}
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-forest sm:text-5xl lg:text-6xl">
                {pick("Practical Satvik", "व्यावहारिक सात्विक")}{" "}
                <span className="italic text-gold-deep">
                  {pick("diet & nutrition", "आहार व पोषण")}
                </span>{" "}
                {pick("for Indian homes", "भारतीय रसोई के अनुरूप")}
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {pick(
                  `Personalized during your 45–60 minute OPD consultation with ${DEFAULT_DOCTOR.name} (₹${clinic.consultationFee} paid at clinic)—built around ordinary home cooking, never commercial crash powders.`,
                  `${DEFAULT_DOCTOR.name} के साथ 45–60 मिनट के OPD परामर्श (₹${clinic.consultationFee} क्लिनिक पर देय) में सामान्य घर के भोजन के आधार पर व्यक्तिगत योजना।`,
                )}
              </p>
            </div>
          </div>

          {/* Crisp 40-60 word Quick Answer box */}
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
                "Diet & nutrition guidance at Sanidhya Naturopathy Center focuses on fresh, minimally processed seasonal foods, consistent meal spacing, and earlier light dinners adapted to everyday Lucknow kitchens. Dr. Kamal Kishore reviews your current lab reports, digestion, and medication schedule during a ₹600 OPD consultation without prescribing expensive supplements or extreme starvation fasts.",
                "सानिध्य नैचुरोपैथी सेंटर में आहार मार्गदर्शन ताजे, मौसमी और आसानी से पचने वाले घर के भोजन, नियमित भोजन समय और हल्के रात्रि भोजन पर केंद्रित है। डॉ. कमल किशोर ₹600 OPD परामर्श में आपकी रिपोर्ट व दवाओं को देखकर बिना महंगे सप्लीमेंट या कठिन उपवास के व्यावहारिक योजना बनाते हैं।",
              )}
            </p>
          </div>

          {/* SSR-visible Hindi summary */}
          <div
            lang="hi"
            className="mt-4 rounded-xl border border-beige bg-white px-5 py-4 text-xs leading-relaxed text-charcoal sm:text-sm"
          >
            <strong className="font-semibold text-forest">
              हिन्दी सारांश — सात्विक आहार व पोषण परामर्श:{" "}
            </strong>
            एसिडिटी, कब्ज़, थकान, वजन प्रबंधन, ब्लड शुगर व बीपी दिनचर्या के लिए घर की रसोई के अनुरूप
            सात्विक आहार योजना। परामर्श के समय अपनी हाल की ब्लड शुगर, थायरॉयड, किडनी व लिपिड रिपोर्ट
            साथ लाएं।
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/booking"
              search={{ reason: "Diet & Nutrition Guidance" }}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
            >
              <span>{pick("Book Diet Consultation", "आहार परामर्श बुक करें")}</span>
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
          <Reveal className="grid gap-8 lg:grid-cols-3">
            {[
              {
                icon: Utensils,
                title: pick("Household-Practical Plates", "घर की रसोई के अनुरूप थाली"),
                body: pick(
                  "Adjustments to dal, roti/millet ratios, cooked seasonal sabzi, and soaked nuts/seeds that fit family cooking rather than isolated diet menus.",
                  "दाल, रोटी/मोटे अनाज, मौसमी सब्जी और भिगोए मेवों का ऐसा संतुलन जो पूरे परिवार के भोजन के साथ सहजता से बन सके।",
                ),
              },
              {
                icon: Clock,
                title: pick("Meal Timing & Circadian Rhythm", "भोजन समय व पाचन चक्र"),
                body: pick(
                  "Practical spacing between dinner and bedtime to ease nocturnal acidity, heavy mornings, and afternoon drowsiness.",
                  "रात्रि भोजन और सोने के बीच उचित अंतराल जिससे रात की एसिडिटी, सुबह का भारीपन और दिन की सुस्ती कम हो।",
                ),
              },
              {
                icon: Droplets,
                title: pick("Hydration & Digestive Rest", "सही जल सेवन व पाचन विश्राम"),
                body: pick(
                  "Guidance on warm/room-temperature water habits, avoiding constant mindless snacking, and gentle abdominal mud/hip-bath pairing when appropriate.",
                  "गुनगुने/सामान्य पानी की सही मात्रा, बार-बार अनावश्यक स्नैकिंग से बचाव व आवश्यकतानुसार मिट्टी लेप का संयोजन।",
                ),
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.title}
                  className="rounded-2xl border border-beige bg-white p-6 sm:p-8"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-beige bg-cream text-forest">
                    <Icon className="h-5 w-5 text-gold-deep" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 font-display text-2xl font-semibold text-forest">
                    {card.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{card.body}</p>
                </article>
              );
            })}
          </Reveal>

          <Reveal delay={0.06} className="mt-12">
            <h2 className="font-display text-3xl font-semibold text-forest">
              {pick(
                "Nutritional Adjustments by Health Focus",
                "स्वास्थ्य आवश्यकता के अनुसार आहार समायोजन",
              )}
            </h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-beige bg-white">
              <table className="w-full min-w-[660px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-beige bg-cream text-xs font-semibold uppercase tracking-wider text-forest">
                    <th className="px-5 py-4">{pick("Concern Focus", "स्वास्थ्य लक्ष्य")}</th>
                    <th className="px-5 py-4">
                      {pick("Practical Kitchen Adjustments", "रसोई व दिनचर्या में बदलाव")}
                    </th>
                    <th className="px-5 py-4">
                      {pick("Medical Monitoring Note", "चिकित्सकीय निगरानी")}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-beige">
                  {NUTRITION_ROWS.map((row) => (
                    <tr key={row.focus} className="align-top">
                      <td className="px-5 py-4 font-semibold text-forest">
                        {pick(row.focus, row.focusHi)}
                      </td>
                      <td className="px-5 py-4 text-charcoal">{row.adjustments}</td>
                      <td className="px-5 py-4 text-xs leading-relaxed text-muted-foreground">
                        {row.monitoring}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-12 grid gap-8 lg:grid-cols-12">
            <div className="rounded-2xl border border-gold-deep/30 bg-cream p-6 sm:p-7 lg:col-span-7">
              <div className="flex items-start gap-3">
                <AlertCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep"
                  aria-hidden="true"
                />
                <div className="text-xs leading-relaxed text-charcoal sm:text-sm">
                  <h2 className="font-display text-xl font-semibold text-forest">
                    {pick(
                      "What We Avoid: No Crash Fasting or Unverified Powders",
                      "असुरक्षित उपवास व अनावश्यक पाउडर से बचाव",
                    )}
                  </h2>
                  <p className="mt-2">
                    {pick(
                      "Extreme water-only fasting or sudden carb elimination can trigger hypoglycemia, dizziness, gallstone strain, or electrolyte imbalance—especially in older adults or people taking diabetes and blood-pressure medicines. Never stop or reduce prescribed medicines on your own; always coordinate lab-based dose changes with your treating physician.",
                      "अत्यधिक उपवास या अचानक कार्बोहाइड्रेट बंद करने से लो शुगर, चक्कर या कमजोरी हो सकती है। बिना अपने डॉक्टर की सलाह के शुगर या बीपी की दवाएं बिल्कुल बंद न करें।",
                    )}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-beige bg-white p-6 sm:p-7 lg:col-span-5">
              <h2 className="font-display text-xl font-semibold text-forest">
                {pick("Related Care & Guides", "संबंधित उपचार व मार्गदर्शिकाएँ")}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  {
                    to: "/treatments/gut-metabolic-care" as const,
                    label: "Digestive, Sugar & BP Lifestyle Support",
                  },
                  {
                    to: "/treatments/naturopathy" as const,
                    label: "Naturopathy Overview (Pillar Guide)",
                  },
                  {
                    to: "/treatments/hydrotherapy-mud-therapy" as const,
                    label: "Abdominal Mud Packs & Hip Baths",
                  },
                  { to: "/consultation-fees" as const, label: "OPD Consultation Fees (₹600)" },
                  { to: "/services" as const, label: "All 23 Clinic Services" },
                  { to: "/doctor" as const, label: "Dr. Kamal Kishore" },
                  { to: "/lucknow" as const, label: "Jankipuram Clinic Directions" },
                ].map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="inline-flex items-center gap-1.5 font-medium text-forest underline decoration-beige underline-offset-4 hover:text-gold-deep"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <MedicalEditorialMeta
            publishedDate="2026-12-15"
            lastReviewedDate="2026-12-15"
            references={REFERENCES}
            contraindicationsEn="Prolonged fasting or strict low-calorie protocols are contraindicated in insulin-dependent diabetes, pregnancy, lactation, underweight frail elderly, chronic kidney disease (CKD), active eating disorders, and severe liver disease. High-potassium raw juices require caution in CKD or with ACE-inhibitor/potassium-sparing medications."
            contraindicationsHi="इंसुलिन पर निर्भर मधुमेह, गर्भावस्था, स्तनपान, अत्यधिक कमजोरी, क्रॉनिक किडनी रोग (CKD) और गंभीर लिवर रोग में लंबा उपवास वर्जित है। किडनी रोगियों को डॉक्टर की सलाह बिना उच्च-पोटैशियम जूस नहीं लेना चाहिए।"
          />
        </div>
      </section>
    </div>
  );
}
