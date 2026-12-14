import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Clock,
  FileText,
  Video,
} from "lucide-react";
import { MedicalEditorialMeta } from "@/components/site/MedicalEditorialMeta";
import { Reveal } from "@/components/site/primitives";
import { DEFAULT_DOCTOR } from "@/lib/appointment";
import { clinic } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildPageMeta,
  getRequestOrigin,
} from "@/lib/seo";

const CONSULTATION_STEPS = [
  {
    step: "1. Medical History & Prescription Review",
    stepHi: "1. मेडिकल इतिहास व दवाओं की समीक्षा",
    duration: "10–15 min",
    detail:
      "Review of prior diagnoses, blood tests (HbA1c, lipid profile, thyroid, CBC, vitamin levels), imaging (X-ray/MRI), and current allopathic medicines—without changing prescribed doses.",
  },
  {
    step: "2. Digestion, Sleep & Daily Routine Mapping",
    stepHi: "2. पाचन, नींद व दिनचर्या मूल्यांकन",
    duration: "15 min",
    detail:
      "Detailed evaluation of meal timing, bowel rhythm, acidity triggers, water intake, desk hours, work stress, and sleep quality.",
  },
  {
    step: "3. Posture & Non-Invasive Physical Screening",
    stepHi: "3. पोस्चर व शारीरिक जांच",
    duration: "10–15 min",
    detail:
      "Gentle observation of cervical/lumbar range of motion, localized tenderness, blood pressure check, and suitability screening for hydrotherapy, steam, or acupressure.",
  },
  {
    step: "4. Written OPD & Home-Routine Plan",
    stepHi: "4. लिखित OPD व घरेलू दिनचर्या योजना",
    duration: "10–15 min",
    detail:
      "Clear written schedule covering Satvik meal adjustments, simple home acupressure/Sujok zones, breathing practices, and optional clinic therapy sessions.",
  },
];

const REFERENCES = [
  {
    label: "Ministry of AYUSH & CCRYN",
    detail:
      "Standard naturopathic constitutional case-taking and OPD patient-safety screening principles.",
  },
  {
    label: "World Health Organization (WHO)",
    detail:
      "WHO guidance on patient communication, medical record continuity, and safe complementary care.",
  },
];

export const Route = createFileRoute("/health-guides/what-to-expect-naturopathy-consultation")({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    const pathname = "/health-guides/what-to-expect-naturopathy-consultation";
    const title = "What to Expect in a Naturopathy Consultation | Sanidhya Lucknow";
    const description =
      "Step-by-step guide to your 45–60 minute OPD consultation with Dr. Kamal Kishore at Sanidhya Naturopathy Center, Lucknow (₹600 paid at clinic): reports to bring and protocol planning.";
    return buildPageMeta({
      origin,
      pathname,
      type: "article",
      title,
      description,
      keywords:
        "naturopathy consultation Lucknow, what to expect naturopath visit, Dr Kamal Kishore OPD consultation, ₹600 OPD fee Jankipuram",
      datePublished: "2026-12-15",
      dateModified: "2026-12-15",
      schemas: [
        buildBreadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Health Guides", path: "/health-guides" },
          { name: "What to Expect in Consultation", path: pathname },
        ]),
        buildArticleSchema({
          origin,
          pathname,
          headline: "What to Expect in a 45–60 Minute Naturopathy OPD Consultation",
          description,
          datePublished: "2026-12-15",
          dateModified: "2026-12-15",
          lastReviewed: "2026-12-15",
          citations: [
            "Ministry of AYUSH / CCRYN Clinical Case-Taking Frameworks",
            "WHO Traditional Medicine Safety Guidelines",
          ],
        }),
      ],
    });
  },
  component: WhatToExpectConsultationPage,
});

