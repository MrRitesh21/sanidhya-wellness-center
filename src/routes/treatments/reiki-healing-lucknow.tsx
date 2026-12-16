import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { MedicalEditorialMeta } from "@/components/site/MedicalEditorialMeta";
import { Reveal } from "@/components/site/primitives";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { clinic, fullAddress, whatsappLink } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMeta,
  buildWebPageSchema,
  clinicAddressSchema,
  clinicRef,
  getRequestOrigin,
  physicianRef,
} from "@/lib/seo";

const PAGE_TITLE = "Learn Reiki & Healing in Jankipuram, Lucknow | Sanidhya";
const PAGE_DESCRIPTION =
  "4.7★ Rated · Learn Usui Reiki (Level I & II) or book private Reiki healing with Dr. Kamal Kishore in Jankipuram, Lucknow. In-person attunements, manuals & certificate. Call +91 94150 26684.";

const REIKI_TRACKS = [
  {
    icon: Sparkles,
    badgeEn: "Private Session · 45–60 Min",
    badgeHi: "निजी सत्र · 45–60 मिनट",
    titleEn: "One-on-One Usui Reiki Healing",
    titleHi: "व्यक्तिगत उसुई रेकी हीलिंग सत्र",
    summaryEn:
      "Fully clothed, non-invasive energy relaxation sessions conducted in a quiet private room to calm nervous strain, ease emotional fatigue, and support restorative rest.",
    summaryHi:
      "शांत निजी कक्ष में पूरे कपड़ों के साथ सौम्य व गैर-इनवेसिव रेकी सत्र—मानसिक तनाव, थकान और गहरी नींद में सहायक।",
    bulletsEn: [
      "Gentle non-contact or light-touch hand placements",
      "Quiet ground-floor suite in Sector I, Jankipuram",
      "Often paired with Yoga Nidra or Pranayama guidance",
    ],
    bulletsHi: [
      "बिना स्पर्श या हल्के स्पर्श की सौम्य पद्धति",
      "सेक्टर I जानकीपुरम में शांत भूतल चिकित्सा कक्ष",
      "आवश्यकतानुसार योग निद्रा व प्राणायाम के साथ समन्वय",
    ],
  },
  {
    icon: Award,
    badgeEn: "1st Degree · Certificate",
    badgeHi: "प्रथम स्तर · सर्टिफिकेट",
    titleEn: "Usui Reiki Level I Training Workshop",
    titleHi: "उसुई रेकी लेवल I प्रशिक्षण कार्यशाला",
    summaryEn:
      "Foundational First Degree workshop covering traditional Usui Reiki lineage principles, in-person attunement, 12 hand positions, and daily self-care practice.",
    summaryHi:
      "पारंपरिक उसुई रेकी के सिद्धांत, प्रत्यक्ष अट्यूनमेंट, 12 हस्त-मुद्राएं व दैनिक स्व-उपचार अभ्यास पर आधारित आधारभूत प्रशिक्षण।",
    bulletsEn: [
      "Direct in-person attunement sessions in Jankipuram",
      "Printed study manual & supervised hand-placement drills",
      "Level I Certificate of Completion awarded",
    ],
    bulletsHi: [
      "जानकीपुरम क्लिनिक में प्रत्यक्ष अट्यूनमेंट सत्र",
      "मुद्रित अध्ययन पुस्तिका व व्यावहारिक अभ्यास",
      "प्रशिक्षण पूर्ण होने पर लेवल I प्रमाणपत्र",
    ],
  },
  {
    icon: HeartHandshake,
    badgeEn: "2nd Degree · Certificate",
    badgeHi: "द्वितीय स्तर · सर्टिफिकेट",
    titleEn: "Usui Reiki Level II Practitioner Course",
    titleHi: "उसुई रेकी लेवल II प्रैक्टिशनर कोर्स",
    summaryEn:
      "Second Degree certification introducing classical Reiki symbols, structured distance-healing methods, session boundaries, and practitioner ethics.",
    summaryHi:
      "पारंपरिक रेकी प्रतीक, डिस्टेंस हीलिंग विधियाँ, सत्र अनुशासन और प्रैक्टिशनर आचार-संहिता सिखाने वाला द्वितीय स्तर का कोर्स।",
    bulletsEn: [
      "Classical Usui Level II symbols & distance protocols",
      "Guided partner practice and case-history ethics",
      "Weekend & flexible Lucknow batch timings",
    ],
    bulletsHi: [
      "शास्त्रीय लेवल II प्रतीक व डिस्टेंस हीलिंग प्रोटोकॉल",
      "मार्गदर्शित सह-अभ्यास और नैतिक सीमाएं",
      "लखनऊ निवासियों के लिए सप्ताहांत व सुविधाजनक बैच",
    ],
  },
];

