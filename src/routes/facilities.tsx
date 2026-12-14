import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Accessibility,
  ArrowRight,
  Building2,
  Clock,
  Droplets,
  Flame,
  Layers,
  MapPin,
  Phone,
  ShieldCheck,
  Stethoscope,
  Sun,
} from "lucide-react";
import { clinic, formatTime, fullAddress, hours, whatsappLink } from "@/lib/clinic";
import { DAYS_HI, useLanguage } from "@/lib/i18n";
import {
  buildBreadcrumbSchema,
  buildPageMeta,
  buildWebPageSchema,
  clinicRef,
  getRequestOrigin,
} from "@/lib/seo";
import { MedicalEditorialMeta } from "@/components/site/MedicalEditorialMeta";
import { Reveal, SectionHeading } from "@/components/site/primitives";

const PAGE_TITLE =
  "Clinic Facilities & Therapy Suites | Sanidhya Naturopathy Center, Jankipuram, Lucknow";
const PAGE_DESCRIPTION =
  "Explore the 6 ground-floor facilities at Sanidhya Naturopathy Center in Sector I, Jankipuram, Lucknow: hydrotherapy suite, solar mud station, wooden herbal steam chamber, yoga hall, private consultation rooms, and wheelchair-accessible parking.";

export const Route = createFileRoute("/facilities")({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    return buildPageMeta({
      origin,
      pathname: "/facilities",
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      keywords:
        "Sanidhya Naturopathy Center facilities, hydrotherapy suite Lucknow, herbal steam bath Jankipuram, mud therapy Lucknow, wheelchair accessible naturopathy clinic Jankipuram",
      datePublished: "2026-12-15",
      dateModified: "2026-12-15",
      schemas: [
        buildBreadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Facilities", path: "/facilities" },
        ]),
        buildWebPageSchema({
          origin,
          pathname: "/facilities",
          type: "WebPage",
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
  component: FacilitiesPage,
});

const VERIFIED_FACILITIES = [
  {
    id: "hydrotherapy-suite",
    icon: Droplets,
    titleEn: "Hydrotherapy Suite",
    titleHi: "जल चिकित्सा (हाइड्रोथैरेपी) कक्ष",
    tagEn: "Water-Based OPD Suite",
    tagHi: "जल उपचार कक्ष",
    summaryEn:
      "Dedicated hydrotherapy space equipped for therapeutic hip baths, spinal baths, and temperature-calibrated cold and warm compresses.",
    summaryHi:
      "हिप बाथ, स्पाइनल बाथ तथा ठंडे-गर्म सेंक (कंप्रेस) के लिए समर्पित स्वच्छ जल चिकित्सा कक्ष।",
    detailsEn: [
      "Hip bath & spinal bath setups designed for digestive sluggishness and lumbar strain",
      "Targeted cold-warm compresses to stimulate local circulation and ease inflammation",
      "Sanitized between every individual OPD session",
    ],
    detailsHi: [
      "पाचन सुधार व कमर तनाव के लिए हिप बाथ और स्पाइनल बाथ व्यवस्था",
      "रक्त संचार बढ़ाने हेतु नियंत्रित ठंडे-गर्म सेंक",
      "प्रत्येक रोगी के बाद स्वच्छता व सैनिटाइजेशन",
    ],
  },
  {
    id: "mud-therapy-station",
    icon: Layers,
    titleEn: "Solar-Prepared Mud Therapy Station",
    titleHi: "सूर्य-तप्त मिट्टी चिकित्सा केंद्र",
    tagEn: "Natural Clay Preparation",
    tagHi: "प्राकृतिक मिट्टी लेप",
    summaryEn:
      "Clean, hygienically sieved and solar-prepared clay station used for cooling abdominal, eye, and joint mud packs.",
    summaryHi:
      "पेट, आंखों और जोड़ों पर ठंडे लेप के लिए धूप में शुद्ध की गई प्राकृतिक चिकनी मिट्टी की व्यवस्था।",
    detailsEn: [
      "Fresh solar-exposed clay prepared without synthetic additives",
      "Localized mud packs for acidity, metabolic heat, and joint discomfort",
      "Single-use hygiene protocols for every visitor",
    ],
    detailsHi: [
      "बिना किसी रसायन के धूप में तैयार शुद्ध मिट्टी",
      "एसिडिटी, शरीर की गर्मी व जोड़ों के दर्द में स्थानीय लेप",
      "प्रत्येक व्यक्ति के लिए पृथक व स्वच्छ उपयोग",
    ],
  },
  {
    id: "herbal-steam-chamber",
    icon: Flame,
    titleEn: "Individual Wooden Herbal Steam Bath Chamber",
    titleHi: "लकड़ी का हर्बल स्टीम बाथ चैंबर",
    tagEn: "Head-Outside Design",
    tagHi: "सिर बाहर रखने की सुरक्षित प्रणाली",
    summaryEn:
      "Private upright wooden herbal steam bath chamber designed to keep the patient's head comfortably outside at room temperature.",
    summaryHi:
      "व्यक्तिगत लकड़ी का हर्बल स्टीम चैंबर जिसमें रोगी का सिर बाहर सामान्य तापमान पर रहता है।",
    detailsEn: [
      "Keeps head and breathing airway cool while herbal steam warms the body",
      "Helps ease muscular stiffness, encourage healthy perspiration, and support relaxation",
      "Supervised timing calibrated to individual blood pressure and comfort",
    ],
    detailsHi: [
      "सिर व श्वसन मार्ग सामान्य हवा में रहते हैं, जिससे घुटन नहीं होती",
      "मांसपेशियों की जकड़न व थकान कम करने में सहायक",
      "बीपी व शारीरिक क्षमता के अनुसार नियंत्रित अवधि",
    ],
  },
  {
    id: "yoga-meditation-hall",
    icon: Sun,
    titleEn: "Yoga & Meditation Hall",
    titleHi: "योग एवं ध्यान हॉल",
    tagEn: "Movement & Breathwork",
    tagHi: "योगाभ्यास व प्राणायाम",
    summaryEn:
      "Calm, ventilated indoor hall for regular therapeutic yoga classes, Pranayama breathwork, Yoga Nidra, meditation, and Usui Reiki training.",
    summaryHi:
      "नियमित चिकित्सीय योग, प्राणायाम, योग निद्रा, ध्यान और उसुई रेकी प्रशिक्षण के लिए शांत हॉल।",
    detailsEn: [
      "Posture-safe asana guidance for cervical, lumbar, and joint mobility",
      "Guided Yoga Nidra and breathwork sessions for sleep and nervous-system rest",
      "Structured setting for certified Usui Reiki Level I & Level II batches",
    ],
    detailsHi: [
      "सर्वाइकल, कमर व जोड़ों की गतिशीलता के लिए सुरक्षित योगाभ्यास",
      "नींद व मानसिक शांति के लिए योग निद्रा व प्राणायाम सत्र",
      "प्रमाणित उसुई रेकी लेवल I व II प्रशिक्षण बैच",
    ],
  },
  {
    id: "private-consultation-rooms",
    icon: Stethoscope,
    titleEn: "Private Consultation Rooms",
    titleHi: "निजी परामर्श कक्ष",
    tagEn: "45–60 Min OPD Evaluations",
    tagHi: "45–60 मिनट गहन समीक्षा",
    summaryEn:
      "Quiet, confidential consultation rooms where Dr. Kamal Kishore conducts 45–60 minute constitutional evaluations and reviews reports.",
    summaryHi:
      "शांत व गोपनीय कक्ष जहाँ डॉ. कमल किशोर 45–60 मिनट तक रिपोर्ट व जीवनशैली की समीक्षा करते हैं।",
    detailsEn: [
      "Unrushed review of blood work, X-rays, MRIs, and daily diet or sleep patterns",
      "Comfortable seating for seniors and family members accompanying patients",
      "Transparent written routine and care plan before starting any therapy",
    ],
    detailsHi: [
      "खून की जांच, X-ray, MRI व दैनिक दिनचर्या की विस्तार से जांच",
      "वरिष्ठ नागरिकों व परिजनों के साथ बैठने की आरामदायक व्यवस्था",
      "थैरेपी से पहले स्पष्ट दिनचर्या व आहार योजना",
    ],
  },
  {
    id: "step-free-access-parking",
    icon: Accessibility,
    titleEn: "Step-Free Ground-Floor Entrance & Visitor Parking",
    titleHi: "भूतल पर सीढ़ी-रहित प्रवेश एवं पार्किंग",
    tagEn: "Sector I Main Road, Jankipuram",
    tagHi: "व्हीलचेयर सुलभ प्रवेश",
    summaryEn:
      "Ground-floor clinic access directly on Sector I Main Road, Janki Vihar Colony, Jankipuram with wheelchair-friendly entry and visitor parking.",
    summaryHi:
      "सेक्टर I मेन रोड, जानकी विहार कॉलोनी, जानकीपुरम पर सीधे भूतल प्रवेश और आगंतुक पार्किंग।",
    detailsEn: [
      "No stairs required — convenient for patients with sciatica, knee pain, or mobility aids",
      "Dedicated visitor parking right outside the clinic entrance",
      "10–15 minutes from Aliganj, Vikas Nagar, Sitapur Road, Kursi Road, and IET Lucknow",
    ],
    detailsHi: [
      "सीढ़ियाँ चढ़ने की आवश्यकता नहीं — घुटने व कमर दर्द के रोगियों के लिए सुगम",
      "क्लिनिक के बाहर आगंतुक पार्किंग सुविधा",
      "अलीगंज, विकास नगर, सीतापुर रोड व IET लखनऊ से 10–15 मिनट दूरी",
    ],
  },
] as const;

function FacilitiesPage() {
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
            <span className="text-forest">{pick("Facilities", "क्लिनिक सुविधाएं")}</span>
          </nav>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
                {pick(
                  "Sector I, Jankipuram · Ground-Floor OPD Center",
                  "सेक्टर I, जानकीपुरम · भूतल OPD केंद्र",
                )}
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-forest sm:text-5xl lg:text-6xl">
                {pick("Clinic facilities &", "क्लिनिक सुविधाएं एवं")}{" "}
                <span className="italic text-gold-deep">
                  {pick("therapy suites", "चिकित्सा कक्ष")}
                </span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {pick(
                  "Six purpose-built ground-floor spaces at H-D/98, Sector I Main Road, Jankipuram supporting calm, non-surgical OPD naturopathy care.",
                  "H-D/98, सेक्टर I मेन रोड, जानकीपुरम में बिना सर्जरी व दवा के OPD प्राकृतिक चिकित्सा हेतु छह व्यवस्थित भूतल कक्ष।",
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
              <span>{pick("Book OPD Visit (₹600)", "OPD विज़िट बुक करें (₹600)")}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/services"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-forest/25 bg-white px-6 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
            >
              {pick("Explore 23 Services", "सभी 23 सेवाएं देखें")}
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-forest/25 bg-white px-6 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
            >
              {pick("Location & Directions", "पता व रास्ता देखें")}
            </Link>
          </div>
        </div>
      </section>

      {/* Accessibility & OPD Format Notice */}
      <section className="border-b border-beige bg-ivory py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-start gap-3.5 rounded-2xl border border-beige bg-white p-5">
              <Accessibility
                className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep"
                aria-hidden="true"
              />
              <div>
                <h2 className="font-display text-lg font-semibold text-forest">
                  {pick("Wheelchair Accessibility & Parking", "व्हीलचेयर सुविधा एवं पार्किंग")}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {pick(
                    clinic.accessibility,
                    "आगंतुकों के लिए व्हीलचेयर-सुलभ भूतल प्रवेश और पार्किंग की सुविधा उपलब्ध है।",
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-2xl border border-beige bg-white p-5">
              <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
              <div>
                <h2 className="font-display text-lg font-semibold text-forest">
                  {pick("OPD Day-Care Clinic Only", "केवल OPD डे-केयर क्लिनिक")}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {pick(
                    "Sanidhya Naturopathy Center provides daytime outpatient consultations and therapy sessions only. Inpatient beds or overnight residential stay are not offered.",
                    "सानिध्य नैचुरोपैथी सेंटर केवल दिन के समय OPD परामर्श और थैरेपी सत्र प्रदान करता है; यहाँ भर्ती या रात्रि आवासीय (IPD) सुविधा नहीं है।",
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Verified Clinic Facilities */}
      <section className="bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            align="left"
            eyebrow={pick("Verified Clinic Spaces", "प्रमाणित क्लिनिक कक्ष")}
            title={
              <>
                {pick("Six dedicated", "छह समर्पित")}{" "}
                <span className="italic text-gold-deep">
                  {pick("OPD environments", "चिकित्सा सुविधाएं")}
                </span>
              </>
            }
            description={pick(
              "Every suite is located on the ground floor in Sector I, Jankipuram for comfort, privacy, and clean clinical hygiene.",
              "आराम, गोपनीयता व स्वच्छता के लिए सभी चिकित्सा कक्ष जानकीपुरम के सेक्टर I में भूतल पर स्थित हैं।",
            )}
          />

          <Reveal delay={0.08} className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {VERIFIED_FACILITIES.map((facility, idx) => {
              const Icon = facility.icon;
              const details = pick<readonly string[]>(facility.detailsEn, facility.detailsHi);
              return (
                <article
                  key={facility.id}
                  id={facility.id}
                  className="flex flex-col rounded-2xl border border-beige bg-white p-6 sm:p-7"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sage-soft text-forest">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-2xl font-semibold text-gold-deep/60">
                      0{idx + 1}
                    </span>
                  </div>

                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
                    {pick(facility.tagEn, facility.tagHi)}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-forest">
                    {pick(facility.titleEn, facility.titleHi)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {pick(facility.summaryEn, facility.summaryHi)}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-beige pt-4 text-xs leading-relaxed text-charcoal sm:text-sm">
                    {details.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <ShieldCheck
                          className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </Reveal>

          {/* SSR-Visible Hindi Summary Block */}
          <div lang="hi" className="mt-14 rounded-2xl border border-beige bg-cream p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
              संक्षिप्त हिंदी परिचय · जानकीपुरम, लखनऊ
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-forest sm:text-3xl">
              सानिध्य नैचुरोपैथी सेंटर की प्रमुख सुविधाएं
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
              सेक्टर I मेन रोड, जानकी विहार कॉलोनी, जानकीपुरम में स्थित हमारा भूतल OPD क्लिनिक
              व्हीलचेयर-सुलभ प्रवेश और पार्किंग के साथ छह प्रमुख सुविधाएं प्रदान करता है:
              हाइड्रोथैरेपी कक्ष (हिप बाथ, स्पाइनल बाथ व सेंक), सूर्य-तप्त मिट्टी चिकित्सा केंद्र,
              सिर बाहर रखने वाला व्यक्तिगत लकड़ी का हर्बल स्टीम बाथ चैंबर, योग एवं ध्यान हॉल, 45–60
              मिनट के लिए निजी परामर्श कक्ष और भूतल पार्किंग। यहाँ भर्ती (IPD) सुविधा नहीं है।
            </p>
          </div>
        </div>
      </section>

      {/* Visit Logistics & Timings */}
      <section className="border-t border-beige bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-2xl border border-beige bg-white p-6 sm:p-8 lg:col-span-6">
              <div className="flex items-center gap-2.5 text-forest">
                <Clock className="h-5 w-5 text-gold-deep" aria-hidden="true" />
                <h2 className="font-display text-2xl font-semibold">
                  {pick("OPD Clinic Timings", "OPD क्लिनिक का समय")}
                </h2>
              </div>
              <dl className="mt-5 divide-y divide-beige text-sm">
                {hours.map((row) => (
                  <div key={row.day} className="flex items-center justify-between py-2.5">
                    <dt className="font-medium text-charcoal">
                      {pick(row.day, DAYS_HI[row.day] ?? row.day)}
                    </dt>
                    <dd className="tabular-nums text-muted-foreground">
                      {formatTime(row.open)} – {formatTime(row.close)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-beige bg-white p-6 sm:p-8 lg:col-span-6">
              <div>
                <div className="flex items-center gap-2.5 text-forest">
                  <MapPin className="h-5 w-5 text-gold-deep" aria-hidden="true" />
                  <h2 className="font-display text-2xl font-semibold">
                    {pick("Address & Direct Contact", "पता एवं सीधा संपर्क")}
                  </h2>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-charcoal sm:text-base">
                  {fullAddress}
                </p>
                <p className="mt-3 text-sm text-muted-foreground">
                  {pick(
                    "Need help finding the Sector I Main Road entrance or checking wheel-chair access before arriving? Call our clinic desk directly.",
                    "आने से पहले सेक्टर I मेन रोड का रास्ता या व्हीलचेयर प्रवेश जांचने के लिए क्लिनिक डेस्क पर सीधे कॉल करें।",
                  )}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/booking"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
                >
                  <span>{pick("Book OPD Token", "OPD टोकन बुक करें")}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/consultation-fees"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-forest/25 bg-ivory px-5 text-sm font-semibold text-forest transition-colors hover:bg-cream"
                >
                  {pick("Consultation Fees (₹600)", "परामर्श शुल्क (₹600)")}
                </Link>
                <a
                  href={clinic.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-forest/25 bg-white px-5 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
                >
                  <Phone className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                  <span>{clinic.phoneDisplay}</span>
                </a>
                <a
                  href={whatsappLink(
                    "Hello Sanidhya Naturopathy Center, I would like to ask about your clinic facilities and OPD timings.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-forest/25 bg-white px-5 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
                >
                  {pick("WhatsApp Desk", "व्हाट्सऐप सहायता")}
                </a>
              </div>
            </div>
          </div>

          <MedicalEditorialMeta
            publishedDate="2026-12-15"
            lastReviewedDate="2026-12-15"
            contraindicationsEn="Herbal steam bath and intensive hydrotherapy sessions are screened during your OPD evaluation for cardiovascular stability, blood pressure, fever, or pregnancy."
            contraindicationsHi="हर्बल स्टीम बाथ और जल चिकित्सा से पहले OPD परामर्श में रक्तचाप, हृदय स्थिति, बुखार व गर्भावस्था की जांच की जाती है।"
            references={[
              {
                label: "Facility Standards",
                detail:
                  "Verified on-site OPD facilities at Sanidhya Naturopathy Center, Sector I, Jankipuram, Lucknow.",
              },
              {
                label: "Clinical Review",
                detail: "Dr. Kamal Kishore, Lead Practitioner (Naturopathy & Holistic Medicine).",
              },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
