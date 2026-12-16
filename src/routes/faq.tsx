import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, HelpCircle, MapPin, Phone } from "lucide-react";
import { clinic, fullAddress, whatsappLink } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMeta,
  buildWebPageSchema,
  getRequestOrigin,
} from "@/lib/seo";
import { MedicalEditorialMeta } from "@/components/site/MedicalEditorialMeta";
import { Reveal, SectionHeading } from "@/components/site/primitives";

const PAGE_TITLE = "Naturopathy FAQ — Jankipuram, Lucknow | Sanidhya Naturopathy Center";
const PAGE_DESCRIPTION =
  "Answers on choosing a naturopathy clinic in Lucknow, reaching Sanidhya Naturopathy Center in Sector I Jankipuram, ₹600 OPD fees, ClinicX digital token booking, 23 modalities, acupressure/Sujok, hydrotherapy, and Usui Reiki courses.";

interface FaqEntry {
  id: string;
  categoryEn: string;
  categoryHi: string;
  questionEn: string;
  questionHi: string;
  answerSchema: string;
  answerEn: string;
  answerHi: string;
  links?: Array<{ to: string; labelEn: string; labelHi: string }>;
}

const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: "choose-practitioner-lucknow",
    categoryEn: "Choosing Care",
    categoryHi: "चिकित्सक चयन",
    questionEn: "How do I choose a qualified naturopathy practitioner in Lucknow?",
    questionHi: "लखनऊ में योग्य प्राकृतिक चिकित्सक (Naturopath) का चुनाव कैसे करें?",
    answerSchema:
      "When evaluating a naturopathy practitioner in Lucknow, check four objective criteria: (1) formal clinical training and transparent practitioner profile, (2) a structured 45–60 minute consultation that reviews blood reports, imaging, sleep, and digestion before advising therapies, (3) clear disclosure of whether the center is an OPD day-care clinic or a residential facility along with upfront fees, and (4) realistic, evidence-respecting guidance that never asks you to abruptly stop prescribed diabetes, blood pressure, or cardiac medication without consulting your prescribing physician.",
    answerEn:
      "When evaluating a naturopathy practitioner in Lucknow, look at four objective criteria: (1) formal qualification and a clearly published practitioner profile, (2) an unrushed 45–60 minute evaluation that reviews existing blood work, X-rays, or MRIs alongside diet and sleep habits before recommending any therapy, (3) transparent fee structure and clear disclosure of whether the clinic is OPD day-care or residential, and (4) safe co-management that never tells patients to discontinue prescribed diabetes, blood pressure, or cardiac medicines without their primary physician.",
    answerHi:
      "लखनऊ में प्राकृतिक चिकित्सक चुनते समय चार व्यावहारिक बातें देखें: (1) चिकित्सक की योग्यता व स्पष्ट प्रोफाइल, (2) थैरेपी शुरू करने से पहले 45–60 मिनट तक रिपोर्ट, नींद व पाचन की समीक्षा, (3) स्पष्ट परामर्श शुल्क व OPD बनाम आवासीय प्रारूप की जानकारी, और (4) सुरक्षित मार्गदर्शन जो आपके डॉक्टर की सलाह के बिना नियमित दवाएं बंद करने को न कहे।",
    links: [
      {
        to: "/doctor",
        labelEn: "View Dr. Kamal Kishore's Profile",
        labelHi: "डॉ. कमल किशोर की प्रोफाइल देखें",
      },
      {
        to: "/medical-disclaimer",
        labelEn: "Read Clinical Scope & Safety",
        labelHi: "सुरक्षा दिशानिर्देश पढ़ें",
      },
    ],
  },
  {
    id: "location-directions-jankipuram",
    categoryEn: "Location & Access",
    categoryHi: "स्थान व रास्ता",
    questionEn:
      "Which naturopathy centre is in Jankipuram, and how do I reach from Aliganj, Vikas Nagar, Sitapur Road, or IET Lucknow?",
    questionHi:
      "जानकीपुरम में कौन सा प्राकृतिक चिकित्सा केंद्र है और अलीगंज, विकास नगर, सीतापुर रोड या IET लखनऊ से यहाँ कैसे पहुँचें?",
    answerSchema:
      "Sanidhya Naturopathy Center is located at H-D/98, Sector I Main Road, Sector I, Janki Vihar Colony, Jankipuram, Lucknow, Uttar Pradesh 226021, with wheelchair-accessible ground-floor entry and visitor parking. It is approximately 5–10 minutes from IET Lucknow, Engineering College Chauraha, Sitapur Road, and Jankipuram Extension, and about 10–15 minutes from Aliganj, Vikas Nagar, Kursi Road, and Tedhi Pulia.",
    answerEn:
      "Sanidhya Naturopathy Center is situated at H-D/98, Sector I Main Road, Sector I, Janki Vihar Colony, Jankipuram, Lucknow 226021 on the ground floor with wheelchair-accessible entry and parking. Visitors typically reach us in 5–10 minutes from IET Lucknow, Engineering College Chauraha, Sitapur Road, and Jankipuram Extension, and within 10–15 minutes from Aliganj, Vikas Nagar, Kursi Road, and Tedhi Pulia.",
    answerHi:
      "सानिध्य नैचुरोपैथी सेंटर H-D/98, सेक्टर I मेन रोड, जानकी विहार कॉलोनी, जानकीपुरम, लखनऊ 226021 में भूतल पर स्थित है (व्हीलचेयर सुलभ प्रवेश व पार्किंग सहित)। IET लखनऊ, इंजीनियरिंग कॉलेज चौराहा, सीतापुर रोड व जानकीपुरम एक्सटेंशन से 5–10 मिनट और अलीगंज, विकास नगर, कुर्सी रोड व टेढ़ी पुलिया से 10–15 मिनट में आसानी से पहुँचा जा सकता है।",
    links: [
      { to: "/contact", labelEn: "Directions & Google Map", labelHi: "नक्शा व रास्ता देखें" },
      { to: "/lucknow", labelEn: "Lucknow Neighborhood Guide", labelHi: "लखनऊ क्षेत्र गाइड" },
    ],
  },
  {
    id: "services-opd-vs-residential",
    categoryEn: "Services & Clinic Format",
    categoryHi: "सेवाएं व क्लिनिक प्रारूप",
    questionEn:
      "What services are available at Sanidhya Naturopathy Center, and is it an OPD clinic or residential stay?",
    questionHi:
      "सानिध्य नैचुरोपैथी सेंटर में कौन-कौन सी सेवाएं उपलब्ध हैं और क्या यहाँ भर्ती (IPD) सुविधा है?",
    answerSchema:
      "Sanidhya Naturopathy Center is an OPD Day-Care Clinic Only — it does not provide inpatient beds or overnight residential stay. The clinic offers 23 verified non-surgical services including 45–60 minute naturopathy consultations, Satvik diet and lifestyle counselling, hydrotherapy (hip baths, spinal baths, compresses), solar-prepared mud therapy, individual wooden herbal steam bath, meridian acupressure, Sujok therapy, therapeutic yoga, Yoga Nidra, Pranayama meditation, Usui Reiki healing and Level I & II training, Past Life Regression, S.R.T., and stress/sleep management.",
    answerEn:
      "Sanidhya Naturopathy Center operates strictly as an OPD Day-Care Clinic Only (there are no inpatient beds or overnight residential admissions). We offer 23 verified outpatient services: constitutional naturopathy consultations, Satvik diet & lifestyle guidance, hydrotherapy, solar-prepared mud packs, individual wooden herbal steam bath, acupressure, Sujok, regular yoga classes, Yoga Nidra, meditation & breathwork, Usui Reiki healing and Level I & II certification, Past Life Regression, S.R.T., and stress/mental wellbeing guidance.",
    answerHi:
      "सानिध्य नैचुरोपैथी सेंटर केवल एक OPD डे-केयर क्लिनिक है — यहाँ भर्ती या रात्रि आवासीय (IPD) बिस्तर उपलब्ध नहीं हैं। क्लिनिक में 23 प्रमाणित सेवाएं उपलब्ध हैं: प्राकृतिक परामर्श, सात्विक आहार मार्गदर्शन, हाइड्रोथैरेपी, मिट्टी लेप, हर्बल स्टीम बाथ, एक्यूप्रेशर, सुजोक, नियमित योग, योग निद्रा, प्राणायाम, उसुई रेकी हीलिंग व लेवल I-II प्रशिक्षण, पास्ट लाइफ रिग्रेशन, S.R.T. और तनाव प्रबंधन।",
    links: [
      { to: "/services", labelEn: "Browse All 23 Services", labelHi: "सभी 23 सेवाएं देखें" },
      {
        to: "/facilities",
        labelEn: "Inspect Clinic Facilities",
        labelHi: "क्लिनिक सुविधाएं देखें",
      },
    ],
  },
  {
    id: "fees-digital-token",
    categoryEn: "Fees & Booking",
    categoryHi: "शुल्क व बुकिंग",
    questionEn:
      "What is the consultation fee, do I need to pay online in advance, and how does ClinicX token booking work?",
    questionHi:
      "परामर्श शुल्क कितना है, क्या ऑनलाइन एडवांस देना होगा, और ClinicX डिजिटल टोकन कैसे बुक होता है?",
    answerSchema:
      "The verified OPD consultation fee is ₹600 for a 45–60 minute session with Dr. Kamal Kishore, paid directly at the clinic after your consultation with zero online advance payment required. WhatsApp video consultations are also ₹600. You can book an instant digital OPD token online via ClinicX on /booking by selecting your date, morning or evening shift slot, health concern, and DPDP Act 2023 consent.",
    answerEn:
      "The verified OPD consultation fee is ₹600 for a 45–60 minute session with Dr. Kamal Kishore. Zero online advance payment is required — the fee is paid at the clinic after your consultation (WhatsApp video consultations are also ₹600). Using our ClinicX-powered /booking page, you pick a date and slot (Monday–Saturday 10:00 AM–9:30 PM; Sunday 10:00 AM–2:00 PM) and receive an instant digital OPD token.",
    answerHi:
      "डॉ. कमल किशोर के साथ 45–60 मिनट के परामर्श का शुल्क ₹600 है, जिसे सीधे क्लिनिक पर जमा करना होता है (कोई ऑनलाइन एडवांस भुगतान नहीं; व्हाट्सऐप वीडियो परामर्श भी ₹600)। आप /booking पेज से तारीख व समय चुनकर तुरंत ClinicX डिजिटल OPD टोकन प्राप्त कर सकते हैं।",
    links: [
      {
        to: "/consultation-fees",
        labelEn: "Full Fee & Comparison Table",
        labelHi: "शुल्क व तुलना तालिका देखें",
      },
      { to: "/booking", labelEn: "Book Instant OPD Token", labelHi: "तुरंत OPD टोकन बुक करें" },
    ],
  },
  {
    id: "acupressure-sujok-jankipuram",
    categoryEn: "Pain & Nerve Support",
    categoryHi: "एक्यूप्रेशर व सुजोक",
    questionEn: "Where can I get Acupressure and Sujok therapy in Jankipuram, Lucknow?",
    questionHi: "जानकीपुरम, लखनऊ में एक्यूप्रेशर और सुजोक थैरेपी कहाँ उपलब्ध है?",
    answerSchema:
      "Sanidhya Naturopathy Center in Sector I, Jankipuram provides targeted meridian acupressure and Sujok hand-foot correspondence therapy using gentle probes, micro-magnets, and seed stimulation. Patients commonly enquire for cervical spondylosis, lumbar back pain, slip disc, sciatica, and localized joint stiffness after an OPD evaluation.",
    answerEn:
      "Both meridian acupressure and Sujok therapy are available at Sanidhya Naturopathy Center in Sector I, Jankipuram. Sessions use targeted manual pressure, smooth probes, micro-magnets, and natural seeds along hand and foot correspondence points — commonly paired with corrective posture guidance for cervical stiffness, back pain, slip disc, or sciatica following an OPD evaluation.",
    answerHi:
      "सेक्टर I, जानकीपुरम स्थित सानिध्य नैचुरोपैथी सेंटर में मेरिडियन एक्यूप्रेशर और सुजोक थैरेपी (हाथ-पैर के बिंदुओं पर प्रोब, माइक्रो-मैग्नेट व बीज प्रयोग) उपलब्ध है। सर्वाइकल, कमर दर्द, स्लिप डिस्क और साइटिका जैसी समस्याओं में OPD आकलन के बाद इनका उपयोग किया जाता है।",
    links: [
      {
        to: "/treatments/acupressure-sujok-lucknow",
        labelEn: "Acupressure & Sujok Guide",
        labelHi: "एक्यूप्रेशर व सुजोक गाइड",
      },
      {
        to: "/treatments/spine-back-pain",
        labelEn: "Spine & Back Pain Support",
        labelHi: "रीढ़ व कमर दर्द देखभाल",
      },
    ],
  },
  {
    id: "hydrotherapy-mud-steam-process",
    categoryEn: "Natural Therapies",
    categoryHi: "प्राकृतिक थैरेपी प्रक्रिया",
    questionEn: "How do hydrotherapy, solar-prepared mud packs, and the herbal steam bath work?",
    questionHi:
      "हाइड्रोथैरेपी, सूर्य-तप्त मिट्टी लेप और हर्बल स्टीम बाथ की प्रक्रिया कैसे होती है?",
    answerSchema:
      "In the ground-floor Hydrotherapy Suite, water applications such as hip baths, spinal baths, and alternating cold-warm compresses are calibrated to support digestion and local circulation. At the Solar-Prepared Mud Therapy Station, clean sun-exposed clay packs are applied locally to cool metabolic heat or ease abdominal and joint discomfort. The Individual Wooden Herbal Steam Bath Chamber surrounds the body with warm herbal vapor while keeping your head comfortably outside at ambient room temperature.",
    answerEn:
      "After your OPD review, hydrotherapy uses hip baths, spinal baths, or cold-warm compresses to stimulate circulation and gut motility. Solar-prepared clay packs from our mud therapy station are applied locally on the abdomen, forehead, or joints to cool excess heat. For steam sessions, our upright wooden herbal steam bath chamber keeps your head outside at room temperature so you breathe cool air comfortably throughout.",
    answerHi:
      "हाइड्रोथैरेपी कक्ष में हिप बाथ, स्पाइनल बाथ और ठंडे-गर्म सेंक द्वारा पाचन व रक्त संचार को सहारा दिया जाता है। मिट्टी केंद्र में धूप से शुद्ध मिट्टी के लेप से पेट व जोड़ों की गर्मी शांत की जाती है। लकड़ी के हर्बल स्टीम चैंबर में शरीर को भाप मिलती है जबकि सिर बाहर सामान्य तापमान में रहता है।",
    links: [
      {
        to: "/treatments/hydrotherapy-mud-therapy",
        labelEn: "Hydrotherapy & Mud Therapy Page",
        labelHi: "हाइड्रोथैरेपी व मिट्टी चिकित्सा पेज",
      },
      { to: "/facilities", labelEn: "See Clinic Therapy Suites", labelHi: "थैरेपी कक्ष देखें" },
    ],
  },
  {
    id: "reiki-level-1-2-courses",
    categoryEn: "Training & Healing",
    categoryHi: "रेकी प्रशिक्षण",
    questionEn:
      "Where can I learn Usui Reiki near me in Lucknow, and do you offer Level I & II certification?",
    questionHi:
      "लखनऊ में मेरे पास उसुई रेकी कहाँ सीख सकते हैं और क्या लेवल I व II सर्टिफिकेट कोर्स उपलब्ध हैं?",
    answerSchema:
      "Yes. Sanidhya Naturopathy Center conducts structured Usui Reiki Level I (self-healing principles, traditional attunement, hand positions) and Level II (sacred symbols, distance healing, and practitioner protocols) certificate training in Lucknow alongside regular healing sessions. Upcoming batch dates and fee details are shared transparently after registration or direct enquiry at the clinic.",
    answerEn:
      "Yes. Alongside one-on-one Reiki healing sessions, the clinic conducts certified Usui Reiki Level I (traditional attunement, chakras, self-healing hand placements) and Level II (classical symbols, distance healing, practitioner guidelines) courses. Batch schedules and course details are advised transparently by Dr. Kamal Kishore upon enquiry.",
    answerHi:
      "हाँ। क्लिनिक में व्यक्तिगत रेकी हीलिंग के साथ उसुई रेकी लेवल I (अट्यूनमेंट, चक्र परिचय व स्व-उपचार) और लेवल II (पारंपरिक प्रतीक, डिस्टेंस हीलिंग व प्रैक्टिशनर नियम) के प्रमाणित कोर्स कराए जाते हैं। बैच की तिथियां व विवरण पूछताछ पर स्पष्ट बताए जाते हैं।",
    links: [
      {
        to: "/treatments/reiki-healing-lucknow",
        labelEn: "Usui Reiki Healing & Level I–II",
        labelHi: "उसुई रेकी हीलिंग व कोर्स",
      },
      {
        to: "/health-guides/usui-reiki-healing-guide-lucknow",
        labelEn: "Read Usui Reiki Guide",
        labelHi: "रेकी मार्गदर्शिका पढ़ें",
      },
      { to: "/booking", labelEn: "Enquire via OPD / Desk", labelHi: "परामर्श या डेस्क से पूछें" },
    ],
  },
];

