import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Droplets,
  Hand,
  Leaf,
  Phone,
  Salad,
  Sun,
} from "lucide-react";
import { MedicalEditorialMeta } from "@/components/site/MedicalEditorialMeta";
import { Reveal } from "@/components/site/primitives";
import { DEFAULT_DOCTOR } from "@/lib/appointment";
import { clinic, whatsappLink } from "@/lib/clinic";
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

const PILLAR_MODALITIES = [
  {
    modality: "Mud Therapy (Mitti Chikitsa)",
    modalityHi: "मिट्टी चिकित्सा (मड थैरेपी)",
    focus: "Abdominal cooling, acidity, bloating, localized joint heat",
    format: "Solar-prepared clean alluvial clay packs (20–30 min)",
    caution: "Avoid on open skin wounds, acute chills, or active skin infections.",
    to: "/treatments/hydrotherapy-mud-therapy" as const,
  },
  {
    modality: "Hydrotherapy (Jal Chikitsa)",
    modalityHi: "जल चिकित्सा (हाइड्रोथैरेपी)",
    focus: "Sluggish bowel rhythm, pelvic/spinal relaxation, leg heaviness",
    format: "Hip bath, spinal bath, alternating hot-cold compresses",
    caution:
      "Avoid extreme cold or hot applications in severe cardiac instability or sensory loss.",
    to: "/treatments/hydrotherapy-mud-therapy" as const,
  },
  {
    modality: "Herbal Steam Bath",
    modalityHi: "हर्बल वाष्प स्नान (स्टीम बाथ)",
    focus: "Muscular stiffness, general heaviness, controlled perspiration",
    format: "Individual wooden chamber with head kept cool outside",
    caution: "Contraindicated in uncontrolled hypertension, pregnancy, acute fever, or dizziness.",
    to: "/treatments/hydrotherapy-mud-therapy" as const,
  },
  {
    modality: "Acupressure & Sujok",
    modalityHi: "एक्यूप्रेशर व सुजोक थैरेपी",
    focus: "Cervical stiffness, lumbar ache, sciatica discomfort, tingling",
    format: "Targeted manual point pressure & hand/foot correspondence",
    caution: "Avoid deep pressure over fractures, DVT clots, inflamed veins, or surgical sites.",
    to: "/treatments/acupressure-sujok-lucknow" as const,
  },
  {
    modality: "Satvik Diet & Lifestyle",
    modalityHi: "सात्विक आहार व दिनचर्या",
    focus: "Meal regularity, digestive ease, metabolic & sleep hygiene",
    format: "Household-practical seasonal meal & timing plan",
    caution: "Never use fasting or dietary shifts to replace prescribed diabetes or BP medication.",
    to: "/treatments/diet-nutrition" as const,
  },
  {
    modality: "Therapeutic Yoga & Yoga Nidra",
    modalityHi: "चिकित्सकीय योग व योग निद्रा",
    focus: "Postural mobility, breath regulation, sleep & stress recovery",
    format: "Supervised adaptive asanas, Pranayama & guided relaxation",
    caution: "Postures must be adapted for disc bulge, glaucoma, or recent orthopedic surgery.",
    to: "/treatments/yoga-reiki-lucknow" as const,
  },
];

const REFERENCES = [
  {
    label: "Ministry of AYUSH & CCRYN (Govt. of India)",
    detail:
      "Central Council for Research in Yoga & Naturopathy clinical frameworks for Hydrotherapy, Mud Therapy, Dietetics, and Therapeutic Yoga.",
  },
  {
    label: "World Health Organization (WHO)",
    detail:
      "WHO Traditional Medicine Strategy: patient-safety standards and evidence-informed integration alongside conventional healthcare.",
  },
  {
    label: "ICMR–National Institute of Nutrition (NIN)",
    detail:
      "Dietary Guidelines for Indians (2024): balanced daily nutrition, whole-food fiber intake, and sodium/sugar moderation.",
  },
  {
    label: "NCCIH (National Institutes of Health)",
    detail:
      "Complementary and Integrative Health evidence summaries on manual therapies, yoga, and clinical precautions.",
  },
];

