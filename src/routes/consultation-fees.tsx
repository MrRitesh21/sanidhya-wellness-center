import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Info,
  Phone,
  ShieldCheck,
  Video,
} from "lucide-react";
import { DEFAULT_DOCTOR } from "@/lib/appointment";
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
import { Reveal, SectionHeading } from "@/components/site/primitives";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const PAGE_TITLE =
  "Naturopathy Consultation Fees in Lucknow (₹600 OPD) | Sanidhya Naturopathy Center";
const PAGE_DESCRIPTION =
  "Transparent naturopathy consultation fees at Sanidhya Naturopathy Center, Jankipuram, Lucknow: ₹600 for 45–60 minute In-Clinic OPD or WhatsApp Video consultation with Dr. Kamal Kishore. Pay at clinic, zero advance payment.";

export const Route = createFileRoute("/consultation-fees")({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    return buildPageMeta({
      origin,
      pathname: "/consultation-fees",
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      keywords:
        "naturopathy consultation fees, naturopathy treatment cost in Lucknow, affordable naturopathy centre Lucknow, Dr Kamal Kishore consultation fee, OPD naturopathy Jankipuram",
      datePublished: "2026-12-15",
      dateModified: "2026-12-15",
      schemas: [
        buildBreadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Consultation Fees", path: "/consultation-fees" },
        ]),
        buildWebPageSchema({
          origin,
          pathname: "/consultation-fees",
          type: "MedicalWebPage",
          name: PAGE_TITLE,
          description: PAGE_DESCRIPTION,
          datePublished: "2026-12-15",
          lastReviewed: "2026-12-15",
          includeReviewer: true,
          extra: {
            mainEntity: clinicRef(origin),
          },
        }),
      ],
    });
  },
  component: ConsultationFeesPage,
});

const INCLUDED_IN_CONSULTATION = [
  {
    en: "45 to 60 minute one-on-one constitutional evaluation with Dr. Kamal Kishore",
    hi: "डॉ. कमल किशोर के साथ 45 से 60 मिनट का व्यक्तिगत परामर्श",
  },
  {
    en: "Review of existing blood tests, X-ray, MRI reports, and ongoing prescriptions",
    hi: "पुरानी रक्त जांच, X-ray, MRI रिपोर्ट व चल रही दवाओं की समीक्षा",
  },
  {
    en: "Assessment of digestion, sleep rhythm, posture, and stress triggers",
    hi: "पाचन, नींद, शारीरिक मुद्रा (पॉश्चर) और तनाव के कारणों का आकलन",
  },
  {
    en: "Practical Satvik meal timing and daily home routine (Dinacharya) plan",
    hi: "व्यावहारिक सात्विक आहार और दैनिक दिनचर्या योजना",
  },
  {
    en: "Clear recommendation on whether clinic therapies (hydrotherapy, mud, steam, acupressure, Sujok, yoga) are suitable for your case",
    hi: "आपके केस के अनुसार उपयुक्त क्लिनिक थैरेपी व अवधि की पारदर्शी जानकारी",
  },
] as const;