const FAQ_SCHEMA_ITEMS = FAQ_ENTRIES.map((item) => ({
  question: item.questionEn,
  answer: item.answerSchema,
}));

export const Route = createFileRoute("/faq")({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    return buildPageMeta({
      origin,
      pathname: "/faq",
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      keywords:
        "naturopathy FAQ Lucknow, Sanidhya Naturopathy Center Jankipuram FAQ, naturopathy consultation fee Lucknow, acupressure Sujok Jankipuram, Reiki courses Lucknow",
      datePublished: "2026-12-15",
      dateModified: "2026-12-15",
      schemas: [
        buildBreadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ]),
        buildWebPageSchema({
          origin,
          pathname: "/faq",
          type: "FAQPage",
          name: PAGE_TITLE,
          description: PAGE_DESCRIPTION,
          datePublished: "2026-12-15",
          lastReviewed: "2026-12-15",
          includeReviewer: true,
        }),
        buildFaqSchema(FAQ_SCHEMA_ITEMS),
      ],
    });
  },
  component: FaqPage,
});

function FaqPage() {
  const { pick } = useLanguage();

  return (
    <div className="pt-20 sm:pt-24">
      {/* Page Hero */}
      <section className="border-b border-beige bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-muted-foreground">
            <Link to="/" className="hover:text-forest">
              {pick("Home", "होम")}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-forest">{pick("FAQ", "सामान्य प्रश्न")}</span>
          </nav>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
                {pick(
                  "Patient & Visitor Answers · Sector I, Jankipuram",
                  "रोगी एवं आगंतुक प्रश्नोत्तरी · सेक्टर I, जानकीपुरम",
                )}
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-forest sm:text-5xl lg:text-6xl">
                {pick("Frequently asked", "प्राकृतिक चिकित्सा से जुड़े")}{" "}
                <span className="italic text-gold-deep">{pick("questions", "प्रमुख प्रश्न")}</span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {pick(
                  "Clear answers on practitioner selection, Jankipuram directions, ₹600 OPD fees, ClinicX digital tokens, therapy processes, and Usui Reiki courses.",
                  "चिकित्सक चयन, जानकीपुरम का पता, ₹600 OPD शुल्क, ClinicX डिजिटल टोकन, थैरेपी प्रक्रिया व रेकी कोर्स की स्पष्ट जानकारी।",
                )}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/booking"
              preload="render"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
            >
              <span>{pick("Book ₹600 OPD Appointment", "₹600 OPD अपॉइंटमेंट बुक करें")}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/consultation-fees"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-forest/25 bg-white px-6 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
            >
              {pick("Consultation Fees", "परामर्श शुल्क")}
            </Link>
            <a
              href={clinic.phoneHref}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-forest/25 bg-white px-6 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
            >
              <Phone className="h-4 w-4 text-gold-deep" aria-hidden="true" />
              <span>{clinic.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Openly Rendered Q&A List (100% visible in SSR HTML) */}
      <section className="bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHeading
            align="left"
            eyebrow={pick("Full Clinic FAQ", "विस्तृत प्रश्न एवं उत्तर")}
            title={
              <>
                {pick("Everything to know before", "क्लिनिक आने से पहले")}{" "}
                <span className="italic text-gold-deep">
                  {pick("your OPD visit", "सभी आवश्यक उत्तर")}
                </span>
              </>
            }
          />

          <div className="mt-10 space-y-6">
            {FAQ_ENTRIES.map((entry, idx) => (
              <article
                key={entry.id}
                id={entry.id}
                className="rounded-2xl border border-beige bg-white p-6 sm:p-8"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
                    <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{pick(entry.categoryEn, entry.categoryHi)}</span>
                  </span>
                  <span className="font-display text-lg font-semibold text-gold-deep/60">
                    0{idx + 1}
                  </span>
                </div>

                <h2 className="mt-2.5 font-display text-2xl font-semibold leading-snug text-forest sm:text-[1.65rem]">
                  {pick(entry.questionEn, entry.questionHi)}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                  {pick(entry.answerEn, entry.answerHi)}
                </p>

                {entry.links && entry.links.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-3 border-t border-beige pt-4">
                    {entry.links.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest underline decoration-beige underline-offset-4 hover:text-gold-deep sm:text-sm"
                      >
                        <span>{pick(item.labelEn, item.labelHi)}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>

          {/* Dedicated SSR-Visible Hindi Q&A Summary Block */}
          <Reveal delay={0.08}>
            <section
              id="hindi-faq-summary"
              lang="hi"
              className="mt-14 rounded-2xl border border-beige bg-cream p-6 sm:p-9"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
                हिंदी प्रश्नोत्तरी · लखनऊ व जानकीपुरम
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-forest sm:text-3xl">
                लखनऊ व जानकीपुरम में प्राकृतिक चिकित्सा से जुड़े प्रमुख प्रश्न
              </h2>

              <div className="mt-6 space-y-5 divide-y divide-beige text-sm leading-relaxed text-charcoal sm:text-base">
                <div className="pt-1">
                  <h3 className="font-display text-lg font-semibold text-forest">
                    1. सानिध्य नैचुरोपैथी सेंटर कहाँ है और समय क्या है?
                  </h3>
                  <p className="mt-1.5 text-muted-foreground">
                    क्लिनिक {fullAddress} में भूतल पर स्थित है (व्हीलचेयर सुलभ प्रवेश व पार्किंग
                    सहित)। सोमवार से शनिवार सुबह 10:00 से रात 9:30 बजे तक और रविवार सुबह 10:00 से
                    दोपहर 2:00 बजे तक खुला रहता है।
                  </p>
                </div>

                <div className="pt-4">
                  <h3 className="font-display text-lg font-semibold text-forest">
                    2. OPD परामर्श शुल्क और बुकिंग प्रक्रिया क्या है?
                  </h3>
                  <p className="mt-1.5 text-muted-foreground">
                    डॉ. कमल किशोर के साथ 45–60 मिनट के इन-क्लिनिक या व्हाट्सऐप वीडियो परामर्श का
                    शुल्क ₹600 है। कोई ऑनलाइन एडवांस नहीं लिया जाता — बुकिंग पेज (/booking) से तुरंत
                    डिजिटल OPD टोकन प्राप्त करें।
                  </p>
                </div>

                <div className="pt-4">
                  <h3 className="font-display text-lg font-semibold text-forest">
                    3. क्या यहाँ भर्ती (IPD) या आवासीय सुविधा है?
                  </h3>
                  <p className="mt-1.5 text-muted-foreground">
                    नहीं। सानिध्य नैचुरोपैथी सेंटर केवल एक OPD डे-केयर क्लिनिक है जहाँ दिन के समय
                    थैरेपी सत्र (जल चिकित्सा, मिट्टी लेप, हर्बल स्टीम बाथ, एक्यूप्रेशर, सुजोक, योग व
                    रेकी) होते हैं।
                  </p>
                </div>
              </div>
            </section>
          </Reveal>

          {/* Direct Help Strip */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-beige bg-white p-6">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-forest">{clinic.name}</p>
                <p className="text-xs text-muted-foreground sm:text-sm">{fullAddress}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={clinic.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-forest/25 bg-ivory px-5 text-sm font-semibold text-forest transition-colors hover:bg-cream"
              >
                <Phone className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                <span>{clinic.phoneDisplay}</span>
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
              >
                {pick("Ask on WhatsApp", "व्हाट्सऐप पर पूछें")}
              </a>
            </div>
          </div>

          <MedicalEditorialMeta
            publishedDate="2026-12-15"
            lastReviewedDate="2026-12-15"
            contraindicationsEn="Information on this FAQ page supports appointment planning and does not substitute for individual medical evaluation or emergency hospital treatment."
            contraindicationsHi="इस पृष्ठ पर दी गई जानकारी केवल सामान्य मार्गदर्शन व अपॉइंटमेंट योजना के लिए है; यह व्यक्तिगत चिकित्सकीय जांच या आपातकालीन उपचार का विकल्प नहीं है।"
            references={[
              {
                label: "Clinic Policy & Tariff",
                detail:
                  "Verified clinic timings, ₹600 OPD fee, and 23 modalities at Sanidhya Naturopathy Center.",
              },
              {
                label: "Clinical Review",
                detail: "Reviewed by Dr. Kamal Kishore, Lead Practitioner.",
              },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
