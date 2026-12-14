import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertCircle, ArrowRight, CheckCircle2, Hand, Phone } from "lucide-react";
import { clinic, whatsappLink } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";
import {
  buildBreadcrumbSchema,
  buildPageMeta,
  buildWebPageSchema,
  clinicRef,
  getRequestOrigin,
} from "@/lib/seo";
import { MedicalEditorialMeta } from "@/components/site/MedicalEditorialMeta";
import { Reveal } from "@/components/site/primitives";
import { ClinicalCases } from "@/components/site/ClinicalCases";

const MODALITIES = [
  {
    titleEn: "Meridian Acupressure & Deep Myofascial Release",
    titleHi: "मर्म बिंदु एक्यूप्रेशर व मांसपेशी विश्राम",
    detailEn:
      "Controlled manual thumb and palm pressure along cervical, thoracic, lumbar, and limb meridian points to calm trigger points, release stiffness, and reduce local aching.",
    detailHi:
      "गर्दन, कंधों, कमर और पैरों के प्रमुख एक्यूप्रेशर बिंदुओं पर संतुलित दबाव द्वारा मांसपेशियों की जकड़न व दर्द को कम करना।",
  },
  {
    titleEn: "Sujok Hand & Foot Correspondence Therapy",
    titleHi: "सुजोक (हाथ-पैर रिफ्लेक्स) थैरेपी",
    detailEn:
      "Mapping painful organs and spinal segments onto miniature correspondence points on the hands (Su) and feet (Jok), gently stimulated with blunt probes, seeds, or micro-magnets.",
    detailHi:
      "हथेली और तलवे के सूक्ष्म प्रतिबिंब बिंदुओं पर ब्लंट प्रोब, मेथी दाना या माइक्रो-मैग्नेट लगाकर नसों और जोड़ों को सहज राहत देना।",
  },
  {
    titleEn: "Periorbital & Cranial Reflex Support",
    titleHi: "नेत्र व मस्तक रिफ्लेक्स देखभाल",
    detailEn:
      "Gentle non-invasive point stimulation combined with calm eye relaxation practices for sinus heaviness, tension headaches, and pediatric muscle coordination cases.",
    detailHi:
      "सिरदर्द, साइनस के भारीपन और आंखों की मांसपेशियों के समन्वय में सहायक सौम्य मर्म व त्राटक अभ्यास।",
  },
  {
    titleEn: "Self-Care Point Mapping for Home Continuity",
    titleHi: "घर पर स्वयं अभ्यास हेतु बिंदु मार्गदर्शन",
    detailEn:
      "At the end of your OPD visit, Dr. Kamal Kishore explains simple safe pressure zones you can gently press between clinic appointments.",
    detailHi:
      "क्लिनिक विज़िट के बाद डॉ. कमल किशोर आपको घर पर सुरक्षित रूप से दबाने योग्य सरल बिंदु व मुद्रा अभ्यास समझाते हैं।",
  },
];

const INDICATIONS = [
  {
    en: "Cervical neck pain, shoulder tightness & desk posture strain",
    hi: "सर्वाइकल, गर्दन व कंधे की जकड़न",
  },
  {
    en: "Lower back ache, sciatica tingling & hip tightness",
    hi: "कमर दर्द, साइटिका व नसों की झुनझुनाहट",
  },
  { en: "Numbness or tingling sensations in hands and feet", hi: "हाथ-पैर में सुन्नपन या झुनझुनी" },
  { en: "Knee joint soreness & morning stiffness", hi: "घुटनों का दर्द व सुबह की जकड़न" },
  {
    en: "Tension headaches, migraine frequency & sleep restlessness",
    hi: "तनाव जनित सिरदर्द व नींद की कमी",
  },
];