const COMPARISON_ROWS = [
  {
    featureEn: "Consultation Fee",
    featureHi: "परामर्श शुल्क",
    inClinicEn: "₹600 (Pay at clinic after consultation)",
    inClinicHi: "₹600 (परामर्श के बाद क्लिनिक पर देय)",
    videoEn: "₹600 (Confirmed via clinic desk)",
    videoHi: "₹600 (क्लिनिक डेस्क द्वारा पुष्ट)",
  },
  {
    featureEn: "Online Advance Payment",
    featureHi: "ऑनलाइन एडवांस भुगतान",
    inClinicEn: "Zero online advance required",
    inClinicHi: "कोई ऑनलाइन एडवांस आवश्यक नहीं",
    videoEn: "Scheduled first via ClinicX token; desk confirms video link",
    videoHi: "पहले ClinicX टोकन बुक करें; डेस्क लिंक साझा करता है",
  },
  {
    featureEn: "Session Duration",
    featureHi: "सत्र की अवधि",
    inClinicEn: "45–60 minutes",
    inClinicHi: "45–60 मिनट",
    videoEn: "45–60 minutes",
    videoHi: "45–60 मिनट",
  },
  {
    featureEn: "Practitioner",
    featureHi: "चिकित्सक",
    inClinicEn: DEFAULT_DOCTOR.name,
    inClinicHi: "डॉ. कमल किशोर",
    videoEn: DEFAULT_DOCTOR.name,
    videoHi: "डॉ. कमल किशोर",
  },
  {
    featureEn: "Booking Method",
    featureHi: "बुकिंग प्रणाली",
    inClinicEn: "Instant Digital OPD Token via ClinicX (/booking)",
    inClinicHi: "ClinicX द्वारा तुरंत डिजिटल OPD टोकन (/booking)",
    videoEn: "Instant Digital OPD Token via ClinicX (/booking)",
    videoHi: "ClinicX द्वारा तुरंत डिजिटल OPD टोकन (/booking)",
  },
  {
    featureEn: "Best Suited For",
    featureHi: "किसके लिए उपयुक्त",
    inClinicEn:
      "Physical examination, pulse/posture review & starting in-clinic hydrotherapy, mud, steam, acupressure, or Sujok sessions",
    inClinicHi:
      "शारीरिक जांच व क्लिनिक में जल, मिट्टी, स्टीम, एक्यूप्रेशर या सुजोक थैरेपी शुरू करने हेतु",
    videoEn:
      "Patients outside Jankipuram/Lucknow, follow-ups, diet/lifestyle review & medical report discussion from home",
    videoHi: "लखनऊ से बाहर रहने वाले रोगी, फॉलो-अप व घर से रिपोर्ट और आहार मार्गदर्शन हेतु",
  },
] as const;