const REIKI_COMPARISON = [
  {
    optionEn: "Initial Naturopathy & Reiki Consultation",
    optionHi: "प्रारंभिक परामर्श (OPD)",
    formatEn: "In-Clinic or WhatsApp Video (45–60 min)",
    formatHi: "क्लिनिक या व्हाट्सएप वीडियो (45–60 मिनट)",
    bestForEn: "Stress, sleep disturbance, burnout, or choosing between Reiki sessions & training",
    bestForHi: "तनाव, अनिद्रा, थकान या हीलिंग व कोर्स का चयन करने के लिए",
    feeNoteEn: "₹600 OPD fee (paid at clinic; zero online advance)",
    feeNoteHi: "₹600 OPD शुल्क (क्लिनिक पर देय; कोई एडवांस नहीं)",
  },
  {
    optionEn: "Usui Reiki Healing Session",
    optionHi: "उसुई रेकी हीलिंग सत्र",
    formatEn: "In-Clinic Private Suite (45–60 min, fully clothed)",
    formatHi: "निजी कक्ष में क्लिनिक सत्र (45–60 मिनट)",
    bestForEn: "Deep mental settling, relaxation alongside naturopathic or yoga care",
    bestForHi: "मानसिक शांति, भावनात्मक संतुलन व गहन विश्राम",
    feeNoteEn: "Session count & schedule advised after initial evaluation",
    feeNoteHi: "सत्र संख्या व समय प्रारंभिक परामर्श के बाद तय",
  },
  {
    optionEn: "Usui Reiki Level I Workshop",
    optionHi: "उसुई रेकी लेवल I कोर्स",
    formatEn: "In-Person Intensive (Jankipuram Practice Hall)",
    formatHi: "प्रत्यक्ष प्रशिक्षण (जानकीपुरम अभ्यास कक्ष)",
    bestForEn: "Beginners learning self-healing, chakra awareness & family relaxation support",
    bestForHi: "स्वयं व परिवार के लिए आधारभूत रेकी सीखने हेतु",
    feeNoteEn: "Includes manual, attunement & Level I Certificate; batch dates on enquiry",
    feeNoteHi: "पुस्तिका, अट्यूनमेंट व सर्टिफिकेट सहित; बैच पूछकर जानें",
  },
  {
    optionEn: "Usui Reiki Level II Certification",
    optionHi: "उसुई रेकी लेवल II सर्टिफिकेट",
    formatEn: "In-Person Workshop (Prerequisite: Level I)",
    formatHi: "प्रत्यक्ष कार्यशाला (लेवल I के उपरांत)",
    bestForEn: "Level I practitioners advancing to sacred symbols & distance-healing protocols",
    bestForHi: "प्रतीक अभ्यास व डिस्टेंस हीलिंग सीखने के इच्छुक साधकों हेतु",
    feeNoteEn: "Includes Level II manual, drills & Certificate; schedule on enquiry",
    feeNoteHi: "लेवल II पुस्तिका, अभ्यास व प्रमाणपत्र सहित",
  },
];

