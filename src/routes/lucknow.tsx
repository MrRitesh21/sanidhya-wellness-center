import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Accessibility,
  ArrowRight,
  ArrowUpRight,
  Car,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  TrainFront,
  Video,
} from "lucide-react";
import { clinic, fullAddress, whatsappLink } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";
import {
  buildBreadcrumbSchema,
  buildPageMeta,
  buildWebPageSchema,
  getRequestOrigin,
} from "@/lib/seo";
import { Reveal, SectionHeading } from "@/components/site/primitives";

const CORRIDORS = [
  {
    zone: "North Lucknow Direct Clinic Belt",
    estimate: "5 to 15 minutes",
    icon: MapPin,
    areas: [
      "Jankipuram",
      "Jankipuram Extension",
      "Madiyaon",
      "Tedhi Pulia",
      "Kursi Road",
      "Sitapur Road",
      "IIM Road",
      "Aliganj",
      "Vikas Nagar",
    ],
    route:
      "Direct access via Sector I Main Road off Sitapur Road, Kursi Road, Tedhi Pulia Ring Road, and Engineering College Chauraha. IIM Road connects smoothly through Bhitauli Crossing.",
    transit:
      "Frequent e-rickshaws, auto-rickshaws, and city buses from Tedhi Pulia and Engineering College Chauraha.",
  },
  {
    zone: "Central & University Corridor",
    estimate: "15 to 25 minutes",
    icon: TrainFront,
    areas: ["Kapoorthala", "Nirala Nagar", "Mahanagar", "Hazratganj", "Aminabad", "Chowk"],
    route:
      "Take IT College Crossing toward Kapoorthala and Purania Flyover onto Sitapur Road / Engineering College Chauraha, then turn onto Sector I Main Road in Janki Vihar Colony.",
    transit:
      "Lucknow Metro Red Line to Vishwavidyalaya or IT College Station, followed by a short cab or auto ride north.",
  },
  {
    zone: "East Lucknow & Gomti Nagar",
    estimate: "20 to 30 minutes",
    icon: Car,
    areas: ["Indira Nagar", "Gomti Nagar", "Gomti Nagar Extension", "Vibhuti Khand"],
    route:
      "Travel north via Polytechnic Chauraha, Munshipulia, and Ring Road past Khurram Nagar and Tedhi Pulia toward Sector I, Jankipuram.",
    transit:
      "Munshipulia Metro Station (Red Line terminus) links directly via Ring Road toward Tedhi Pulia and Jankipuram.",
  },
  {
    zone: "South & West Lucknow (+ Video OPD)",
    estimate: "30 to 45 minutes · Online pre-consult available",
    icon: Video,
    areas: ["Ashiyana", "Alambagh", "Rajajipuram", "Sushant Golf City"],
    route:
      "Use Shaheed Path to Outer Ring Road / Kursi Road or take Lucknow Metro Red Line north from Alambagh/Transport Nagar to Munshipulia/IT College. Many south and west Lucknow patients start with an online ₹600 WhatsApp video consultation with Dr. Kamal Kishore before scheduling in-person therapy.",
    transit:
      "Book online for in-clinic OPD or WhatsApp video assessment with the same ₹600 clinic consultation fee.",
  },
] as const;

export const Route = createFileRoute("/lucknow")({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    return buildPageMeta({
      origin,
      pathname: "/lucknow",
      title: "Naturopathy Clinic in Lucknow | Directions from 23 Areas | Sanidhya",
      description:
        "Directions, travel corridors, parking, and online video OPD access to Sanidhya Naturopathy Center in Jankipuram, serving Aliganj, Vikas Nagar, Gomti Nagar, Indira Nagar, Hazratganj, and all Lucknow.",
      keywords:
        "Naturopathy centre in Lucknow, Naturopathy doctor near me Lucknow, Jankipuram Aliganj Vikas Nagar Mahanagar Indira Nagar Gomti Nagar Hazratganj naturopathy",
      schemas: [
        buildBreadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Lucknow Areas", path: "/lucknow" },
        ]),
        buildWebPageSchema({
          origin,
          pathname: "/lucknow",
          type: "MedicalWebPage",
          name: "Lucknow Area Directions & Patient Access Guide — Sanidhya Naturopathy Center",
          description:
            "Travel corridors, transit guidance, step-free access, and appointment booking for Lucknow patients visiting Dr. Kamal Kishore in Sector I, Jankipuram.",
          lastReviewed: "2026-12-15",
          includeReviewer: true,
        }),
      ],
    });
  },
  component: LucknowAreasPage,
});