export const Route = createFileRoute("/treatments/acupressure-sujok-lucknow")({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    return buildPageMeta({
      origin,
      pathname: "/treatments/acupressure-sujok-lucknow",
      title: "Acupressure & Sujok Therapy in Jankipuram, Lucknow | Sanidhya",
      description:
        "Drug-free acupressure and Sujok correspondence therapy with Dr. Kamal Kishore at Sanidhya Naturopathy Center, Jankipuram, Lucknow for cervical stiffness, sciatica, joint aches, and numbness.",
      keywords:
        "acupressure Lucknow, sujok therapy Jankipuram Lucknow, acupressure doctor near me, cervical acupressure Lucknow, nerve numbness sujok",
      schemas: [
        buildBreadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Acupressure & Sujok Therapy", path: "/treatments/acupressure-sujok-lucknow" },
        ]),
        buildWebPageSchema({
          origin,
          pathname: "/treatments/acupressure-sujok-lucknow",
          type: "MedicalWebPage",
          name: "Acupressure & Sujok Therapy in Jankipuram, Lucknow",
          description:
            "Point-based acupressure and Sujok hand-foot correspondence sessions with Dr. Kamal Kishore at Sanidhya Naturopathy Center.",
          datePublished: "2026-12-15",
          lastReviewed: "2026-12-15",
          includeReviewer: true,
        }),
        {
          "@context": "https://schema.org",
          "@type": ["MedicalTherapy", "Service"],
          name: "Acupressure & Sujok Reflexology",
          description:
            "Gentle manual point therapy and Sujok seed/magnet protocols for musculoskeletal and nerve comfort.",
          provider: clinicRef(origin),
          areaServed: "Lucknow, Uttar Pradesh",
        },
      ],
    });
  },
  component: AcupressureSujokPage,
});