const REIKI_FAQS = [
  {
    qEn: "Where can I learn Usui Reiki near me in Jankipuram, Lucknow?",
    qHi: "लखनऊ में मेरे पास (जानकीपुरम) उसुई रेकी कहाँ सीख सकते हैं?",
    aSchema:
      "You can learn Usui Reiki Level I (First Degree) and Level II (Second Degree) in person at Sanidhya Naturopathy Center, H-D/98, Sector I Main Road, Jankipuram, Lucknow 226021 (5–15 minutes from Aliganj, Vikas Nagar, Sitapur Road, Kursi Road, and IET Lucknow). Workshops include traditional attunements, printed manuals, supervised practice drills, and completion certificates.",
    aEn: "You can learn Usui Reiki Level I and Level II in person at Sanidhya Naturopathy Center, H-D/98, Sector I Main Road, Jankipuram, Lucknow 226021 — 5 to 15 minutes from Aliganj, Vikas Nagar, Sitapur Road, Kursi Road, and IET Lucknow. Weekend and flexible batches include traditional attunements, printed study manuals, guided drills, and completion certificates.",
    aHi: "आप जानकीपुरम (H-D/98, सेक्टर I मेन रोड, लखनऊ 226021) स्थित सानिध्य नैचुरोपैथी सेंटर में प्रत्यक्ष रूप से उसुई रेकी लेवल I और लेवल II सीख सकते हैं। यह अलीगंज, विकास नगर, सीतापुर रोड व IET लखनऊ से 5–15 मिनट की दूरी पर है और इसमें अट्यूनमेंट, अध्ययन पुस्तिका व प्रमाणपत्र शामिल हैं।",
  },
  {
    qEn: "Where can I book Usui Reiki healing or find a trained Reiki teacher near Jankipuram, Lucknow?",
    qHi: "जानकीपुरम, लखनऊ के पास विश्वसनीय उसुई रेकी हीलिंग और प्रशिक्षण कहाँ उपलब्ध है?",
    aSchema:
      "Sanidhya Naturopathy Center at H-D/98, Sector I Main Road, Janki Vihar Colony, Jankipuram, Lucknow 226021 offers private Usui Reiki healing sessions and structured Level I & Level II attunement workshops led by Dr. Kamal Kishore. The clinic is 5–15 minutes from Jankipuram Extension, Aliganj, Vikas Nagar, Sitapur Road, Kursi Road, and IET Lucknow.",
    aEn: "Sanidhya Naturopathy Center at H-D/98, Sector I Main Road, Sector I, Janki Vihar Colony, Jankipuram, Lucknow 226021 provides private Usui Reiki healing sessions and certified Level I & Level II attunement courses led by Dr. Kamal Kishore. Visitors reach us in 5–15 minutes from Jankipuram Extension, IET Lucknow, Sitapur Road, Kursi Road, Aliganj, and Vikas Nagar.",
    aHi: "सानिध्य नैचुरोपैथी सेंटर (H-D/98, सेक्टर I मेन रोड, जानकीपुरम, लखनऊ 226021) में डॉ. कमल किशोर द्वारा निजी उसुई रेकी हीलिंग सत्र और प्रमाणित लेवल I व II अट्यूनमेंट कार्यशालाएं संचालित की जाती हैं। यह जानकीपुरम एक्सटेंशन, अलीगंज, विकास नगर, सीतापुर रोड व IET लखनऊ से 5–15 मिनट की दूरी पर है।",
  },
  {
    qEn: "What happens during a first Reiki healing session at Sanidhya?",
    qHi: "सानिध्य में पहले रेकी हीलिंग सत्र के दौरान क्या होता है?",
    aSchema:
      "You begin with a brief review of your stress triggers, sleep quality, and comfort goals. During the 45–60 minute session, you lie comfortably fully clothed on a therapy table in a quiet room while the practitioner places hands lightly or just above the body across traditional relaxation centers. No forceful manipulation or medication is involved.",
    aEn: "You begin with a brief review of your stress triggers, sleep quality, and relaxation goals. During the 45–60 minute session, you rest comfortably fully clothed in a quiet private room while the practitioner holds gentle non-contact or light-touch positions along traditional centers.",
    aHi: "सत्र की शुरुआत आपके तनाव, नींद और विश्राम की आवश्यकताओं को समझने से होती है। इसके बाद 45–60 मिनट तक आप पूरे कपड़ों के साथ शांत कक्ष में आराम से लेटते हैं और चिकित्सक बिना किसी दबाव के सौम्य हस्त-स्थिति द्वारा सत्र पूरा करते हैं।",
  },
  {
    qEn: "What is covered in Reiki Level I vs Level II courses, and how do I join a batch?",
    qHi: "रेकी लेवल I और लेवल II कोर्स में क्या सिखाया जाता है और बैच कैसे जॉइन करें?",
    aSchema:
      "Level I teaches Usui Reiki history, energy awareness, attunements, and 12 hand positions for personal and family relaxation. Level II builds on Level I with traditional symbols, distance healing methods, and practitioner ethics. Both include printed manuals and completion certificates. Book an initial consultation on /booking or call +91 94150 26684 for upcoming Lucknow batch dates.",
    aEn: "Level I covers Usui Reiki fundamentals, personal attunement, and 12 hand positions for self-practice. Level II introduces classical symbols, distance-healing structure, and practitioner ethics. Both include printed manuals and completion certificates. Reserve an enquiry slot on /booking or call +91 94150 26684 for upcoming batch dates.",
    aHi: "लेवल I में उसुई रेकी के आधारभूत नियम, अट्यूनमेंट और स्व-उपचार की 12 हस्त-स्थितियाँ सिखाई जाती हैं। लेवल II में पारंपरिक प्रतीक, डिस्टेंस हीलिंग और प्रैक्टिशनर नियम शामिल हैं। आगामी बैच की तिथियों के लिए /booking पर स्लॉट चुनें या +91 94150 26684 पर कॉल करें।",
  },
  {
    qEn: "Can Reiki replace medical treatment or prescribed medicines?",
    qHi: "क्या रेकी किसी चिकित्सकीय उपचार या निर्धारित दवाओं का स्थान ले सकती है?",
    aSchema:
      "No. Usui Reiki is a complementary relaxation and mindfulness-oriented practice. It does not diagnose disease, cure medical or psychiatric conditions, or replace emergency care or prescribed medications.",
    aEn: "No. Usui Reiki is strictly a complementary relaxation practice. It does not diagnose medical or psychiatric conditions, does not cure disease, and never replaces emergency care or prescribed medications.",
    aHi: "नहीं। उसुई रेकी केवल एक पूरक विश्राम एवं तनाव-निवारण पद्धति है। यह किसी शारीरिक या मानसिक रोग का निदान या इलाज नहीं करती और न ही चिकित्सक की निर्धारित दवाओं का विकल्प है।",
  },
];

