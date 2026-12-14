import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertCircle, ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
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

const EVIDENCE_ROWS = [
  {
    area: "Mechanical Neck, Shoulder & Lower Back Tension",
    areaHi: "गर्दन, कंधे व कमर की मांसपेशी जकड़न",
    benefit:
      "May help ease localized muscular guarding, trigger-point tenderness, and short-term stiffness when paired with posture work.",
    limitation:
      "Evidence relies largely on small clinical trials; it does not repair structural disc herniation or advanced spinal stenosis.",
    caution:
      "Avoid deep pressure over acute fractures, spinal instability, or radicular worsening.",
  },
  {
    area: "Tension Headaches & Sleep Restlessness",
    areaHi: "तनाव जनित सिरदर्द व अनिद्रा",
    benefit:
      "Gentle cranial, cervical, and hand/foot point stimulation promotes relaxation and parasympathetic wind-down.",
    limitation:
      "Responses vary individually; chronic migraines or sleep apnea require formal medical evaluation.",
    caution:
      "Sudden 'thunderclap' headache, fever with neck stiffness, or vision loss requires emergency hospital care.",
  },
  {
    area: "Nausea & Mild Digestive Discomfort",
    areaHi: "मतली व हल्की पाचन असहजता",
    benefit:
      "Wrist point (P6 / Nei Guan) stimulation has supportive evidence in complementary care summaries for mild nausea.",
    limitation: "Does not treat ulcers, gallstones, appendicitis, or gastrointestinal bleeding.",
    caution:
      "Avoid firm abdominal pressure during pregnancy, acute abdominal pain, or recent abdominal surgery.",
  },
  {
    area: "Nerve Tingling & Joint Comfort (Sujok)",
    areaHi: "हाथ-पैर की झुनझुनी व जोड़ों का दर्द",
    benefit:
      "Non-invasive hand/foot correspondence points can support comfort and home self-care between clinic visits.",
    limitation:
      "Sujok correspondence models have limited randomized clinical trial data; severe neuropathy needs B12, HbA1c, or nerve-conduction testing.",
    caution:
      "Do not apply seeds, tight bands, or strong pressure on broken skin, diabetic foot ulcers, or severe edema.",
  },
];

const REFERENCES = [
  {
    label: "NCCIH (National Center for Complementary and Integrative Health, NIH)",
    detail:
      "Evidence summaries on Acupressure, Reflexology, and Massage: supportive symptom relief, study quality limitations, and safety precautions.",
  },
  {
    label: "CCRYN / Ministry of AYUSH",
    detail:
      "Standard clinical contraindications and non-invasive scope for manual point therapies in Indian OPD practice.",
  },
];

export const Route = createFileRoute("/health-guides/acupressure-benefits-limitations-precautions")(
  {
    loader: () => ({ origin: getRequestOrigin() }),
    head: ({ loaderData }) => {
      const origin = loaderData?.origin ?? "";
      const pathname = "/health-guides/acupressure-benefits-limitations-precautions";
      const title = "Acupressure & Sujok: Benefits, Evidence Limits & Precautions | Sanidhya";
      const description =
        "Balanced medical overview of acupressure and Sujok therapy: where gentle manual point pressure helps comfort, evidence limitations, and strict contraindications.";
      return buildPageMeta({
        origin,
        pathname,
        type: "article",
        title,
        description,
        keywords:
          "acupressure benefits and limitations, acupressure contraindications, Sujok precautions, safe acupressure Lucknow",
        datePublished: "2026-12-15",
        dateModified: "2026-12-15",
        schemas: [
          buildBreadcrumbSchema(origin, [
            { name: "Home", path: "/" },
            { name: "Health Guides", path: "/health-guides" },
            { name: "Acupressure Benefits, Limitations & Precautions", path: pathname },
          ]),
          buildArticleSchema({
            origin,
            pathname,
            headline: "Acupressure & Sujok: Evidence, Benefits, Limitations & Contraindications",
            description,
            datePublished: "2026-12-15",
            dateModified: "2026-12-15",
            lastReviewed: "2026-12-15",
            citations: [
              "NCCIH (NIH) Complementary Health Evidence Summaries",
              "Ministry of AYUSH / CCRYN Clinical Precautions",
            ],
          }),
        ],
      });
    },
    component: AcupressureSafetyGuidePage,
  },
);

