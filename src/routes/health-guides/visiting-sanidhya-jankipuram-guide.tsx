import { createFileRoute, Link } from "@tanstack/react-router";
import { Accessibility, ArrowRight, ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { MedicalEditorialMeta } from "@/components/site/MedicalEditorialMeta";
import { Reveal } from "@/components/site/primitives";
import { DEFAULT_DOCTOR } from "@/lib/appointment";
import { clinic, fullAddress, whatsappLink } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildPageMeta,
  getRequestOrigin,
} from "@/lib/seo";

const CORRIDOR_TIMES = [
  {
    corridor:
      "Jankipuram, Jankipuram Ext., Aliganj, Vikas Nagar, Tedhi Pulia, Kursi Rd, Sitapur Rd, IIM Rd",
    corridorHi: "जानकीपुरम, अलीगंज, विकास नगर, टेढ़ी पुलिया, कुर्सी रोड, सीतापुर रोड",
    time: "5–15 min",
    route:
      "Direct access to Sector I Main Road in Janki Vihar Colony via Engineering College Chauraha, Tedhi Pulia Ring Road, or Bhitauli Crossing.",
  },
  {
    corridor: "Kapoorthala, Nirala Nagar, Mahanagar, Hazratganj, Aminabad, Chowk",
    corridorHi: "कपूरथला, निराला नगर, महानगर, हज़रतगंज, चौक",
    time: "15–25 min",
    route:
      "Via IT College Crossing & Purania Flyover onto Sitapur Road / Engineering College Chauraha; Red Line Metro to IT College or Vishwavidyalaya + short auto/cab.",
  },
  {
    corridor: "Indira Nagar, Gomti Nagar, Gomti Nagar Ext., Vibhuti Khand",
    corridorHi: "इंदिरा नगर, गोमती नगर, विभूति खंड",
    time: "20–30 min",
    route:
      "Ring Road north via Polytechnic Chauraha, Munshipulia Metro terminus, and Khurram Nagar toward Tedhi Pulia and Sector I, Jankipuram.",
  },
  {
    corridor: "Ashiyana, Alambagh, Rajajipuram, Sushant Golf City",
    corridorHi: "आशियाना, आलमबाग, राजाजीपुरम, सुशांत गोल्फ सिटी",
    time: "30–45 min (or Video OPD)",
    route:
      "Via Shaheed Path / Outer Ring Road or Red Line Metro north; initial ₹600 WhatsApp video consultation available before traveling.",
  },
];

const REFERENCES = [
  {
    label: "Sanidhya Naturopathy Center Verified Clinic Operations",
    detail: `${fullAddress} · Phone ${clinic.phoneDisplay} · OPD Hours: Mon–Sat 10:00 AM–9:30 PM, Sun 10:00 AM–2:00 PM.`,
  },
  {
    label: "Accessibility & OPD Format Policy",
    detail:
      "Ground-floor step-free therapy suites, wheelchair-accessible entrance and parking; strictly OPD day-care (no residential stay).",
  },
];

export const Route = createFileRoute("/health-guides/visiting-sanidhya-jankipuram-guide")({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    const pathname = "/health-guides/visiting-sanidhya-jankipuram-guide";
    const title = "Visiting Sanidhya Naturopathy Center, Jankipuram Lucknow | Visitor Guide";
    const description =
      "Practical guide to visiting Sanidhya Naturopathy Center (H-D/98, Sector I, Jankipuram, Lucknow): travel times across Lucknow, Metro/auto links, accessibility, and OPD timings.";
    return buildPageMeta({
      origin,
      pathname,
      type: "article",
      title,
      description,
      keywords:
        "Sanidhya Naturopathy Center Jankipuram directions, Janki Vihar Colony Sector I Lucknow clinic, Jankipuram naturopathy hours parking",
      datePublished: "2026-12-15",
      dateModified: "2026-12-15",
      schemas: [
        buildBreadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Health Guides", path: "/health-guides" },
          { name: "Visiting Sanidhya Jankipuram Guide", path: pathname },
        ]),
        buildArticleSchema({
          origin,
          pathname,
          headline: "Visiting Sanidhya Naturopathy Center in Jankipuram, Lucknow: Practical Guide",
          description,
          datePublished: "2026-12-15",
          dateModified: "2026-12-15",
          lastReviewed: "2026-12-15",
          citations: ["Sanidhya Naturopathy Center Verified Clinic Directory"],
        }),
      ],
    });
  },
  component: VisitingSanidhyaGuidePage,
});