export const Route = createFileRoute("/treatments/reiki-healing-lucknow")({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    return buildPageMeta({
      origin,
      pathname: "/treatments/reiki-healing-lucknow",
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      keywords:
        "reiki master near me Lucknow, reiki healing Lucknow, reiki healer Jankipuram, usui reiki course Lucknow, reiki level 1 level 2 Lucknow, reiki classes near Aliganj Vikas Nagar",
      datePublished: "2026-12-16",
      dateModified: "2026-12-16",
      schemas: [
        buildBreadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Reiki Healing & Training", path: "/treatments/reiki-healing-lucknow" },
        ]),
        buildWebPageSchema({
          origin,
          pathname: "/treatments/reiki-healing-lucknow",
          type: "MedicalWebPage",
          name: PAGE_TITLE,
          description: PAGE_DESCRIPTION,
          datePublished: "2026-12-16",
          lastReviewed: "2026-12-16",
          includeReviewer: true,
        }),
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Usui Reiki Healing Sessions in Jankipuram, Lucknow",
          serviceType: "Complementary Reiki Relaxation & Stress Support",
          description:
            "Private 45–60 minute clothed Usui Reiki sessions with Dr. Kamal Kishore at Sanidhya Naturopathy Center, Jankipuram, Lucknow.",
          provider: clinicRef(origin),
          performer: physicianRef(origin),
          areaServed: "Lucknow, Uttar Pradesh",
        },
        {
          "@context": "https://schema.org",
          "@type": "Course",
          name: "Usui Reiki Level I & Level II Certificate Workshops (Lucknow)",
          description:
            "In-person First and Second Degree Usui Reiki attunements, printed study manuals, guided drills, and completion certification at Sanidhya Naturopathy Center, Jankipuram, Lucknow.",
          provider: clinicRef(origin),
          hasCourseInstance: {
            "@type": "CourseInstance",
            courseMode: "Onsite",
            location: {
              "@type": "Place",
              name: clinic.name,
              address: clinicAddressSchema(),
            },
          },
        },
        buildFaqSchema(
          REIKI_FAQS.map((item) => ({
            question: item.qEn,
            answer: item.aSchema,
          })),
        ),
      ],
    });
  },
  component: ReikiHealingLucknowPage,
});

