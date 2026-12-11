import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertCircle, ArrowRight, CheckCircle2, Droplets, Phone } from "lucide-react";
import { clinic, fullAddress, whatsappLink } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";
import { buildBreadcrumbSchema, buildPageMeta, getRequestOrigin } from "@/lib/seo";
import { Reveal } from "@/components/site/primitives";

const MODALITIES = [
  {
    titleEn: "Hip Bath & Spinal Bath (Hydrotherapy)",
    titleHi: "कटि स्नान व मेरुदंड स्नान (जल चिकित्सा)",
    detailEn:
      "Temperature-regulated water baths targeting pelvic circulation, abdominal bloating, constipation, urinary comfort, and paraspinal nerve tension.",
    detailHi:
      "पेट के निचले हिस्से, कब्ज़, गैस, पाचन सुस्ती व रीढ़ की नसों के तनाव को शांत करने के लिए नियंत्रित तापमान वाला जल स्नान।",
  },
  {
    titleEn: "Solar-Prepared Mud Pack & Mud Therapy",
    titleHi: "सूर्य-तप्त मिट्टी लेप (मड थैरेपी)",
    detailEn:
      "Clean, mineral-rich alluvial clay sieved, dried under sunlight, and applied as abdominal, forehead, eye, or localized joint packs to absorb excess metabolic heat.",
    detailHi:
      "धूप में शोधित शुद्ध खनिज मिट्टी का पेट, माथे व जोड़ों पर लेप जो शरीर की अतिरिक्त गर्मी, एसिडिटी व सूजन को प्राकृतिक रूप से सोखता है।",
  },
  {
    titleEn: "Herbal Steam Bath (Wooden Steam Chamber)",
    titleHi: "हर्बल वाष्प स्नान (स्टीम बाथ चैंबर)",
    detailEn:
      "Individual herbal steam bath keeping the head cool outside the chamber while gentle warmth opens pores, eases muscular stiffness, and stimulates lymphatic circulation.",
    detailHi:
      "सिर को बाहर ठंडा रखकर शरीर को हर्बल भाप देने वाली निजी चैंबर थैरेपी—जकड़े जोड़ों, पसीने द्वारा शुद्धि और भारीपन में उपयोगी।",
  },
  {
    titleEn: "Alternating Hot-Cold Compresses & Packs",
    titleHi: "ठंडी-गर्म पट्टियाँ व संपीडन (Jal Chikitsa)",
    detailEn:
      "Targeted vascular stimulation along sore joints, varicose calves, abdomen, and bruised tissues to encourage local circulation and calm congestion.",
    detailHi:
      "पैरों की उभरी नसों, जोड़ों के दर्द, पेट की सूजन व चोट के बाद रक्त संचार बढ़ाने हेतु क्रमिक ठंडी-गर्म पट्टियाँ।",
  },
];

const SUITABILITY = [
  {
    en: "Acidity, gas, chronic constipation, and sluggish digestion",
    hi: "एसिडिटी, गैस, पुराना कब्ज़ व मंद पाचन",
  },
  {
    en: "Leg heaviness, vascular congestion, and spider/varicose vein discomfort",
    hi: "पैरों का भारीपन व वेरिकोज़ वेंस की तकलीफ",
  },
  {
    en: "Lower back stiffness, skin sluggishness, and excess body heat",
    hi: "कमर की जकड़न, त्वचा की सुस्ती व शरीर में अतिरिक्त गर्मी",
  },
  {
    en: "Stress fatigue, headache tension, and unrefreshing sleep",
    hi: "थकान, सिरदर्द व अनिद्रा से जुड़ी शारीरिक अस्वस्थता",
  },
];