export const Route = createFileRoute("/treatments/naturopathy")({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    const pathname = "/treatments/naturopathy";
    return buildPageMeta({
      origin,
      pathname,
      title: "Naturopathy Treatment in Lucknow | OPD Day-Care Clinic | Sanidhya",
      description:
        "Comprehensive OPD naturopathy care with Dr. Kamal Kishore at Sanidhya Naturopathy Center, Jankipuram, Lucknow. 45–60 min evaluations (₹600 OPD), hydrotherapy, mud therapy, diet, acupressure, and yoga.",
      keywords:
        "naturopathy treatment in Lucknow, naturopathy clinic Jankipuram Lucknow, Dr Kamal Kishore naturopathy, OPD naturopathy center Lucknow",
      datePublished: "2026-12-15",
      dateModified: "2026-12-15",
      schemas: [
        buildBreadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Naturopathy", path: pathname },
        ]),
        buildWebPageSchema({
          origin,
          pathname,
          type: "MedicalWebPage",
          name: "Naturopathy Care in Jankipuram, Lucknow",
          description:
            "Pillar guide to drug-free OPD naturopathy consultations and therapies supervised by Dr. Kamal Kishore in Sector I, Jankipuram, Lucknow.",
          datePublished: "2026-12-15",
          lastReviewed: "2026-12-15",
          includeReviewer: true,
        }),
        {
          "@context": "https://schema.org",
          "@type": "MedicalTherapy",
          name: "OPD Naturopathy & Holistic Lifestyle Care",
          description:
            "Complementary non-surgical OPD care combining hydrotherapy, mud therapy, herbal steam, acupressure, Sujok, therapeutic yoga, and Satvik dietary planning.",
          provider: clinicRef(origin),
          recognizingAuthority: {
            "@type": "Organization",
            name: "Ministry of AYUSH, Government of India",
          },
          relevantSpecialty: "Naturopathy",
          url: resolveAbsoluteUrl(origin, pathname),
        },
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Naturopathy OPD Consultation",
          provider: clinicRef(origin),
          performer: physicianRef(origin),
          areaServed: "Lucknow, Uttar Pradesh",
          offers: {
            "@type": "Offer",
            price: String(clinic.consultationFee),
            priceCurrency: "INR",
          },
        },
      ],
    });
  },
  component: NaturopathyPillarPage,
});

