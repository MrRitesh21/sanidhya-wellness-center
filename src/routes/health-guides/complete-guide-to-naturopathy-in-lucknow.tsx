import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertCircle, ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { MedicalEditorialMeta } from "@/components/site/MedicalEditorialMeta";
import { Reveal } from "@/components/site/primitives";
import { DEFAULT_DOCTOR } from "@/lib/appointment";
import { clinic, fullAddress } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildPageMeta,
  getRequestOrigin,
} from "@/lib/seo";

const THERAPY_MATRIX = [
  {
    therapy: "Hydrotherapy (Hip Bath, Spinal Bath, Compresses)",
    focus: "Bowel motility, pelvic warmth, vascular circulation, lumbar tension",
    session: "15–30 min OPD session",
    link: "/treatments/hydrotherapy-mud-therapy" as const,
  },
  {
    therapy: "Solar-Prepared Mud Therapy",
    focus: "Abdominal cooling, acidity relief, localized joint heat",
    session: "20–30 min clean clay pack",
    link: "/treatments/hydrotherapy-mud-therapy" as const,
  },
  {
    therapy: "Individual Herbal Steam Bath",
    focus: "Muscular stiffness, sluggish perspiration, general heaviness",
    session: "10–15 min wooden chamber (head outside)",
    link: "/treatments/hydrotherapy-mud-therapy" as const,
  },
  {
    therapy: "Acupressure & Sujok Correspondence",
    focus: "Cervical stiffness, lumbar ache, sciatica tingling, tension headaches",
    session: "20–30 min point work + home point map",
    link: "/treatments/acupressure-sujok-lucknow" as const,
  },
  {
    therapy: "Satvik Nutrition & Lifestyle Planning",
    focus: "Meal timing, fiber balance, digestive ease, metabolic routine support",
    session: "Integrated in 45–60 min OPD plan",
    link: "/treatments/diet-nutrition" as const,
  },
  {
    therapy: "Therapeutic Yoga, Yoga Nidra & Usui Reiki",
    focus: "Joint mobility, breathing steadiness, restorative sleep, stress recovery",
    session: "Guided OPD classes & Reiki Level I/II",
    link: "/treatments/yoga-reiki-lucknow" as const,
  },
];

const REFERENCES = [
  {
    label: "Ministry of AYUSH & CCRYN",
    detail:
      "Central Council for Research in Yoga & Naturopathy clinical reference standards for Indian naturopathy clinics.",
  },
  {
    label: "World Health Organization (WHO)",
    detail:
      "WHO Traditional Medicine Strategy: safe integration of complementary practices with primary medical care.",
  },
  {
    label: "ICMR–National Institute of Nutrition (NIN)",
    detail:
      "Dietary Guidelines for Indians (2024): evidence-based food group proportions and salt/sugar moderation.",
  },
];

export const Route = createFileRoute("/health-guides/complete-guide-to-naturopathy-in-lucknow")({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    const pathname = "/health-guides/complete-guide-to-naturopathy-in-lucknow";
    const title = "Complete Guide to Naturopathy in Lucknow | Sanidhya Health Guide";
    const description =
      "Complete guide to OPD naturopathy in Lucknow: how day-care clinics differ from residential stays, core therapies, safety boundaries, and ₹600 OPD consultations in Jankipuram.";
    return buildPageMeta({
      origin,
      pathname,
      type: "article",
      title,
      description,
      keywords:
        "naturopathy in Lucknow guide, OPD naturopathy clinic Lucknow, Jankipuram naturopathy center, Dr Kamal Kishore naturopathy",
      datePublished: "2026-12-15",
      dateModified: "2026-12-15",
      schemas: [
        buildBreadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Health Guides", path: "/health-guides" },
          { name: "Complete Guide to Naturopathy in Lucknow", path: pathname },
        ]),
        buildArticleSchema({
          origin,
          pathname,
          headline: "Complete Guide to Naturopathy in Lucknow: OPD Care, Therapies & Safety",
          description,
          datePublished: "2026-12-15",
          dateModified: "2026-12-15",
          lastReviewed: "2026-12-15",
          citations: [
            "Ministry of AYUSH / CCRYN Naturopathy Clinical Frameworks",
            "ICMR-NIN Dietary Guidelines for Indians",
            "WHO Traditional Medicine Strategy",
          ],
        }),
      ],
    });
  },
  component: CompleteNaturopathyGuidePage,
});