function AcupressureSujokPage() {
  const { pick, isHindi } = useLanguage();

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
              {pick("Acupressure & Sujok Therapy", "एक्यूप्रेशर व सुजोक थैरेपी")}
            </span>
          </nav>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
            {pick(
              "Point & Reflex Therapy · Jankipuram, Lucknow",
              "मर्म व रिफ्लेक्स चिकित्सा · जानकीपुरम, लखनऊ",
            )}
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-semibold leading-[1.08] text-forest sm:text-5xl lg:text-6xl">
            {pick("Acupressure &", "एक्यूप्रेशर एवं")}{" "}
            <span className="italic text-gold-deep">{pick("Sujok Therapy", "सुजोक चिकित्सा")}</span>{" "}
            {pick("in Lucknow", "(लखनऊ)")}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-charcoal/90 sm:text-lg">
            {pick(
              "Needles-free, drug-free acupressure and Sujok correspondence therapy led by Dr. Kamal Kishore for cervical pain, lumbar stiffness, tingling numbness, and chronic fatigue.",
              "बिना सुई या दवा के, डॉ. कमल किशोर की देखरेख में सर्वाइकल, कमर दर्द, हाथ-पैर की झुनझुनी और जोड़ों के दर्द के लिए वैज्ञानिक एक्यूप्रेशर व सुजोक उपचार।",
            )}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              to="/booking"
              search={{ reason: "Cervical Spondylosis" }}
              preload="render"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
            >
              <span>{pick("Book OPD Appointment (₹600)", "OPD अपॉइंटमेंट बुक करें (₹600)")}</span>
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
                "Hello Sanidhya Naturopathy Center, I would like to book an Acupressure / Sujok consultation.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-forest/25 bg-white px-6 text-sm font-semibold text-forest transition-colors hover:bg-cream"
            >
              {pick("WhatsApp Enquiry", "व्हाट्सएप पर संपर्क करें")}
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
                "Sanidhya Naturopathy Center in Sector I, Jankipuram, Lucknow provides needle-free meridian acupressure and Sujok hand-foot correspondence therapy led by Dr. Kamal Kishore (₹600 OPD assessment) for cervical stiffness, lower back ache, sciatica, joint soreness, and peripheral tingling or numbness.",
                "सानिध्य नैचुरोपैथी सेंटर, सेक्टर I जानकीपुरम लखनऊ में डॉ. कमल किशोर (₹600 OPD जांच) के मार्गदर्शन में बिना सुई के मर्म एक्यूप्रेशर व सुजोक हाथ-पैर रिफ्लेक्स चिकित्सा सर्वाइकल, कमर दर्द, साइटिका व हाथ-पैर की झुनझुनी के लिए दी जाती है।",
              )}
            </p>
            {!isHindi && (
              <p
                lang="hi"
                className="mt-2.5 border-t border-beige pt-2.5 text-xs leading-relaxed text-muted-foreground"
              >
                <strong>हिन्दी सारांश:</strong> जानकीपुरम, लखनऊ में सर्वाइकल, कमर दर्द, साइटिका व
                सुन्नपन के लिए बिना सुई एक्यूप्रेशर व सुजोक थैरेपी (₹600 OPD परामर्श) उपलब्ध है।
              </p>
            )}
          </aside>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-deep">
                <Hand className="h-4 w-4" aria-hidden="true" />
                <span>{pick("What It Addresses", "किन समस्याओं में उपयोगी")}</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold text-forest sm:text-4xl">
                {pick("Gentle point stimulation without needles", "बिना सुई के सटीक मर्म उपचार")}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {pick(
                  "Sessions combine classical body acupressure with Sujok hand/foot correspondence techniques, paired with posture corrections when spinal compression is involved.",
                  "प्रत्येक सत्र में शरीर के मर्म बिंदुओं के साथ हाथ-पैर के सुजोक बिंदुओं और आवश्यकतानुसार पोस्चर सुधार को जोड़ा जाता है।",
                )}
              </p>
              <ul className="mt-6 space-y-3 border-t border-beige pt-5">
                {INDICATIONS.map((item) => (
                  <li key={item.en} className="flex items-start gap-2.5 text-sm text-charcoal">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                      aria-hidden="true"
                    />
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
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                    aria-hidden="true"
                  />
                  <p>
                    {pick(
                      "Advisory: Sudden progressive limb weakness, recent fracture trauma, or loss of bowel/bladder control requires immediate hospital emergency evaluation prior to conservative clinic care.",
                      "चिकित्सकीय परामर्श: अचानक कमजोरी बढ़ने, ताज़ा फ्रैक्चर या आपातकालीन लक्षणों की स्थिति में पहले अस्पताल की आपातकालीन जांच आवश्यक है।",
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <MedicalEditorialMeta
            publishedDate="2026-12-15"
            lastReviewedDate="2026-12-15"
            contraindicationsEn="Deep manual acupressure is avoided directly over acute fractures, deep-vein thrombosis (DVT), infected skin lesions, or unstable spinal injuries. Sudden progressive limb weakness or loss of bladder/bowel control requires emergency hospital evaluation."
            contraindicationsHi="ताज़ा फ्रैक्चर, डीप वेन थ्रॉम्बोसिस (DVT), त्वचा संक्रमण या अस्थिर रीढ़ चोट पर गहरा दबाव नहीं दिया जाता। अचानक कमजोरी बढ़ने या मूत्र नियंत्रण में कमी पर तुरंत अस्पताल में जांच कराएं।"
            references={[
              {
                label: "NCCIH (National Center for Complementary and Integrative Health)",
                detail:
                  "Clinical safety and supportive role of acupressure and manual point therapies in musculoskeletal pain.",
              },
              {
                label: "CCRYN (Ministry of AYUSH, Government of India)",
                detail:
                  "Integrative outpatient naturopathic reflex and lifestyle support guidelines.",
              },
            ]}
          />
        </div>
      </section>

      <ClinicalCases compact />

      <section className="border-t border-beige bg-cream py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
              {pick("Explore Related Treatments & Clinic Pages", "संबंधित थैरेपी एवं क्लिनिक पेज")}
            </p>
            <div className="flex flex-wrap gap-2.5 text-xs font-semibold text-forest">
              <Link
                to="/services"
                className="rounded-full border border-forest/25 bg-white px-4 py-2 hover:bg-ivory"
              >
                {pick("All 23 Services", "सभी 23 सेवाएं")}
              </Link>
              <Link
                to="/treatments/naturopathy"
                className="rounded-full border border-forest/25 bg-white px-4 py-2 hover:bg-ivory"
              >
                {pick("Naturopathy OPD", "प्राकृतिक चिकित्सा OPD")}
              </Link>
              <Link
                to="/consultation-fees"
                className="rounded-full border border-forest/25 bg-white px-4 py-2 hover:bg-ivory"
              >
                {pick("₹600 Consultation Fees", "₹600 परामर्श शुल्क")}
              </Link>
              <Link
                to="/lucknow"
                className="rounded-full border border-forest/25 bg-white px-4 py-2 hover:bg-ivory"
              >
                {pick("Lucknow Directions", "लखनऊ दिशा-निर्देश")}
              </Link>
              <Link
                to="/treatments/spine-back-pain"
                className="rounded-full border border-forest/25 bg-white px-4 py-2 hover:bg-ivory"
              >
                {pick("Spine & Sciatica", "रीढ़ व साइटिका")}
              </Link>
              <Link
                to="/treatments/hydrotherapy-mud-therapy"
                className="rounded-full border border-forest/25 bg-white px-4 py-2 hover:bg-ivory"
              >
                {pick("Hydrotherapy & Mud", "जल व मिट्टी चिकित्सा")}
              </Link>
              <Link
                to="/treatments/yoga-reiki-lucknow"
                className="rounded-full border border-forest/25 bg-white px-4 py-2 hover:bg-ivory"
              >
                {pick("Yoga & Reiki", "योग व रेकी")}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