function ConsultationFeesPage() {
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
            <span className="text-forest">{pick("Consultation Fees", "परामर्श शुल्क")}</span>
          </nav>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
                {pick(
                  "Transparent OPD Pricing · Jankipuram, Lucknow",
                  "पारदर्शी OPD शुल्क · जानकीपुरम, लखनऊ",
                )}
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-forest sm:text-5xl lg:text-6xl">
                {pick("Naturopathy consultation fees &", "प्राकृतिक चिकित्सा परामर्श शुल्क एवं")}{" "}
                <span className="italic text-gold-deep">
                  {pick("OPD visit guide", "OPD जानकारी")}
                </span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {pick(
                  "Standard ₹600 OPD consultation fee with zero online advance payment required. Reserve an instant digital OPD token in under a minute.",
                  "₹600 सामान्य OPD परामर्श शुल्क, बिना किसी ऑनलाइन एडवांस के। एक मिनट से कम समय में डिजिटल OPD टोकन बुक करें।",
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
              <span>{pick("Book ₹600 OPD Token", "₹600 OPD टोकन बुक करें")}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/doctor"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-forest/25 bg-white px-6 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
            >
              {pick("Meet Dr. Kamal Kishore", "डॉ. कमल किशोर के बारे में")}
            </Link>
            <Link
              to="/services"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-forest/25 bg-white px-6 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
            >
              {pick("View 23 Modalities", "23 सेवाएं देखें")}
            </Link>
          </div>
        </div>
      </section>

      {/* Core Verified Pricing Cards + OPD Day-Care Clarification */}
      <section className="bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Primary Fee Highlight */}
            <div className="rounded-2xl border border-beige bg-white p-7 sm:p-9 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
                {pick("Verified OPD Consultation Fee", "प्रमाणित OPD परामर्श शुल्क")}
              </p>
              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-display text-5xl font-semibold text-forest sm:text-6xl">
                  ₹{clinic.consultationFee}
                </span>
                <span className="text-sm font-medium text-muted-foreground">
                  {pick("per consultation", "प्रति परामर्श")}
                </span>
              </div>
              <p className="mt-3 text-sm font-semibold text-forest">
                {pick(
                  "Paid at clinic after consultation · Zero online advance required",
                  "परामर्श के बाद क्लिनिक पर देय · कोई ऑनलाइन एडवांस नहीं",
                )}
              </p>

              <dl className="mt-6 space-y-3 border-t border-beige pt-5 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                    <span>{pick("Duration", "अवधि")}</span>
                  </dt>
                  <dd className="font-semibold text-forest">
                    {pick(clinic.consultationDuration, "45–60 मिनट")}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-2 text-muted-foreground">
                    <CalendarCheck className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                    <span>{pick("Digital Token", "डिजिटल टोकन")}</span>
                  </dt>
                  <dd className="font-semibold text-forest">
                    {pick("Instant via ClinicX", "ClinicX से तुरंत")}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-2 text-muted-foreground">
                    <Video className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                    <span>{pick("WhatsApp Video", "व्हाट्सऐप वीडियो")}</span>
                  </dt>
                  <dd className="font-semibold text-forest">₹600</dd>
                </div>
              </dl>

              <div className="mt-7">
                <Link
                  to="/booking"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
                >
                  <span>{pick("Get Instant OPD Token", "तुरंत OPD टोकन लें")}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* What Is Included + Transparent Therapy Plan Policy */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-7">
              <div className="rounded-2xl border border-beige bg-white p-7 sm:p-9">
                <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
                  {pick("What your ₹600 consultation includes", "₹600 परामर्श में क्या शामिल है")}
                </h2>
                <ul className="mt-5 space-y-3">
                  {INCLUDED_IN_CONSULTATION.map((item) => (
                    <li
                      key={item.en}
                      className="flex items-start gap-3 text-sm leading-relaxed text-charcoal sm:text-base"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                        aria-hidden="true"
                      />
                      <span>{pick(item.en, item.hi)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-beige bg-cream p-5">
                  <div className="flex items-center gap-2 text-forest">
                    <Building2 className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                    <h3 className="font-display text-lg font-semibold">
                      {pick("OPD Day-Care Clinic Only", "केवल OPD डे-केयर क्लिनिक")}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {pick(
                      "Sanidhya Naturopathy Center is an Outpatient (OPD) day-care clinic only with no inpatient beds or overnight residential stay.",
                      "सानिध्य केवल एक आउटपेशेंट (OPD) डे-केयर क्लिनिक है — यहाँ भर्ती या रात्रि आवासीय (IPD) बिस्तर उपलब्ध नहीं हैं।",
                    )}
                  </p>
                </div>

                <div className="rounded-2xl border border-beige bg-cream p-5">
                  <div className="flex items-center gap-2 text-forest">
                    <Info className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                    <h3 className="font-display text-lg font-semibold">
                      {pick("Therapy Plans & Reiki Courses", "थैरेपी सत्र व रेकी कोर्स")}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {pick(
                      "Individual therapy session schedules and Usui Reiki Level I & II course batches are advised transparently in person after OPD evaluation based on case duration.",
                      "थैरेपी सत्रों और उसुई रेकी लेवल I व II बैच की योजना व विवरण आपकी स्थिति के आकलन के बाद क्लिनिक में पारदर्शी रूप से बताए जाते हैं।",
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Comparison Table: In-Clinic OPD vs WhatsApp Video */}
          <Reveal delay={0.08} className="mt-16">
            <SectionHeading
              align="left"
              eyebrow={pick("Consultation Formats", "परामर्श के माध्यम")}
              title={
                <>
                  {pick("In-Clinic OPD vs", "क्लिनिक OPD बनाम")}{" "}
                  <span className="italic text-gold-deep">
                    {pick("WhatsApp Video Consultation", "व्हाट्सऐप वीडियो परामर्श")}
                  </span>
                </>
              }
              description={pick(
                "Both consultation formats carry the same ₹600 fee and 45–60 minute clinical review with Dr. Kamal Kishore.",
                "दोनों माध्यमों में डॉ. कमल किशोर के साथ 45–60 मिनट का परामर्श और ₹600 शुल्क समान है।",
              )}
            />

            <div className="mt-8 overflow-hidden rounded-2xl border border-beige bg-white p-4 sm:p-6">
              <Table>
                <TableCaption>
                  {pick(
                    "Sanidhya Naturopathy Center — Sector I, Jankipuram, Lucknow (OPD Day-Care Clinic Only).",
                    "सानिध्य नैचुरोपैथी सेंटर — सेक्टर I, जानकीपुरम, लखनऊ (केवल OPD डे-केयर क्लिनिक)।",
                  )}
                </TableCaption>
                <TableHeader>
                  <TableRow className="border-beige bg-cream/70 hover:bg-cream/70">
                    <TableHead className="w-[24%] font-semibold text-forest">
                      {pick("Aspect", "विवरण")}
                    </TableHead>
                    <TableHead className="w-[38%] font-semibold text-forest">
                      {pick("In-Clinic OPD Visit", "क्लिनिक OPD विज़िट")}
                    </TableHead>
                    <TableHead className="w-[38%] font-semibold text-forest">
                      {pick("WhatsApp Video Consultation", "व्हाट्सऐप वीडियो परामर्श")}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {COMPARISON_ROWS.map((row) => (
                    <TableRow key={row.featureEn} className="border-beige">
                      <TableCell className="font-semibold text-forest">
                        {pick(row.featureEn, row.featureHi)}
                      </TableCell>
                      <TableCell className="text-charcoal">
                        {pick(row.inClinicEn, row.inClinicHi)}
                      </TableCell>
                      <TableCell className="text-charcoal">
                        {pick(row.videoEn, row.videoHi)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Reveal>

          {/* SSR-Visible Hindi Summary Block */}
          <div lang="hi" className="mt-12 rounded-2xl border border-beige bg-cream p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
              संक्षिप्त हिंदी जानकारी · शुल्क व बुकिंग
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-forest sm:text-3xl">
              लखनऊ में प्राकृतिक चिकित्सा परामर्श शुल्क (₹600 OPD)
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
              सानिध्य नैचुरोपैथी सेंटर, सेक्टर I, जानकीपुरम, लखनऊ में डॉ. कमल किशोर द्वारा 45–60
              मिनट के परामर्श का शुल्क ₹600 है (इन-क्लिनिक OPD और व्हाट्सऐप वीडियो परामर्श दोनों के
              लिए समान)। बुकिंग के समय किसी ऑनलाइन एडवांस भुगतान की आवश्यकता नहीं है — आप ClinicX के
              माध्यम से मुफ्त डिजिटल OPD टोकन ले सकते हैं। यह केवल एक OPD डे-केयर क्लिनिक है (कोई
              आवासीय/IPD बिस्तर नहीं), और थैरेपी सत्र या रेकी कोर्स बैच परामर्श के बाद आवश्यकता के
              अनुसार पारदर्शी ढंग से बताए जाते हैं।
            </p>
          </div>

          {/* Action Bar */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-beige bg-white p-6">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
              <p className="text-sm text-muted-foreground">
                {pick(
                  "Prefer confirming slot availability before visiting? Call the clinic desk or message us on WhatsApp.",
                  "आने से पहले समय की पुष्टि करने के लिए क्लिनिक डेस्क पर कॉल या व्हाट्सऐप करें।",
                )}
              </p>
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
                href={whatsappLink(
                  "Hello Sanidhya Naturopathy Center, I would like to enquire about the ₹600 OPD consultation.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
              >
                {pick("WhatsApp Enquiry", "व्हाट्सऐप पूछताछ")}
              </a>
            </div>
          </div>

          <MedicalEditorialMeta
            publishedDate="2026-12-15"
            lastReviewedDate="2026-12-15"
            contraindicationsEn="Naturopathic consultations and outpatient therapies are complementary and do not replace emergency hospital care or ongoing medical prescriptions."
            contraindicationsHi="प्राकृतिक चिकित्सा परामर्श व बाह्य उपचार पूरक देखभाल हैं और ये आपातकालीन अस्पताल या निर्धारित दवाओं का विकल्प नहीं हैं।"
            references={[
              {
                label: "Clinic Tariff",
                detail:
                  "Verified ₹600 OPD consultation fee at Sanidhya Naturopathy Center, Lucknow.",
              },
              {
                label: "Booking Infrastructure",
                detail: "Instant digital OPD token scheduling via ClinicX (/booking).",
              },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