export const Route = createFileRoute("/treatments/hydrotherapy-mud-therapy")({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    return buildPageMeta({
      origin,
      pathname: "/treatments/hydrotherapy-mud-therapy",
      title: "Hydrotherapy, Mud Therapy & Herbal Steam Bath in Lucknow | Sanidhya",
      description:
        "Experience traditional hydrotherapy (hip bath, spinal bath, compresses), solar-prepared mud packs, and individual herbal steam baths at Sanidhya Naturopathy Center, Jankipuram, Lucknow.",
      keywords:
        "hydrotherapy Lucknow, mud therapy Jankipuram, herbal steam bath Lucknow, hip bath naturopathy Lucknow, jal chikitsa mitti chikitsa Lucknow",
      schemas: [
        buildBreadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Hydrotherapy & Mud Therapy", path: "/treatments/hydrotherapy-mud-therapy" },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          name: "Hydrotherapy, Mud Therapy & Herbal Steam Bath in Lucknow",
          description:
            "Traditional Jal Chikitsa, Mitti Chikitsa, and private herbal steam bath protocols supervised by Dr. Kamal Kishore in Jankipuram, Lucknow.",
          lastReviewed: "2026-12-11",
        },
        {
          "@context": "https://schema.org",
          "@type": "MedicalTherapy",
          name: "Naturopathic Hydrotherapy, Mud Therapy & Steam Bath",
          description:
            "Non-invasive water, clay, and herbal steam treatments for digestive cooling, vascular circulation, and stiffness relief.",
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
  component: HydrotherapyMudPage,
});

function HydrotherapyMudPage() {
  const { pick } = useLanguage();

  return (
    <div className="pt-20 sm:pt-24">
      <section className="border-b border-beige bg-ivory py-14 sm:py-20">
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
            <span className="text-forest">
              {pick("Hydrotherapy & Mud Therapy", "जल व मिट्टी चिकित्सा")}
            </span>
          </nav>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
            {pick(
              "Panchamahabhuta Modalities · Jankipuram, Lucknow",
              "पंचमहाभूत चिकित्सा · जानकीपुरम, लखनऊ",
            )}
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-semibold leading-[1.08] text-forest sm:text-5xl lg:text-6xl">
            {pick("Hydrotherapy, Mud Therapy &", "जल चिकित्सा, मिट्टी लेप व")}{" "}
            <span className="italic text-gold-deep">
              {pick("Herbal Steam Bath", "हर्बल स्टीम बाथ")}
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-charcoal/90 sm:text-lg">
            {pick(
              "At Sanidhya Naturopathy Center in Sector I, Jankipuram, water, mineral clay, and gentle herbal steam are matched carefully after Dr. Kamal Kishore reviews your temperature sensitivity, blood pressure, and digestion.",
              "सानिध्य नैचुरोपैथी सेंटर, सेक्टर I जानकीपुरम में डॉ. कमल किशोर द्वारा आपकी प्रकृति, पाचन और ब्लड प्रेशर की जांच के बाद जल स्नान, मिट्टी लेप और निजी हर्बल स्टीम सत्र तय किए जाते हैं।",
            )}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              to="/booking"
              search={{ reason: "Hydrotherapy & Steam Bath Enquiry" }}
              preload="render"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
            >
              <span>{pick("Book OPD Evaluation (₹600)", "OPD परामर्श बुक करें (₹600)")}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={clinic.phoneHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-forest/25 bg-white px-6 text-sm font-semibold text-forest transition-colors hover:bg-cream"
            >
              <Phone className="h-4 w-4 text-gold-deep" aria-hidden="true" />
              <span>
                {pick("Call", "कॉल करें")} {clinic.phoneDisplay}
              </span>
            </a>
            <a
              href={whatsappLink(
                "Hello Sanidhya Naturopathy Center, I would like to enquire about Hydrotherapy, Mud Therapy or Steam Bath sessions.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-forest/25 bg-white px-6 text-sm font-semibold text-forest transition-colors hover:bg-cream"
            >
              {pick("WhatsApp Clinic Desk", "व्हाट्सएप पर पूछें")}
            </a>
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-deep">
                <Droplets className="h-4 w-4" aria-hidden="true" />
                <span>{pick("Traditional Rooms", "निजी चिकित्सा कक्ष")}</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold text-forest sm:text-4xl">
                {pick("Clean, private therapy rooms", "स्वच्छ और शांत चिकित्सा व्यवस्था")}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {pick(
                  "Sessions take place in private treatment rooms inside our ground-floor Sector I clinic — accessible without stairs for older patients and those managing fatigue.",
                  "सभी सत्र हमारे भूतल स्थित निजी कक्षों में होते हैं, जहाँ बुजुर्गों व व्हीलचेयर उपयोगकर्ताओं के लिए सीढ़ी-रहित सहज प्रवेश उपलब्ध है।",
                )}
              </p>
              <ul className="mt-6 space-y-3 border-t border-beige pt-5">
                {SUITABILITY.map((item) => (
                  <li key={item.en} className="flex items-start gap-2.5 text-sm text-charcoal">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                    <span>{pick(item.en, item.hi)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <Reveal>
                <div className="divide-y divide-beige border-y border-beige">
                  {MODALITIES.map((item, idx) => (
                    <div key={item.titleEn} className="py-6">
                      <span className="font-mono text-xs font-semibold text-gold-deep">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-forest">
                        {pick(item.titleEn, item.titleHi)}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {pick(item.detailEn, item.detailHi)}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>

              <div className="mt-8 rounded-2xl border border-beige bg-ivory p-5 text-xs leading-relaxed text-muted-foreground">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                  <p>
                    {pick(
                      "Clinical safety note: Steam bath temperatures and cold-water applications are adjusted or avoided in uncontrolled hypertension, fever, pregnancy, or acute weakness. Suitability is evaluated in-person first.",
                      "चिकित्सकीय सावधानी: अत्यधिक उच्च रक्तचाप, तेज़ बुखार या गंभीर कमजोरी में स्टीम बाथ या ठंडे जल का प्रयोग डॉक्टर की जांच के बाद ही तय किया जाता है।",
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-beige pt-6 text-xs text-muted-foreground">
            <p>
              {pick(
                "Explore related therapies at Sanidhya:",
                "सानिध्य की अन्य प्रमुख चिकित्सा पद्धतियां देखें:",
              )}
            </p>
            <div className="flex flex-wrap gap-4 font-semibold text-forest">
              <Link to="/treatments/acupressure-sujok-lucknow" className="underline underline-offset-4 hover:text-gold-deep">
                {pick("Acupressure & Sujok →", "एक्यूप्रेशर व सुजोक →")}
              </Link>
              <Link to="/treatments/spine-back-pain" className="underline underline-offset-4 hover:text-gold-deep">
                {pick("Spine & Sciatica →", "रीढ़ व साइटिका →")}
              </Link>
              <Link to="/treatments/gut-metabolic-care" className="underline underline-offset-4 hover:text-gold-deep">
                {pick("Gut & Metabolic Support →", "पाचन व शुगर देखभाल →")}
              </Link>
              <Link to="/services" className="underline underline-offset-4 hover:text-gold-deep">
                {pick("All 23 Services →", "सभी 23 सेवाएं →")}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