function VisitingSanidhyaGuidePage() {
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
                {pick("Visiting Jankipuram Clinic", "क्लिनिक यात्रा गाइड")}
              </span>
            </nav>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
              {pick(
                "Local Visitor Guide · 4 min read · Reviewed 2026-12-15",
                "क्लिनिक यात्रा गाइड · 4 मिनट पठन · समीक्षित 2026-12-15",
              )}
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.1] text-forest sm:text-5xl">
              {pick(
                "Visiting Sanidhya Naturopathy Center in Jankipuram, Lucknow: Practical Guide",
                "सानिध्य नैचुरोपैथी सेंटर, जानकीपुरम (लखनऊ) आने के लिए व्यावहारिक गाइड",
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
                  `Sanidhya Naturopathy Center is located at ${fullAddress} (${clinic.careFormat}). Open Mon–Sat 10:00 AM–9:30 PM and Sun 10:00 AM–2:00 PM, the ground-floor clinic offers step-free therapy suites, wheelchair-accessible entry and parking, and ₹${clinic.consultationFee} OPD consultations (45–60 min) with ${DEFAULT_DOCTOR.name}.`,
                  `सानिध्य नैचुरोपैथी सेंटर ${fullAddress} पर स्थित एक ग्राउंड-फ्लोर OPD डे-केयर क्लिनिक है (सोम–शनि सुबह 10 से रात 9:30, रवि सुबह 10 से दोपहर 2)। यहाँ व्हीलचेयर-सुलभ प्रवेश व पार्किंग है, और ${DEFAULT_DOCTOR.name} के साथ 45–60 मिनट का OPD परामर्श शुल्क ₹${clinic.consultationFee} है।`,
                )}
              </p>
            </div>

            <div
              lang="hi"
              className="mt-4 rounded-xl border border-beige bg-white px-5 py-4 text-xs leading-relaxed text-charcoal sm:text-sm"
            >
              <strong className="font-semibold text-forest">
                हिन्दी सारांश — पता, समय व संपर्क:{" "}
              </strong>
              पता: H-D/98, सेक्टर I मेन रोड, सेक्टर I, जानकी विहार कॉलोनी, जानकीपुरम, लखनऊ 226021।
              फोन: {clinic.phoneDisplay}। यह केवल डे-केयर OPD क्लिनिक है—यहाँ रात में रुकने
              (इनपेशेंट) की सुविधा नहीं है।
            </div>
          </div>
        </header>

        <div className="bg-ivory py-14 sm:py-20">
          <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6">
            <Reveal className="grid gap-6 sm:grid-cols-3">
              <div className="rounded-2xl border border-beige bg-white p-5">
                <MapPin className="h-5 w-5 text-gold-deep" aria-hidden="true" />
                <h2 className="mt-3 font-display text-lg font-semibold text-forest">
                  {pick("Clinic Address", "क्लिनिक का पता")}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-charcoal sm:text-sm">
                  {fullAddress}
                </p>
                <a
                  href={clinic.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-forest underline underline-offset-4 hover:text-gold-deep"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="rounded-2xl border border-beige bg-white p-5">
                <Clock className="h-5 w-5 text-gold-deep" aria-hidden="true" />
                <h2 className="mt-3 font-display text-lg font-semibold text-forest">
                  {pick("OPD Hours", "OPD समय")}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-charcoal sm:text-sm">
                  Monday–Saturday: 10:00 AM – 9:30 PM
                  <br />
                  Sunday: 10:00 AM – 2:00 PM
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  {pick(
                    "Book an OPD token online before arriving.",
                    "आने से पहले ऑनलाइन OPD टोकन बुक करें।",
                  )}
                </p>
              </div>

              <div className="rounded-2xl border border-beige bg-white p-5">
                <Accessibility className="h-5 w-5 text-gold-deep" aria-hidden="true" />
                <h2 className="mt-3 font-display text-lg font-semibold text-forest">
                  {pick("Accessibility & Stay Format", "सुगम प्रवेश व OPD प्रारूप")}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-charcoal sm:text-sm">
                  {clinic.accessibility} Ground-floor step-free therapy suites; OPD day-care only
                  (no inpatient rooms).
                </p>
              </div>
            </Reveal>

            <Reveal>
              <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
                {pick(
                  "Lucknow Corridor Travel Times & Routes",
                  "लखनऊ के प्रमुख क्षेत्रों से यात्रा समय व मार्ग",
                )}
              </h2>
              <div className="mt-5 overflow-x-auto rounded-2xl border border-beige bg-white">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-beige bg-cream text-xs font-semibold uppercase tracking-wider text-forest">
                      <th className="px-5 py-4">{pick("Lucknow Areas", "लखनऊ के क्षेत्र")}</th>
                      <th className="px-5 py-4">{pick("Approx. Drive", "अनुमानित समय")}</th>
                      <th className="px-5 py-4">
                        {pick("Recommended Route & Transit", "सुझावित मार्ग व साधन")}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-beige">
                    {CORRIDOR_TIMES.map((row) => (
                      <tr key={row.corridor} className="align-top">
                        <td className="px-5 py-4 font-semibold text-forest">
                          {pick(row.corridor, row.corridorHi)}
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap text-charcoal">{row.time}</td>
                        <td className="px-5 py-4 text-muted-foreground">{row.route}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/booking"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-forest-deep"
              >
                <span>{pick("Book OPD Appointment", "OPD अपॉइंटमेंट बुक करें")}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={clinic.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-forest/25 bg-white px-5 text-sm font-semibold text-forest hover:bg-cream"
              >
                <Phone className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                <span>{clinic.phoneDisplay}</span>
              </a>
              <a
                href={whatsappLink(
                  "Hello Sanidhya Naturopathy Center, please share landmarks to reach Sector I, Jankipuram.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-full border border-forest/25 bg-white px-5 text-sm font-semibold text-forest hover:bg-cream"
              >
                {pick("Ask Landmarks on WhatsApp", "व्हाट्सएप पर लोकेशन पूछें")}
              </a>
              <Link
                to="/lucknow"
                className="rounded-full border border-beige bg-white px-4 py-2.5 text-xs font-semibold text-forest hover:bg-cream"
              >
                All 23 Lucknow Areas
              </Link>
              <Link
                to="/consultation-fees"
                className="rounded-full border border-beige bg-white px-4 py-2.5 text-xs font-semibold text-forest hover:bg-cream"
              >
                Consultation Fees
              </Link>
              <Link
                to="/facilities"
                className="rounded-full border border-beige bg-white px-4 py-2.5 text-xs font-semibold text-forest hover:bg-cream"
              >
                Clinic Facilities
              </Link>
            </div>

            <MedicalEditorialMeta
              publishedDate="2026-12-15"
              lastReviewedDate="2026-12-15"
              references={REFERENCES}
              contraindicationsEn="Sanidhya Naturopathy Center is an outpatient day-care clinic without emergency resuscitation facilities or overnight inpatient beds. For urgent trauma, chest pain, or acute emergencies, visit the nearest emergency hospital."
              contraindicationsHi="सानिध्य नैचुरोपैथी सेंटर एक OPD डे-केयर क्लिनिक है जहाँ आपातकालीन ICU या रात में भर्ती की सुविधा नहीं है। किसी भी गंभीर आपात स्थिति में तुरंत नज़दीकी अस्पताल जाएं।"
            />
          </div>
        </div>
      </article>
    </div>
  );
}