function WhatToExpectConsultationPage() {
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
              <span className="text-forest">{pick("Consultation Prep", "परामर्श तैयारी")}</span>
            </nav>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
              {pick(
                "Patient Preparation · 5 min read · Reviewed 2026-12-15",
                "रोगी तैयारी गाइड · 5 मिनट पठन · समीक्षित 2026-12-15",
              )}
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.1] text-forest sm:text-5xl">
              {pick(
                "What to Expect in a 45–60 Minute Naturopathy OPD Consultation",
                "45–60 मिनट के प्राकृतिक चिकित्सा OPD परामर्श में क्या होता है?",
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
                  `A first consultation with ${DEFAULT_DOCTOR.name} at Sanidhya Naturopathy Center lasts ${clinic.consultationDuration} and costs ₹${clinic.consultationFee} (paid at the clinic). It covers your recent lab reports, active medications, digestion, sleep, posture, and contraindication screening—ending with a practical diet, lifestyle, and optional OPD therapy plan tailored to your routine.`,
                  `सानिध्य नैचुरोपैथी सेंटर में ${DEFAULT_DOCTOR.name} के साथ पहला परामर्श ${clinic.consultationDuration} का होता है और शुल्क ₹${clinic.consultationFee} (क्लिनिक पर देय) है। इसमें आपकी मेडिकल रिपोर्ट, दवाओं, पाचन, नींद व पोस्चर की समीक्षा कर सुरक्षित आहार व थैरेपी योजना बनाई जाती है।`,
                )}
              </p>
            </div>

            <div
              lang="hi"
              className="mt-4 rounded-xl border border-beige bg-white px-5 py-4 text-xs leading-relaxed text-charcoal sm:text-sm"
            >
              <strong className="font-semibold text-forest">
                हिन्दी सारांश — पहली विज़िट में क्या साथ लाएं:{" "}
              </strong>
              पिछले 3–6 महीने की ब्लड रिपोर्ट (शुगर/HbA1c, थायरॉयड, लिपिड, किडनी), एक्स-रे/MRI
              रिपोर्ट, वर्तमान में चल रही दवाओं की सूची और आरामदायक ढीले कपड़े। आप इन-क्लिनिक
              (जानकीपुरम) या व्हाट्सएप वीडियो परामर्श भी चुन सकते हैं।
            </div>
          </div>
        </header>

        <div className="bg-ivory py-14 sm:py-20">
          <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6">
            <Reveal>
              <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
                {pick("The 4 Stages of Your Initial OPD Visit", "प्रारंभिक OPD परामर्श के 4 चरण")}
              </h2>
              <div className="mt-5 overflow-x-auto rounded-2xl border border-beige bg-white">
                <table className="w-full min-w-[580px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-beige bg-cream text-xs font-semibold uppercase tracking-wider text-forest">
                      <th className="px-5 py-4">{pick("Stage", "चरण")}</th>
                      <th className="px-5 py-4">{pick("Time", "समय")}</th>
                      <th className="px-5 py-4">{pick("What Happens", "क्या जांचा जाता है")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-beige">
                    {CONSULTATION_STEPS.map((row) => (
                      <tr key={row.step} className="align-top">
                        <td className="px-5 py-4 font-semibold text-forest">
                          {pick(row.step, row.stepHi)}
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap text-muted-foreground">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                            {row.duration}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-charcoal">{row.detail}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>

            <Reveal className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-beige bg-white p-6">
                <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-forest">
                  <ClipboardList className="h-5 w-5 text-gold-deep" aria-hidden="true" />
                  <span>{pick("What to Bring With You", "अपने साथ क्या लाएं")}</span>
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-charcoal">
                  {[
                    "Recent lab reports (HbA1c, lipid profile, TSH, LFT/KFT, Vitamin D/B12)",
                    "Spine/joint X-rays or MRI summaries if consulting for back/neck pain",
                    "Complete list of current prescriptions and supplements",
                    "Comfortable, loose-fitting attire if a physical screening or same-day therapy is planned",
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
              </div>

              <div className="rounded-2xl border border-beige bg-white p-6">
                <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-forest">
                  <Video className="h-5 w-5 text-gold-deep" aria-hidden="true" />
                  <span>{pick("In-Clinic vs WhatsApp Video OPD", "क्लिनिक बनाम वीडियो OPD")}</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-charcoal">
                  {pick(
                    `Both in-clinic visits at Sector I, Jankipuram and online video consultations carry the same ₹${clinic.consultationFee} fee. Hands-on hydrotherapy, mud packs, steam bath, and acupressure require an in-person OPD visit, while diet, routine, sleep hygiene, and home acupressure guidance can begin over video if you live across Lucknow or outstation.`,
                    `सेक्टर I जानकीपुरम में इन-क्लिनिक परामर्श और ऑनलाइन वीडियो परामर्श दोनों का शुल्क ₹${clinic.consultationFee} है। जल-मिट्टी व स्टीम थैरेपी के लिए क्लिनिक आना आवश्यक है, जबकि आहार व दिनचर्या मार्गदर्शन वीडियो से भी शुरू हो सकता है।`,
                  )}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link
                    to="/booking"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground hover:bg-forest-deep"
                  >
                    <span>{pick("Book OPD Token", "OPD टोकन बुक करें")}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/consultation-fees"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-forest/25 bg-ivory px-4 text-xs font-semibold text-forest hover:bg-cream"
                  >
                    <FileText className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                    <span>{pick("Fees & Policies", "शुल्क विवरण")}</span>
                  </Link>
                </div>
              </div>
            </Reveal>

            <div className="flex items-start gap-3 rounded-2xl border border-gold-deep/30 bg-cream p-6">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
              <div className="text-xs leading-relaxed text-charcoal sm:text-sm">
                <strong className="font-semibold text-forest">
                  {pick("Medication Safety Policy: ", "दवा सुरक्षा नीति: ")}
                </strong>
                {pick(
                  "Your consultation never instructs you to stop prescribed blood-pressure, diabetes, thyroid, cardiac, or psychiatric drugs. Any future dosage adjustments must be made solely by the prescribing physician based on follow-up lab monitoring.",
                  "परामर्श के दौरान आपको कभी भी निर्धारित बीपी, शुगर, थायरॉयड या हृदय की दवाएं अपने आप बंद करने को नहीं कहा जाता। दवा में कोई भी बदलाव केवल आपके संबंधित चिकित्सक द्वारा ही किया जाना चाहिए।",
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 text-xs font-semibold">
              <Link
                to="/doctor"
                className="rounded-full border border-beige bg-white px-4 py-2.5 text-forest hover:bg-cream"
              >
                Meet {DEFAULT_DOCTOR.name}
              </Link>
              <Link
                to="/treatments/naturopathy"
                className="rounded-full border border-beige bg-white px-4 py-2.5 text-forest hover:bg-cream"
              >
                Naturopathy Overview
              </Link>
              <Link
                to="/treatments/diet-nutrition"
                className="rounded-full border border-beige bg-white px-4 py-2.5 text-forest hover:bg-cream"
              >
                Satvik Diet & Nutrition
              </Link>
              <Link
                to="/lucknow"
                className="rounded-full border border-beige bg-white px-4 py-2.5 text-forest hover:bg-cream"
              >
                Lucknow Directions
              </Link>
            </div>

            <MedicalEditorialMeta
              publishedDate="2026-12-15"
              lastReviewedDate="2026-12-15"
              references={REFERENCES}
              contraindicationsEn="If you experience acute chest pain, high fever, fainting, severe breathlessness, or sudden neurological symptoms on the day of a scheduled appointment, proceed directly to an emergency hospital department rather than attending an outpatient wellness visit."
              contraindicationsHi="यदि अपॉइंटमेंट के दिन अचानक सीने में दर्द, तेज़ बुखार, बेहोशी, सांस फूलना या अचानक सुन्नपन/कमजोरी हो, तो OPD विज़िट के बजाय तुरंत आपातकालीन अस्पताल जाएं।"
            />
          </div>
        </div>
      </article>
    </div>
  );
}