function CompleteNaturopathyGuidePage() {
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
                {pick("Naturopathy in Lucknow", "लखनऊ में प्राकृतिक चिकित्सा")}
              </span>
            </nav>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
              {pick(
                "Pillar Health Guide · 7 min read · Reviewed 2026-12-15",
                "मुख्य स्वास्थ्य गाइड · 7 मिनट पठन · समीक्षित 2026-12-15",
              )}
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.1] text-forest sm:text-5xl">
              {pick(
                "Complete Guide to Naturopathy in Lucknow: OPD Care, Therapies & Safety",
                "लखनऊ में प्राकृतिक चिकित्सा की संपूर्ण मार्गदर्शिका: OPD सेवाएं, पद्धतियाँ व सुरक्षा",
              )}
            </h1>

            {/* Quick Answer Box (40-60 words) */}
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
                  `In Lucknow, naturopathy is practiced both as residential nature-cure stays and urban OPD day-care clinics. Sanidhya Naturopathy Center in Jankipuram is an OPD day-care clinic (no inpatient stay) led by ${DEFAULT_DOCTOR.name}, offering 45–60 minute consultations (₹${clinic.consultationFee} paid at clinic), hydrotherapy, mud packs, herbal steam, acupressure, Sujok, diet planning, and yoga.`,
                  `लखनऊ में सानिध्य नैचुरोपैथी सेंटर (जानकीपुरम) एक OPD डे-केयर क्लिनिक है जहाँ आवासीय भर्ती की आवश्यकता के बिना 45–60 मिनट के परामर्श (₹${clinic.consultationFee} क्लिनिक पर देय) के बाद जल चिकित्सा, मिट्टी लेप, स्टीम बाथ, एक्यूप्रेशर, आहार व योग सेवाएं दी जाती हैं।`,
                )}
              </p>
            </div>

            {/* SSR-visible Hindi summary */}
            <div
              lang="hi"
              className="mt-4 rounded-xl border border-beige bg-white px-5 py-4 text-xs leading-relaxed text-charcoal sm:text-sm"
            >
              <strong className="font-semibold text-forest">
                हिन्दी सारांश — लखनऊ में प्राकृतिक चिकित्सा चुनने से पहले मुख्य बातें:{" "}
              </strong>
              पता: {fullAddress}। परामर्श शुल्क: ₹600 (क्लिनिक पर देय, 45–60 मिनट)। समय: सोम–शनि
              सुबह 10 से रात 9:30, रवि सुबह 10 से दोपहर 2। यह दवा-रहित पूरक देखभाल है—नियमित
              एलोपैथिक दवाएं अपने चिकित्सक की सलाह बिना बंद न करें।
            </div>
          </div>
        </header>

        <div className="bg-ivory py-14 sm:py-20">
          <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6">
            <Reveal className="rounded-2xl border border-beige bg-white p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
                {pick(
                  "1. What Naturopathy Is — And What It Is Not",
                  "1. प्राकृतिक चिकित्सा क्या है — और क्या नहीं",
                )}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                {pick(
                  "Naturopathy is a drug-free system of lifestyle and physical modalities grounded in digestive regularity, restorative sleep, balanced whole-food nutrition, water and clay applications, breathing practices, and gentle movement. In India, clinical standards are overseen under the Ministry of AYUSH and CCRYN frameworks.",
                  "प्राकृतिक चिकित्सा एक दवा-रहित पद्धति है जो पाचन संतुलन, पर्याप्त नींद, सात्विक आहार, जल-मिट्टी चिकित्सा, प्राणायाम और सहज व्यायाम पर आधारित है। भारत में इसके मानक आयुष मंत्रालय और CCRYN के अंतर्गत आते हैं।",
                )}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {pick(
                  "Just as importantly, responsible naturopathy is NOT an emergency trauma system, surgical substitute, or miracle cure for chronic diseases. Patients with diabetes, hypertension, thyroid disorders, or neurological conditions should continue regular medical supervision and lab monitoring.",
                  "जिम्मेदार प्राकृतिक चिकित्सा किसी आपातकालीन या शल्य-चिकित्सा का विकल्प नहीं है, और न ही किसी बीमारी के चमत्कारिक इलाज का दावा करती है। मधुमेह, उच्च रक्तचाप या थायरॉयड के रोगियों को नियमित मेडिकल निगरानी जारी रखनी चाहिए।",
                )}
              </p>
            </Reveal>

            <Reveal className="rounded-2xl border border-beige bg-white p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
                {pick(
                  "2. OPD Day-Care Clinic vs Residential Nature-Cure Stay",
                  "2. OPD डे-केयर क्लिनिक बनाम आवासीय नेचर-क्योर केंद्र",
                )}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                {pick(
                  "Many patients search for a naturopathy center in Lucknow expecting residential rooms, while working professionals, caregivers, and seniors often prefer returning home daily. Sanidhya Naturopathy Center operates strictly as an OPD day-care clinic—there is no residential or overnight stay. You attend scheduled 45–60 minute consultations and targeted day therapy sessions at our ground-floor Jankipuram clinic and continue simple diet and acupressure routines at home.",
                  "कई लोग आवासीय केंद्र खोजते हैं, जबकि कामकाजी लोग और वरिष्ठ नागरिक घर लौटकर रोज़ाना दिनचर्या निभाना पसंद करते हैं। सानिध्य नैचुरोपैथी सेंटर पूरी तरह OPD डे-केयर क्लिनिक है (कोई आवासीय भर्ती नहीं), जिससे आप नियमित जीवन के साथ उपचार ले सकते हैं।",
                )}
              </p>
            </Reveal>

            <Reveal>
              <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
                {pick(
                  "3. Modalities Available in Lucknow at Sanidhya",
                  "3. सानिध्य, लखनऊ में उपलब्ध प्रमुख पद्धतियाँ",
                )}
              </h2>
              <div className="mt-5 overflow-x-auto rounded-2xl border border-beige bg-white">
                <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-beige bg-cream text-xs font-semibold uppercase tracking-wider text-forest">
                      <th className="px-5 py-4">{pick("Therapy", "चिकित्सा")}</th>
                      <th className="px-5 py-4">{pick("Typical Focus", "उपयोग क्षेत्र")}</th>
                      <th className="px-5 py-4">{pick("OPD Format", "OPD अवधि")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-beige">
                    {THERAPY_MATRIX.map((row) => (
                      <tr key={row.therapy}>
                        <td className="px-5 py-4 font-semibold text-forest">
                          <Link
                            to={row.link}
                            className="underline decoration-beige underline-offset-4 hover:text-gold-deep"
                          >
                            {row.therapy}
                          </Link>
                        </td>
                        <td className="px-5 py-4 text-charcoal">{row.focus}</td>
                        <td className="px-5 py-4 text-muted-foreground">{row.session}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>

            <Reveal className="rounded-2xl border border-beige bg-white p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
                {pick(
                  "4. Transparent OPD Pricing & Clinic Access",
                  "4. पारदर्शी OPD शुल्क व क्लिनिक समय",
                )}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-charcoal sm:text-base">
                {[
                  `OPD consultation fee: ₹${clinic.consultationFee} paid directly at the clinic (no hidden online prepayment).`,
                  `Consultation length: ${clinic.consultationDuration} with ${DEFAULT_DOCTOR.name} (in-clinic or WhatsApp video pre-consult).`,
                  "Hours: Monday–Saturday 10:00 AM–9:30 PM; Sunday 10:00 AM–2:00 PM.",
                  `Address: ${fullAddress} (ground-floor step-free therapy suites, wheelchair-accessible entrance & parking).`,
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/booking"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-forest-deep"
                >
                  <span>{pick("Book OPD Appointment", "OPD अपॉइंटमेंट बुक करें")}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/consultation-fees"
                  className="inline-flex min-h-[44px] items-center rounded-full border border-forest/25 bg-ivory px-5 text-sm font-semibold text-forest hover:bg-cream"
                >
                  {pick("View Fee Policy", "शुल्क नीति देखें")}
                </Link>
                <Link
                  to="/lucknow"
                  className="inline-flex min-h-[44px] items-center rounded-full border border-forest/25 bg-ivory px-5 text-sm font-semibold text-forest hover:bg-cream"
                >
                  {pick("Lucknow Travel Corridors", "लखनऊ से रास्ता देखें")}
                </Link>
                <a
                  href={clinic.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-forest/25 bg-white px-5 text-sm font-semibold text-forest hover:bg-ivory"
                >
                  <Phone className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                  <span>{clinic.phoneDisplay}</span>
                </a>
              </div>
            </Reveal>

            <div className="flex items-start gap-3 rounded-2xl border border-gold-deep/30 bg-cream p-6">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
              <div className="text-xs leading-relaxed text-charcoal sm:text-sm">
                <strong className="font-semibold text-forest">
                  {pick(
                    "When Conventional Hospital Care Comes First: ",
                    "कब अस्पताल की जांच पहले जरूरी है: ",
                  )}
                </strong>
                {pick(
                  "High fever, sudden chest pressure, acute breathlessness, progressive limb weakness, loss of bowel/bladder control, or severe acute infection require urgent physician/hospital evaluation rather than outpatient wellness therapy.",
                  "तेज़ बुखार, सीने में दबाव, सांस लेने में कठिनाई, हाथ-पैर में अचानक कमजोरी या गंभीर संक्रमण में पहले नज़दीकी अस्पताल या विशेषज्ञ डॉक्टर से जांच कराएं।",
                )}
              </div>
            </div>

            <MedicalEditorialMeta
              publishedDate="2026-12-15"
              lastReviewedDate="2026-12-15"
              references={REFERENCES}
              contraindicationsEn="Outpatient naturopathy is unsuitable as primary care for acute medical emergencies, unstable cardiac disease, or infectious fevers. Do not discontinue prescribed antihypertensive, diabetic, cardiac, or neurological medications without your prescribing physician's approval."
              contraindicationsHi="आपातकालीन रोगों, अस्थिर हृदय रोग या संक्रामक बुखार में OPD प्राकृतिक चिकित्सा प्राथमिक उपचार नहीं है। बिना अपने डॉक्टर की अनुमति के शुगर, बीपी या अन्य नियमित दवाएं बंद न करें।"
            />
          </div>
        </div>
      </article>
    </div>
  );
}