function NaturopathyPillarPage() {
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
            <span className="text-forest">{pick("Naturopathy", "प्राकृतिक चिकित्सा")}</span>
          </nav>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
                {pick(
                  "OPD Day-Care Naturopathy · Jankipuram, Lucknow",
                  "OPD डे-केयर प्राकृतिक चिकित्सा · जानकीपुरम, लखनऊ",
                )}
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-forest sm:text-5xl lg:text-6xl">
                {pick("Drug-free", "दवा-रहित")}{" "}
                <span className="italic text-gold-deep">
                  {pick("naturopathy care", "प्राकृतिक चिकित्सा")}
                </span>{" "}
                {pick("for daily recovery", "दैनिक स्वास्थ्य सुधार हेतु")}
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {pick(
                  `Led by ${DEFAULT_DOCTOR.name} (${clinic.careFormat}) at ${clinic.address.line1}, ${clinic.address.area}, Lucknow. ₹${clinic.consultationFee} OPD fee paid at clinic.`,
                  `${DEFAULT_DOCTOR.name} के मार्गदर्शन में ${clinic.address.area}, लखनऊ में OPD डे-केयर सेवा (इनपेशेंट स्टे उपलब्ध नहीं)। परामर्श शुल्क ₹${clinic.consultationFee} क्लिनिक पर देय।`,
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
                "Naturopathy at Sanidhya Naturopathy Center is a non-surgical, OPD day-care approach combining hydrotherapy, mud packs, herbal steam, acupressure, Sujok, therapeutic yoga, and Indian-kitchen diet guidance. Every new visit begins with a 45–60 minute constitutional consultation (₹600 paid at clinic) with Dr. Kamal Kishore to support chronic comfort alongside your regular medical care.",
                "सानिध्य नैचुरोपैथी सेंटर में प्राकृतिक चिकित्सा एक गैर-शल्य, OPD डे-केयर पद्धति है जिसमें जल चिकित्सा, मिट्टी लेप, हर्बल भाप, एक्यूप्रेशर, सुजोक, योग व घरेलू सात्विक आहार शामिल हैं। डॉ. कमल किशोर के साथ 45–60 मिनट का पहला परामर्श (₹600 क्लिनिक पर देय) आपकी नियमित चिकित्सा के पूरक के रूप में कार्य करता है।",
              )}
            </p>
          </div>

          {/* SSR-visible Hindi summary block for Hindi search indexing */}
          <div
            lang="hi"
            className="mt-4 rounded-xl border border-beige bg-white px-5 py-4 text-xs leading-relaxed text-charcoal sm:text-sm"
          >
            <strong className="font-semibold text-forest">
              हिन्दी सारांश — जानकीपुरम, लखनऊ में प्राकृतिक चिकित्सा (OPD क्लिनिक):{" "}
            </strong>
            सानिध्य नैचुरोपैथी सेंटर (H-D/98, सेक्टर I, जानकी विहार कॉलोनी, जानकीपुरम, लखनऊ 226021)
            में डॉ. कमल किशोर द्वारा 45–60 मिनट की OPD जांच (शुल्क ₹600) के बाद जल चिकित्सा, मिट्टी
            लेप, स्टीम बाथ, एक्यूप्रेशर, सुजोक व योग मार्गदर्शन दिया जाता है। यह केवल डे-केयर OPD
            क्लिनिक है (भर्ती/आवासीय सुविधा नहीं)।
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/booking"
              search={{ reason: "Naturopathy Consultation" }}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
            >
              <span>{pick("Book ₹600 OPD Consultation", "₹600 OPD परामर्श बुक करें")}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={clinic.phoneHref}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-forest/25 bg-white px-5 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
            >
              <Phone className="h-4 w-4 text-gold-deep" aria-hidden="true" />
              <span>Call {clinic.phoneDisplay}</span>
            </a>
            <a
              href={whatsappLink(
                "Hello Sanidhya Naturopathy Center, I would like to enquire about an OPD naturopathy consultation.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-forest/25 bg-white px-5 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
            >
              <span>{pick("WhatsApp Clinic Desk", "व्हाट्सएप पर पूछें")}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold text-forest sm:text-4xl">
              {pick(
                "Core Naturopathy Modalities & Safety Scope",
                "प्रमुख प्राकृतिक चिकित्सा पद्धतियाँ व सावधानियाँ",
              )}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {pick(
                "Rooted in the Panchamahabhuta principle (earth, water, air, warmth, and structured rest), therapies are selected individually after reviewing your lab reports, blood pressure, and mobility.",
                "पंचमहाभूत सिद्धांत (मिट्टी, जल, वायु, ऊष्मा व संतुलित विश्राम) पर आधारित ये पद्धतियाँ आपकी मेडिकल रिपोर्ट, बीपी और शारीरिक क्षमता की जांच के बाद ही चुनी जाती हैं।",
              )}
            </p>

            <div className="mt-8 overflow-x-auto rounded-2xl border border-beige bg-white">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-beige bg-cream text-xs font-semibold uppercase tracking-wider text-forest">
                    <th className="px-5 py-4">{pick("Therapy", "चिकित्सा पद्धति")}</th>
                    <th className="px-5 py-4">
                      {pick("Primary Supportive Focus", "मुख्य सहायक क्षेत्र")}
                    </th>
                    <th className="px-5 py-4">
                      {pick("OPD Session Format", "OPD सत्र का स्वरूप")}
                    </th>
                    <th className="px-5 py-4">
                      {pick("Key Contraindications", "प्रमुख सावधानियाँ")}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-beige">
                  {PILLAR_MODALITIES.map((row) => (
                    <tr key={row.modality} className="align-top">
                      <td className="px-5 py-4 font-semibold text-forest">
                        <Link
                          to={row.to}
                          className="underline decoration-beige underline-offset-4 hover:text-gold-deep"
                        >
                          {pick(row.modality, row.modalityHi)}
                        </Link>
                      </td>
                      <td className="px-5 py-4 text-charcoal">{row.focus}</td>
                      <td className="px-5 py-4 text-muted-foreground">{row.format}</td>
                      <td className="px-5 py-4 text-xs leading-relaxed text-muted-foreground">
                        {row.caution}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="mt-12 grid gap-8 lg:grid-cols-12">
            <div className="rounded-2xl border border-beige bg-white p-6 sm:p-8 lg:col-span-7">
              <h2 className="font-display text-2xl font-semibold text-forest">
                {pick("How OPD Care Works at Sanidhya", "सानिध्य में OPD देखभाल की प्रक्रिया")}
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-charcoal">
                {[
                  {
                    icon: Leaf,
                    text: pick(
                      `45–60 minute constitutional case-taking with ${DEFAULT_DOCTOR.name} (₹600 OPD fee paid at clinic).`,
                      `${DEFAULT_DOCTOR.name} के साथ 45–60 मिनट का विस्तृत केस-टेकिंग परामर्श (₹600 क्लिनिक पर देय)।`,
                    ),
                  },
                  {
                    icon: Droplets,
                    text: pick(
                      "Ground-floor step-free therapy suites for hydrotherapy, solar mud packs, and herbal steam.",
                      "ग्राउंड-फ्लोर पर स्टेप-फ्री जल चिकित्सा, मिट्टी लेप और हर्बल स्टीम बाथ कक्ष।",
                    ),
                  },
                  {
                    icon: Hand,
                    text: pick(
                      "Non-invasive acupressure and Sujok correspondence points taught for safe home continuity.",
                      "घर पर सुरक्षित अभ्यास हेतु एक्यूप्रेशर व सुजोक बिंदुओं का सरल मार्गदर्शन।",
                    ),
                  },
                  {
                    icon: Salad,
                    text: pick(
                      "Practical Indian-kitchen Satvik meal timing and hydration adjustments—no crash fasting.",
                      "सामान्य भारतीय रसोई के अनुरूप सात्विक भोजन समय और जल सेवन योजना।",
                    ),
                  },
                  {
                    icon: Sun,
                    text: pick(
                      "OPD day-care schedule (Mon–Sat 10 AM–9:30 PM, Sun 10 AM–2 PM) with no overnight residential stay.",
                      "OPD डे-केयर समय (सोम–शनि सुबह 10–रात 9:30, रवि सुबह 10–दोपहर 2); आवासीय भर्ती नहीं।",
                    ),
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.text} className="flex items-start gap-3">
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                      <span>{item.text}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-2xl border border-gold-deep/30 bg-cream p-6">
                <div className="flex items-start gap-3">
                  <AlertCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep"
                    aria-hidden="true"
                  />
                  <div className="text-xs leading-relaxed text-charcoal sm:text-sm">
                    <h3 className="font-display text-lg font-semibold text-forest">
                      {pick(
                        "Evidence & Emergency Boundaries",
                        "साक्ष्य सीमाएं एवं आपातकालीन सावधानी",
                      )}
                    </h3>
                    <p className="mt-2">
                      {pick(
                        "Naturopathy provides supportive lifestyle, digestive, musculoskeletal, and stress-recovery care. It does not cure chronic diseases on its own, and clinical evidence varies by condition. Never stop insulin, antihypertensives, thyroid tablets, or other prescribed medications without your physician's explicit guidance.",
                        "प्राकृतिक चिकित्सा जीवनशैली, पाचन, जोड़ों व तनाव में पूरक सहयोग प्रदान करती है; यह किसी रोग के चमत्कारिक इलाज का दावा नहीं करती। अपने चिकित्सक की सलाह के बिना शुगर, बीपी या अन्य निर्धारित दवाएं बंद न करें।",
                      )}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-beige bg-white p-6">
                <h3 className="font-display text-xl font-semibold text-forest">
                  {pick("Explore Related Guides & Pages", "संबंधित मार्गदर्शिकाएँ व सेवाएं")}
                </h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {[
                    {
                      to: "/treatments/spine-back-pain" as const,
                      label: "Spine, Back Pain & Sciatica Support",
                    },
                    {
                      to: "/treatments/gut-metabolic-care" as const,
                      label: "Gut, Blood Sugar & BP Routine Care",
                    },
                    {
                      to: "/treatments/diet-nutrition" as const,
                      label: "Satvik Diet & Nutrition Guidance",
                    },
                    {
                      to: "/health-guides/naturopathy-vs-ayurveda" as const,
                      label: "Guide: Naturopathy vs Ayurveda",
                    },
                    {
                      to: "/health-guides/what-to-expect-naturopathy-consultation" as const,
                      label: "Guide: What to Expect in Your Consultation",
                    },
                    {
                      to: "/consultation-fees" as const,
                      label: "Transparent OPD Fees & Therapy Guidance",
                    },
                    { to: "/doctor" as const, label: "Dr. Kamal Kishore — Practitioner Profile" },
                    { to: "/lucknow" as const, label: "Directions from 23 Lucknow Areas" },
                  ].map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="inline-flex items-center gap-1.5 font-medium text-forest underline decoration-beige underline-offset-4 hover:text-gold-deep"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <MedicalEditorialMeta
            publishedDate="2026-12-15"
            lastReviewedDate="2026-12-15"
            references={REFERENCES}
            contraindicationsEn="Avoid herbal steam baths during acute fever, pregnancy, uncontrolled high blood pressure, or severe cardiovascular instability. Avoid cold/hot hydrotherapy extremes if sensory neuropathy or open wounds are present. Seek urgent hospital care for chest pain, sudden limb weakness, loss of bowel/bladder control, or severe acute infection."
            contraindicationsHi="तेज़ बुखार, गर्भावस्था, अनियंत्रित उच्च रक्तचाप या गंभीर हृदय रोग में स्टीम बाथ न लें। खुले घाव, गंभीर संक्रमण या नसों में संवेदना की कमी होने पर अत्यधिक ठंडे-गर्म जल अनुप्रयोग से बचें। सीने में दर्द, अचानक कमजोरी या मल-मूत्र नियंत्रण खोने पर तुरंत आपातकालीन अस्पताल जाएं।"
          />
        </div>
      </section>
    </div>
  );
}