function ReikiHealingLucknowPage() {
  const { pick, isHindi } = useLanguage();

  return (
    <div className="pt-20 sm:pt-24">
      {/* Header & Quick Answer */}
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
            <span className="text-forest">
              {pick("Usui Reiki Healing & Courses", "उसुई रेकी हीलिंग व प्रशिक्षण")}
            </span>
          </nav>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
                {pick(
                  "Usui Reiki · Sector I, Jankipuram, Lucknow",
                  "उसुई रेकी · सेक्टर I, जानकीपुरम, लखनऊ",
                )}
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-forest sm:text-5xl lg:text-6xl">
                {pick("Usui Reiki Healing &", "लखनऊ में उसुई रेकी हीलिंग एवं")}{" "}
                <span className="italic text-gold-deep">
                  {pick("Level I–II Training in Lucknow", "प्रमाणित प्रशिक्षण")}
                </span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {pick(
                  "Private clothed Reiki sessions and structured Level I & II attunement courses guided by Dr. Kamal Kishore at our ground-floor Jankipuram clinic.",
                  "डॉ. कमल किशोर के मार्गदर्शन में निजी रेकी हीलिंग सत्र तथा पारंपरिक अट्यूनमेंट सहित लेवल I व II प्रमाणित कार्यशालाएं।",
                )}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/booking"
              search={{ reason: "Reiki Healing & Training Courses" }}
              preload="render"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
            >
              <span>
                {pick("Book Reiki Consultation / Batch Enquiry", "रेकी सत्र या बैच हेतु बुक करें")}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={clinic.phoneHref}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-forest/25 bg-white px-5 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
            >
              <Phone className="h-4 w-4 text-gold-deep" aria-hidden="true" />
              <span>{pick(`Call ${clinic.phoneDisplay}`, `कॉल ${clinic.phoneDisplay}`)}</span>
            </a>
            <a
              href={whatsappLink(
                "Hello Sanidhya Naturopathy Center, I would like to enquire about Usui Reiki healing sessions or Level I & II workshop batches.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-forest/25 bg-white px-5 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
            >
              <MessageCircle className="h-4 w-4 text-forest" aria-hidden="true" />
              <span>{pick("WhatsApp Batch Enquiry", "व्हाट्सएप पर बैच पूछें")}</span>
            </a>
          </div>

          <aside
            aria-label="Quick Answer"
            role="region"
            className="mt-8 rounded-2xl border border-beige bg-white p-5 sm:p-6"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
              {pick("Quick Answer", "संक्षिप्त उत्तर")}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-charcoal sm:text-base">
              {pick(
                "Sanidhya Naturopathy Center at H-D/98, Sector I Main Road, Jankipuram, Lucknow (PIN 226021) offers private 45–60 minute Usui Reiki healing sessions and in-person Usui Reiki Level I & Level II certification workshops with traditional attunements under Dr. Kamal Kishore. Initial clinic consultations are ₹600 (paid at clinic), open Monday–Saturday 10:00 AM–9:30 PM and Sunday 10:00 AM–2:00 PM.",
                "सानिध्य नैचुरोपैथी सेंटर (H-D/98, सेक्टर I मेन रोड, जानकीपुरम, लखनऊ 226021) में डॉ. कमल किशोर के मार्गदर्शन में निजी 45–60 मिनट के उसुई रेकी हीलिंग सत्र और प्रमाणित लेवल I व II प्रशिक्षण कार्यशालाएं उपलब्ध हैं। प्रारंभिक परामर्श शुल्क ₹600 (क्लिनिक पर देय) है।",
              )}
            </p>
            {!isHindi && (
              <p
                lang="hi"
                className="mt-2.5 border-t border-beige pt-2.5 text-xs leading-relaxed text-muted-foreground"
              >
                <strong>हिन्दी सारांश:</strong> जानकीपुरम, लखनऊ (अलीगंज, विकास नगर व सीतापुर रोड के
                पास) में उसुई रेकी हीलिंग सत्र तथा लेवल 1 व लेवल 2 सर्टिफिकेट कोर्स के लिए सानिध्य
                नैचुरोपैथी सेंटर में प्रत्यक्ष परामर्श व पंजीकरण उपलब्ध है।
              </p>
            )}
          </aside>
        </div>
      </section>

      {/* Three Core Tracks */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
              {pick("Healing & Certification Tracks", "हीलिंग एवं प्रशिक्षण कार्यक्रम")}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-forest sm:text-4xl">
              {pick(
                "Private Reiki sessions & structured Level I–II attunements",
                "निजी रेकी सत्र व व्यवस्थित लेवल I–II प्रशिक्षण",
              )}
            </h2>
          </div>

          <Reveal className="mt-10 grid gap-8 lg:grid-cols-3">
            {REIKI_TRACKS.map((track) => {
              const Icon = track.icon;
              const bullets = pick(track.bulletsEn, track.bulletsHi);
              return (
                <article
                  key={track.titleEn}
                  className="flex flex-col justify-between rounded-2xl border border-beige bg-white p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-beige bg-cream text-forest">
                        <Icon className="h-5 w-5 text-gold-deep" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-beige bg-ivory px-3 py-1 text-xs font-semibold text-forest">
                        {pick(track.badgeEn, track.badgeHi)}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-semibold text-forest">
                      {pick(track.titleEn, track.titleHi)}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {pick(track.summaryEn, track.summaryHi)}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-beige pt-4">
                      {bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-sm text-charcoal">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-3">
                    <Link
                      to="/booking"
                      search={{ reason: track.titleEn }}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-forest hover:text-gold-deep"
                    >
                      <span>
                        {pick("Book slot or batch enquiry", "सत्र या बैच के लिए बुक करें")}
                      </span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* Comparison Table & Complementary Modalities */}
      <section className="border-y border-beige bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
              {pick("Session & Course Comparison", "सत्र एवं कोर्स तुलना")}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-forest sm:text-4xl">
              {pick(
                "Choosing between Reiki healing, Level I, and Level II",
                "रेकी हीलिंग, लेवल I व लेवल II में सही विकल्प चुनें",
              )}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {pick(
                "Sanidhya operates as an OPD day-care naturopathy and wellness clinic (no residential stay). Alongside Usui Reiki, patients may explore Yoga Nidra, Pranayama meditation, S.R.T. (Spiritual Response Therapy), and Past Life Regression as non-clinical contemplative sessions.",
                "सानिध्य एक OPD डे-केयर क्लिनिक है (कोई आवासीय प्रवास नहीं)। रेकी के साथ योग निद्रा, प्राणायाम, S.R.T. और पास्ट लाइफ रिग्रेशन जैसी शांति-उन्मुख विधियां भी उपलब्ध हैं।",
              )}
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-beige bg-white p-4 sm:p-6">
            <Table>
              <TableCaption>
                {pick(
                  `Verified clinic formats at ${clinic.name}, Jankipuram, Lucknow.`,
                  `${clinic.name}, जानकीपुरम लखनऊ के प्रमाणित कार्यक्रम प्रारूप।`,
                )}
              </TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>{pick("Program / Session", "कार्यक्रम / सत्र")}</TableHead>
                  <TableHead>{pick("Format & Duration", "प्रारूप व समय")}</TableHead>
                  <TableHead>{pick("Who It Suits", "किसके लिए उपयोगी")}</TableHead>
                  <TableHead>{pick("Fee & Scheduling", "शुल्क व बुकिंग")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {REIKI_COMPARISON.map((row) => (
                  <TableRow key={row.optionEn}>
                    <TableCell className="font-semibold text-forest whitespace-normal">
                      {pick(row.optionEn, row.optionHi)}
                    </TableCell>
                    <TableCell className="whitespace-normal">
                      {pick(row.formatEn, row.formatHi)}
                    </TableCell>
                    <TableCell className="whitespace-normal text-muted-foreground">
                      {pick(row.bestForEn, row.bestForHi)}
                    </TableCell>
                    <TableCell className="whitespace-normal">
                      {pick(row.feeNoteEn, row.feeNoteHi)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Local Access & Corridor Strip */}
          <div className="mt-10 grid gap-6 rounded-2xl border border-beige bg-white p-6 sm:grid-cols-3 sm:p-7">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold text-forest">
                  {pick("Jankipuram & North Lucknow", "जानकीपुरम व उत्तर लखनऊ")}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {fullAddress} — 5–15 min from Aliganj, Vikas Nagar, Sitapur Road, Kursi Road &amp;
                  IET Lucknow.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold text-forest">
                  {pick("Evening & Sunday Timings", "शाम व रविवार का समय")}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Mon–Sat 10:00 AM – 9:30 PM · Sun 10:00 AM – 2:00 PM IST (suitable for working
                  professionals &amp; students).
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Award className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold text-forest">
                  {pick("Verified Clinic Rating", "सत्यापित गूगल रेटिंग")}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {clinic.rating} / 5.0 across {clinic.reviewCount} patient reviews on Google Maps.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs & E-E-A-T */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold text-forest sm:text-4xl">
            {pick(
              "Frequently asked questions about Reiki in Lucknow",
              "लखनऊ में रेकी से जुड़े सामान्य प्रश्न",
            )}
          </h2>

          <div className="mt-8 divide-y divide-beige border-y border-beige">
            {REIKI_FAQS.map((faq) => (
              <article key={faq.qEn} className="py-6">
                <h3 className="font-display text-xl font-semibold text-forest sm:text-2xl">
                  {pick(faq.qEn, faq.qHi)}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {pick(faq.aEn, faq.aHi)}
                </p>
              </article>
            ))}
          </div>

          <MedicalEditorialMeta
            publishedDate="2026-12-16"
            lastReviewedDate="2026-12-16"
            contraindicationsEn="Usui Reiki, Yoga Nidra, S.R.T., and Past Life Regression are non-invasive complementary relaxation and contemplative practices. They do not diagnose, treat, or cure physical diseases or psychiatric disorders and never replace prescribed medications, emergency medical care, or licensed mental health treatment. For mental health emergencies in India, contact Tele-MANAS (14416 / 1800-891-4416)."
            contraindicationsHi="उसुई रेकी, योग निद्रा, S.R.T. और पास्ट लाइफ रिग्रेशन केवल पूरक विश्राम एवं आत्म-जागरूकता पद्धतियां हैं। ये किसी शारीरिक या मानसिक रोग का चिकित्सकीय निदान या इलाज नहीं करतीं और न ही निर्धारित दवाओं का विकल्प हैं। मानसिक स्वास्थ्य आपातकाल में Tele-MANAS (14416) पर संपर्क करें।"
            references={[
              {
                label: "NCCIH (National Center for Complementary and Integrative Health)",
                detail:
                  "Reiki: What You Need to Know — overview of Reiki as a complementary relaxation practice, evidence limitations, and safety.",
              },
              {
                label: "CCRYN (Ministry of AYUSH, Government of India)",
                detail:
                  "Yoga Nidra, Pranayama, and holistic relaxation guidelines within naturopathic outpatient care.",
              },
            ]}
          />

          <div className="mt-10 flex flex-wrap gap-2.5 border-t border-beige pt-6 text-xs font-semibold text-forest">
            <Link
              to="/treatments/yoga-reiki-lucknow"
              className="rounded-full border border-forest/25 bg-white px-4 py-2 hover:bg-cream"
            >
              {pick("Therapeutic Yoga & Yoga Nidra", "योग व योग निद्रा")}
            </Link>
            <Link
              to="/health-guides/usui-reiki-healing-guide-lucknow"
              className="rounded-full border border-forest/25 bg-white px-4 py-2 hover:bg-cream"
            >
              {pick("Read Usui Reiki Guide", "रेकी मार्गदर्शिका पढ़ें")}
            </Link>
            <Link
              to="/services"
              className="rounded-full border border-forest/25 bg-white px-4 py-2 hover:bg-cream"
            >
              {pick("All 23 Services", "सभी 23 सेवाएं")}
            </Link>
            <Link
              to="/consultation-fees"
              className="rounded-full border border-forest/25 bg-white px-4 py-2 hover:bg-cream"
            >
              {pick("₹600 Consultation Fees", "₹600 परामर्श शुल्क")}
            </Link>
            <Link
              to="/doctor"
              className="rounded-full border border-forest/25 bg-white px-4 py-2 hover:bg-cream"
            >
              {pick("Dr. Kamal Kishore", "डॉ. कमल किशोर")}
            </Link>
            <Link
              to="/lucknow"
              className="rounded-full border border-forest/25 bg-white px-4 py-2 hover:bg-cream"
            >
              {pick("Lucknow Directions", "लखनऊ दिशा-निर्देश")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