function AcupressureSafetyGuidePage() {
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
                {pick("Acupressure & Safety", "एक्यूप्रेशर व सावधानियाँ")}
              </span>
            </nav>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
              {pick(
                "Evidence & Safety · 6 min read · Reviewed 2026-12-15",
                "साक्ष्य व सुरक्षा · 6 मिनट पठन · समीक्षित 2026-12-15",
              )}
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.1] text-forest sm:text-5xl">
              {pick(
                "Acupressure & Sujok: Evidence, Benefits, Limitations & Contraindications",
                "एक्यूप्रेशर व सुजोक: लाभ, वैज्ञानिक साक्ष्य की सीमाएं एवं सावधानियाँ",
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
                  "Acupressure is generally safe, non-invasive manual therapy that may support short-term relief from muscle tension, neck/back stiffness, mild nausea, and stress-related headaches. However, it does not cure structural disc prolapse, diabetes, or neurological diseases, and must never be applied over blood clots (DVT), fractures, open wounds, or acute neurological red flags.",
                  "एक्यूप्रेशर एक सुरक्षित, गैर-आक्रामक पद्धति है जो मांसपेशियों के तनाव, गर्दन-कमर की जकड़न व तनाव के सिरदर्द में राहत दे सकती है। लेकिन यह स्लिप डिस्क, शुगर या गंभीर नसों की बीमारी को जड़ से खत्म करने का दावा नहीं करती और फ्रैक्चर, DVT क्लॉट या खुले घाव पर वर्जित है।",
                )}
              </p>
            </div>

            <div
              lang="hi"
              className="mt-4 rounded-xl border border-beige bg-white px-5 py-4 text-xs leading-relaxed text-charcoal sm:text-sm"
            >
              <strong className="font-semibold text-forest">
                हिन्दी सारांश — सुरक्षित एक्यूप्रेशर व सुजोक अभ्यास:{" "}
              </strong>
              सानिध्य क्लिनिक (लखनऊ) में बिना किसी तेज़ झटके या दर्दनाक दबाव के केवल सौम्य बिंदु
              चिकित्सा की जाती है। यदि हाथ-पैर में अचानक कमजोरी, मल-मूत्र नियंत्रण में गड़बड़ी या
              पैरों में सूजन व लालिमा हो, तो एक्यूप्रेशर के बजाय तुरंत अस्पताल में जांच कराएं।
            </div>
          </div>
        </header>

        <div className="bg-ivory py-14 sm:py-20">
          <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6">
            <Reveal>
              <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
                {pick(
                  "Benefits vs Evidence Limitations & Precautions",
                  "लाभ बनाम साक्ष्य सीमाएं व सावधानियाँ",
                )}
              </h2>
              <div className="mt-5 overflow-x-auto rounded-2xl border border-beige bg-white">
                <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-beige bg-cream text-xs font-semibold uppercase tracking-wider text-forest">
                      <th className="px-5 py-4">{pick("Condition Focus", "उपयोग क्षेत्र")}</th>
                      <th className="px-5 py-4">
                        {pick("Potential Supportive Benefit", "संभावित सहायक लाभ")}
                      </th>
                      <th className="px-5 py-4">
                        {pick("Evidence Limitation", "साक्ष्य की सीमाएं")}
                      </th>
                      <th className="px-5 py-4">{pick("Precautions", "सावधानियाँ")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-beige">
                    {EVIDENCE_ROWS.map((row) => (
                      <tr key={row.area} className="align-top">
                        <td className="px-5 py-4 font-semibold text-forest">
                          {pick(row.area, row.areaHi)}
                        </td>
                        <td className="px-5 py-4 text-charcoal">{row.benefit}</td>
                        <td className="px-5 py-4 text-muted-foreground">{row.limitation}</td>
                        <td className="px-5 py-4 text-xs leading-relaxed text-charcoal">
                          {row.caution}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>

            <Reveal className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-beige bg-white p-6">
                <h2 className="font-display text-xl font-semibold text-forest">
                  {pick("Safe OPD Practice at Sanidhya", "सानिध्य में सुरक्षित OPD अभ्यास")}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-charcoal">
                  {[
                    `Every case starts with a ${clinic.consultationDuration} review by ${DEFAULT_DOCTOR.name} (₹${clinic.consultationFee} OPD).`,
                    "No forceful high-velocity spinal cracking or painful bruising pressure.",
                    "Prior MRI, X-ray, and blood-sugar/neuropathy history are checked before point selection.",
                    "Gentle home self-care points are demonstrated only where safe for the patient.",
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

              <div className="rounded-2xl border border-gold-deep/30 bg-cream p-6">
                <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-forest">
                  <ShieldAlert className="h-5 w-5 text-gold-deep" aria-hidden="true" />
                  <span>
                    {pick(
                      "Absolute Contraindications & Red Flags",
                      "पूर्ण निषेध व आपातकालीन संकेत",
                    )}
                  </span>
                </h2>
                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-charcoal sm:text-sm">
                  <li>• Suspected deep vein thrombosis (calf swelling, warmth, tenderness)</li>
                  <li>• Open wounds, burns, skin infections, or recent surgical incisions</li>
                  <li>• Known fractures, severe osteoporosis, or unstable spine trauma</li>
                  <li>
                    • Progressive limb weakness, foot drop, or loss of bowel/bladder control
                    (medical emergency)
                  </li>
                  <li>• Certain pregnancy-sensitive points (LI4, SP6, abdominal pressure)</li>
                </ul>
              </div>
            </Reveal>

            <div className="flex items-start gap-3 rounded-2xl border border-beige bg-white p-6">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
              <p className="text-xs leading-relaxed text-charcoal sm:text-sm">
                <strong className="font-semibold text-forest">
                  {pick("Complementary Role Only: ", "केवल पूरक भूमिका: ")}
                </strong>
                {pick(
                  "Acupressure and Sujok complement posture ergonomics, physiotherapy/yoga, and conventional physician monitoring. Never delay urgent diagnostic imaging or stop prescribed nerve, pain, or chronic medications without your doctor's supervision.",
                  "एक्यूप्रेशर व सुजोक केवल पूरक सहयोग हैं। आवश्यक जांच या डॉक्टर द्वारा दी गई दवाएं अपनी मर्ज़ी से बंद न करें।",
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/booking"
                search={{ reason: "Acupressure / Spine Assessment" }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-forest-deep"
              >
                <span>{pick("Book Safe OPD Assessment", "सुरक्षित OPD जांच बुक करें")}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/treatments/acupressure-sujok-lucknow"
                className="rounded-full border border-beige bg-white px-4 py-2.5 text-xs font-semibold text-forest hover:bg-cream"
              >
                Acupressure & Sujok Service Page
              </Link>
              <Link
                to="/treatments/spine-back-pain"
                className="rounded-full border border-beige bg-white px-4 py-2.5 text-xs font-semibold text-forest hover:bg-cream"
              >
                Spine & Back Pain Care
              </Link>
              <Link
                to="/consultation-fees"
                className="rounded-full border border-beige bg-white px-4 py-2.5 text-xs font-semibold text-forest hover:bg-cream"
              >
                OPD Fees
              </Link>
            </div>

            <MedicalEditorialMeta
              publishedDate="2026-12-15"
              lastReviewedDate="2026-12-15"
              references={REFERENCES}
              contraindicationsEn="Do not apply acupressure over varicose ulcers, DVT clots, malignant lesions, fractures, or infected skin. Patients on anticoagulants (blood thinners) or with severe thrombocytopenia require ultra-gentle pressure only after physician clearance."
              contraindicationsHi="वेरिकोज़ अल्सर, DVT क्लॉट, फ्रैक्चर या संक्रमित त्वचा पर दबाव न दें। खून पतला करने की दवा (ब्लड थिनर) लेने वाले मरीज बिना डॉक्टर की सलाह के गहरा दबाव न लें।"
            />
          </div>
        </div>
      </article>
    </div>
  );
}