function LucknowAreasPage() {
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
            <span className="text-forest">{pick("Lucknow Areas", "लखनऊ क्षेत्र")}</span>
          </nav>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
                {pick(
                  "One Clinic · Serving All Lucknow Corridors",
                  "एक क्लिनिक · पूरे लखनऊ के लिए सुगम सेवा",
                )}
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-forest sm:text-5xl lg:text-6xl">
                {pick("Reaching Sanidhya from", "लखनऊ के किसी भी क्षेत्र से")}{" "}
                <span className="italic text-gold-deep">
                  {pick("anywhere in Lucknow", "सानिध्य क्लिनिक पहुँचें")}
                </span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {pick(
                  "Sanidhya Naturopathy Center operates from one dedicated ground-floor facility at H-D/98, Sector I Main Road, Jankipuram, with in-clinic therapy suites and video consultations across Lucknow.",
                  "सानिध्य नैचुरोपैथी सेंटर H-D/98, सेक्टर I मेन रोड, जानकीपुरम में भूतल पर स्थित है, जहाँ इन-क्लिनिक थैरेपी व वीडियो परामर्श उपलब्ध है।",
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
              <span>Book OPD or Video Consult</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={clinic.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-forest/25 bg-white px-5 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
            >
              <span>Open Google Maps Directions</span>
              <ArrowUpRight className="h-4 w-4 text-gold-deep" aria-hidden="true" />
            </a>
            <a
              href={clinic.phoneHref}
              className="inline-flex min-h-[46px] items-center gap-2 px-3 text-sm font-semibold text-forest underline decoration-forest/30 underline-offset-4 hover:text-gold-deep"
            >
              <Phone className="h-4 w-4 text-gold-deep" aria-hidden="true" />
              <span>Call {clinic.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Four Travel Corridors Across Lucknow */}
      <section className="bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            align="left"
            eyebrow="Route & Travel Guide"
            title={
              <>
                Directions from <span className="italic text-gold-deep">23 Lucknow localities</span>
              </>
            }
            description="Practical road and Metro routes to H-D/98, Sector I Main Road, Janki Vihar Colony, Jankipuram, Lucknow 226021."
          />

          <Reveal delay={0.08} className="mt-12 grid gap-6 lg:grid-cols-2">
            {CORRIDORS.map((corridor) => {
              const Icon = corridor.icon;
              return (
                <article
                  key={corridor.zone}
                  className="flex flex-col justify-between rounded-2xl border border-beige bg-white p-6 sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 border-b border-beige pb-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-beige bg-cream text-forest">
                          <Icon className="h-5 w-5 text-gold-deep" aria-hidden="true" />
                        </span>
                        <h3 className="font-display text-2xl font-semibold text-forest">
                          {corridor.zone}
                        </h3>
                      </div>
                      <span className="shrink-0 rounded-full border border-beige bg-ivory px-3 py-1 text-xs font-semibold text-forest">
                        {corridor.estimate}
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {corridor.areas.map((area) => (
                        <span
                          key={area}
                          className="rounded-full border border-beige bg-ivory px-3 py-1 text-xs font-medium text-charcoal"
                        >
                          {area}
                        </span>
                      ))}
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-charcoal">
                      <strong className="text-forest">Road route: </strong>
                      {corridor.route}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      <strong className="text-forest">Transit note: </strong>
                      {corridor.transit}
                    </p>
                  </div>
                </article>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* Focused Treatment Guides Hub */}
      <section className="border-y border-beige bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            align="left"
            eyebrow="Specialized Treatment Guides"
            title={
              <>
                Explore care protocols by{" "}
                <span className="italic text-gold-deep">health concern</span>
              </>
            }
            description="Detailed pages explaining clinic methods, session formats, and what reports to bring for your evaluation with Dr. Kamal Kishore."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              to="/treatments/naturopathy"
              className="group flex flex-col justify-between rounded-2xl border border-beige bg-white p-6 transition-colors hover:border-forest/40"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                  Core Naturopathy OPD
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-forest group-hover:text-gold-deep">
                  Naturopathy &amp; Panchamahabhuta Consultation
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  45–60 minute constitutional assessment (₹600 OPD) with Dr. Kamal Kishore.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
                <span>Read naturopathy guide</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>

            <Link
              to="/treatments/spine-back-pain"
              className="group flex flex-col justify-between rounded-2xl border border-beige bg-white p-6 transition-colors hover:border-forest/40"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                  Musculoskeletal &amp; Spine
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-forest group-hover:text-gold-deep">
                  Spine, Slip Disc, Sciatica &amp; Cervical Care
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Acupressure, Sujok reflex work, spinal hydrotherapy, steam baths, and posture
                  plans.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
                <span>Read spine care guide</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>

            <Link
              to="/treatments/gut-metabolic-care"
              className="group flex flex-col justify-between rounded-2xl border border-beige bg-white p-6 transition-colors hover:border-forest/40"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                  Digestion &amp; Metabolic Habits
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-forest group-hover:text-gold-deep">
                  Digestive Care, Blood Sugar &amp; BP Support
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Meal timing, abdominal mud therapy, hip baths, and breathwork routines.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
                <span>Read metabolic guide</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>

            <Link
              to="/treatments/hydrotherapy-mud-therapy"
              className="group flex flex-col justify-between rounded-2xl border border-beige bg-white p-6 transition-colors hover:border-forest/40"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                  Water, Clay &amp; Steam
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-forest group-hover:text-gold-deep">
                  Hydrotherapy, Mud Therapy &amp; Herbal Steam
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Hip baths, spinal sprays, solar clay packs, and wooden herbal steam sessions.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
                <span>Read hydro &amp; mud guide</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>

            <Link
              to="/treatments/acupressure-sujok-lucknow"
              className="group flex flex-col justify-between rounded-2xl border border-beige bg-white p-6 transition-colors hover:border-forest/40"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                  Point &amp; Reflex Therapy
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-forest group-hover:text-gold-deep">
                  Acupressure &amp; Sujok Correspondence Therapy
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Needle-free meridian pressure and hand/foot correspondence therapy for pain &amp;
                  tingling.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
                <span>Read acupressure guide</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>

            <Link
              to="/treatments/yoga-reiki-lucknow"
              className="group flex flex-col justify-between rounded-2xl border border-beige bg-white p-6 transition-colors hover:border-forest/40"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                  Movement &amp; Certification
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-forest group-hover:text-gold-deep">
                  Therapeutic Yoga, Yoga Nidra &amp; Usui Reiki
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Guided asana practice, sleep relaxation, and Reiki Level I &amp; II courses.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
                <span>Read yoga &amp; Reiki guide</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>

            <Link
              to="/treatments/reiki-healing-lucknow"
              className="group flex flex-col justify-between rounded-2xl border border-beige bg-white p-6 transition-colors hover:border-forest/40"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                  Usui Reiki &amp; Energy Care
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-forest group-hover:text-gold-deep">
                  Usui Reiki Healing &amp; Level I–II Courses
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Private clothed Reiki sessions and traditional attunement workshops in Jankipuram.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
                <span>Read Reiki guide</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>

            <Link
              to="/treatments/diet-nutrition"
              className="group flex flex-col justify-between rounded-2xl border border-beige bg-white p-6 transition-colors hover:border-forest/40"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                  Kitchen-Practical Nutrition
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-forest group-hover:text-gold-deep">
                  Satvik Diet &amp; Seasonal Nutrition Plans
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Digestible Indian home meal timing without crash diets or packaged powders.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
                <span>Read nutrition guide</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>

            <Link
              to="/health-guides/visiting-sanidhya-jankipuram-guide"
              className="group flex flex-col justify-between rounded-2xl border border-beige bg-white p-6 transition-colors hover:border-forest/40"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                  First-Visit Checklist
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-forest group-hover:text-gold-deep">
                  Visiting Sanidhya in Jankipuram: Patient Guide
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Reports to bring, OPD token workflow, ground-floor access, and parking details.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
                <span>Read visitor guide</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </div>

          <aside
            lang="hi"
            aria-label="लखनऊ क्षेत्रों से क्लिनिक पहुँच का संक्षिप्त विवरण"
            className="mt-10 rounded-2xl border border-beige bg-white p-6 sm:p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-deep">
              लखनऊ क्षेत्रों से क्लिनिक पहुँच (संक्षिप्त सारांश)
            </p>
            <p className="mt-2 text-sm leading-relaxed text-charcoal sm:text-base">
              सानिध्य नैचुरोपैथी सेंटर (H-D/98, सेक्टर I मेन रोड, जानकी विहार कॉलोनी, जानकीपुरम,
              लखनऊ 226021) जानकीपुरम एक्सटेंशन, मड़ियांव, टेढ़ी पुलिया, कुर्सी रोड, सीतापुर रोड,
              अलीगंज और विकास नगर से 5–15 मिनट की दूरी पर स्थित है। इंदिरा नगर, गोमती नगर, महानगर,
              हज़रतगंज, आशियाना व आलमबाग के रोगी रिंग रोड, लखनऊ मेट्रो (मुंशीपुलिया / आईटी कॉलेज)
              अथवा ₹600 ऑनलाइन वीडियो OPD परामर्श द्वारा डॉ. कमल किशोर से जुड़ सकते हैं।
            </p>
          </aside>
        </div>
      </section>

      {/* Clinic Accessibility & Verified NAP Summary */}
      <section className="bg-forest py-16 text-ivory">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Verified Clinic Location
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-ivory">
                Sanidhya Naturopathy Center
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ivory/85">{fullAddress}</p>
              <ul className="mt-4 space-y-2 text-xs text-ivory/80">
                <li className="flex items-center gap-2">
                  <Accessibility className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>Step-free ground floor entrance &amp; visitor parking</span>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>Mon–Sat 10:00 AM–9:30 PM · Sun 10:00 AM–2:00 PM</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col justify-center gap-3">
              <Link
                to="/booking"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-ivory px-6 text-sm font-semibold text-forest-deep transition-colors hover:bg-cream"
              >
                <span>Reserve ₹600 OPD Slot Online</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappLink(
                  "Hello Sanidhya Naturopathy Center, I need directions or want to schedule a clinic/video consultation.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-ivory/30 px-6 text-sm font-semibold text-ivory transition-colors hover:bg-ivory/10"
              >
                <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Ask Directions on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
