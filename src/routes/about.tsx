import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Accessibility,
  ArrowRight,
  Award,
  CheckCircle2,
  Droplets,
  Flame,
  MapPin,
  Mountain,
  Phone,
  Sparkles,
  Sun,
  Wind,
} from "lucide-react";
import aboutImg from "@/assets/about-clinic.webp";
import aboutImgMobile from "@/assets/about-clinic-mobile.webp";
import approachImg from "@/assets/approach-detail.webp";
import approachImgMobile from "@/assets/approach-detail-mobile.webp";
import { useLanguage } from "@/lib/i18n";
import { clinic, fullAddress, whatsappLink } from "@/lib/clinic";
import {
  buildBreadcrumbSchema,
  buildPageMeta,
  buildWebPageSchema,
  getRequestOrigin,
} from "@/lib/seo";
import { ParallaxFrame, Reveal, SectionHeading } from "@/components/site/primitives";

export const Route = createFileRoute("/about")({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    return buildPageMeta({
      origin,
      pathname: "/about",
      title: "About Sanidhya Naturopathy Center | Jankipuram, Lucknow",
      description:
        "Learn about Sanidhya Naturopathy Center in Sector I, Jankipuram, Lucknow: the Panchamahabhuta framework, ground-floor therapy suites, and accessible natural healthcare.",
      keywords:
        "About Sanidhya Naturopathy Center, Naturopathy clinic Jankipuram, Panchamahabhuta Lucknow, Natural medicine Jankipuram",
      schemas: [
        buildBreadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]),
        buildWebPageSchema({
          origin,
          pathname: "/about",
          type: "AboutPage",
          name: "About Sanidhya Naturopathy Center",
          description:
            "Clinic philosophy, Panchamahabhuta principles, and accessible naturopathy facilities in Jankipuram, Lucknow.",
        }),
      ],
    });
  },
  component: AboutPage,
});

const ELEMENTS = [
  {
    icon: Mountain,
    name: "Prithvi (Earth)",
    role: "Nutrition & Mud Applications",
    description:
      "Solar-prepared clay packs and whole seasonal food choices that support skin cooling, digestion, and structural vitality.",
  },
  {
    icon: Droplets,
    name: "Jal (Water)",
    role: "Hydrotherapy & Circulation",
    description:
      "Alternating temperature hip baths, spinal sprays, and cold-warm compresses that stimulate microcirculation.",
  },
  {
    icon: Flame,
    name: "Agni (Fire)",
    role: "Digestion & Thermal Balance",
    description: "Herbal steam baths and regular meal timings aligned with daily digestion.",
  },
  {
    icon: Wind,
    name: "Vayu (Air)",
    role: "Pranayama & Mobility",
    description:
      "Guided breathing practices and gentle joint movement to ease muscular stiffness and nervous tension.",
  },
  {
    icon: Sun,
    name: "Akash (Space)",
    role: "Rest & Mental Recovery",
    description:
      "Yoga Nidra, guided stillness, and restorative sleep routines that give the nervous system room to recover.",
  },
];

const CARE_STANDARDS = [
  {
    title: "Consultation before treatment",
    desc: "Every visit starts with an evaluation of sleep, digestion, daily schedule, and existing medical reports.",
  },
  {
    title: "Address underlying habits",
    desc: "Rather than relying only on symptom suppression, sessions look at posture, meal timing, stress, and mobility.",
  },
  {
    title: "Non-invasive modalities",
    desc: "Clinic care uses diet adjustments, hydrotherapy, mud therapy, steam baths, acupressure, Sujok, and yoga.",
  },
  {
    title: "Practical home routines",
    desc: "Patients receive daily Dinacharya habits tailored to ordinary Indian households and working schedules.",
  },
];

const FACILITY_ITEMS = [
  {
    icon: Accessibility,
    title: "Step-free access",
    desc: "Ground-floor entrance on Sector I Main Road with wheelchair access and visitor parking.",
  },
  {
    icon: MapPin,
    title: "Jankipuram location",
    desc: "Reached in 10 to 12 minutes from Engineering College Chauraha and Tedhi Pulia.",
  },
  {
    icon: Sparkles,
    title: "Dedicated therapy rooms",
    desc: "Private suites for hydrotherapy, mud packs, herbal steam chambers, and yoga instruction.",
  },
  {
    icon: Award,
    title: "Usui Reiki training",
    desc: "Level I and Level II certificate workshops taught alongside clinic consultations.",
  },
];

function AboutPage() {
  const { pick } = useLanguage();
  return (
    <div className="pt-20 sm:pt-24">
      {/* Architectural Subpage Header */}
      <section className="border-b border-beige bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-muted-foreground">
            <Link to="/" className="hover:text-forest">
              {pick("Home", "होम")}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-forest">{pick("About", "हमारे बारे में")}</span>
          </nav>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
                {pick("About Sanidhya Naturopathy Center", "सानिध्य नैचुरोपैथी सेंटर का परिचय")}
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-forest sm:text-5xl lg:text-6xl">
                {pick("Naturopathy rooted in", "दैनिक जीवनशैली पर आधारित")}{" "}
                <span className="italic text-gold-deep">
                  {pick("daily rhythm", "प्राकृतिक चिकित्सा")}
                </span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {pick(
                  "Established in Sector I, Jankipuram, Lucknow to provide direct naturopathic consultations, traditional therapies, and practical health guidance.",
                  "सेक्टर I, जानकीपुरम, लखनऊ में प्राकृतिक चिकित्सा परामर्श, पारंपरिक थैरेपी व व्यावहारिक स्वास्थ्य मार्गदर्शन हेतु स्थापित।",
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
              <span>{pick("Book OPD Appointment", "OPD अपॉइंटमेंट बुक करें")}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/services"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-forest/25 bg-white px-6 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
            >
              {pick("View 23 services", "सभी 23 सेवाएं देखें")}
            </Link>
            <Link
              to="/doctor"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-forest/25 bg-white px-6 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
            >
              {pick("Meet Dr. Kamal Kishore", "डॉ. कमल किशोर से मिलें")}
            </Link>
            <Link
              to="/facilities"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-forest/25 bg-white px-6 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
            >
              {pick("Clinic Facilities", "क्लिनिक सुविधाएं")}
            </Link>
          </div>
        </div>
      </section>

      {/* Philosophy & Routine */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <ParallaxFrame range={24} className="rounded-2xl border border-beige bg-cream">
                <img
                  src={aboutImg}
                  srcSet={`${aboutImgMobile} 540w, ${aboutImg} 960w`}
                  sizes="(max-width: 1023px) 100vw, 40vw"
                  alt="Consultation space at Sanidhya Naturopathy Center in Jankipuram"
                  width={960}
                  height={1225}
                  fetchPriority="high"
                  loading="eager"
                  decoding="sync"
                  className="aspect-[4/5] w-full object-cover"
                />
              </ParallaxFrame>
            </div>

            <div className="lg:col-span-7">
              <SectionHeading
                align="left"
                eyebrow="Philosophy"
                title={
                  <>
                    Supporting the body&apos;s{" "}
                    <span className="italic text-gold-deep">self-repair</span>
                  </>
                }
              />
              <Reveal delay={0.08}>
                <p className="mt-5 text-base leading-relaxed text-charcoal/90 sm:text-lg">
                  Naturopathy starts from a straightforward clinical observation: digestion, sleep,
                  posture, and stress shape how the body recovers from pain and fatigue.
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  Long desk hours, irregular meals, and chronic tension gradually erode physical
                  balance. At Sanidhya, consultations focus on restoring workable daily habits
                  alongside targeted non-surgical clinic therapies.
                </p>
              </Reveal>

              <Reveal delay={0.14}>
                <ul className="mt-8 space-y-3 border-t border-beige pt-6">
                  {[
                    "45 to 60 minute one-on-one consultations with Dr. Kamal Kishore",
                    "Guidance on seasonal Indian home diets and meal timings",
                    "Breathing and posture practices to reduce musculoskeletal strain",
                    "Adult and pediatric support in private clinic rooms",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-charcoal sm:text-base"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Panchamahabhuta */}
      <section className="border-y border-beige bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            align="left"
            eyebrow="Panchamahabhuta"
            title={
              <>
                Five natural elements in{" "}
                <span className="italic text-gold-deep">clinical practice</span>
              </>
            }
            description="Traditional Indian naturopathy organizes diet, water, heat, breath, and rest around five physical elements."
          />

          <Reveal delay={0.08} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ELEMENTS.map((elem) => {
              const Icon = elem.icon;
              return (
                <article key={elem.name} className="rounded-2xl border border-beige bg-white p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-soft text-forest">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-forest">
                        {elem.name}
                      </h3>
                      <p className="text-xs font-semibold text-gold-deep">{elem.role}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {elem.description}
                  </p>
                </article>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* Standards Band */}
      <section className="bg-forest py-20 text-ivory sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            tone="light"
            align="left"
            eyebrow="Clinic Standards"
            title={
              <>
                How consultations are <span className="italic text-gold">structured</span>
              </>
            }
          />
          <Reveal
            delay={0.08}
            className="mt-12 grid gap-8 border-t border-ivory/15 pt-10 sm:grid-cols-2 lg:grid-cols-4"
          >
            {CARE_STANDARDS.map((item, i) => (
              <div key={item.title}>
                <p className="font-display text-3xl font-semibold text-gold">0{i + 1}</p>
                <h3 className="mt-3 font-display text-xl font-semibold text-ivory">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/80">{item.desc}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Center Environment & Accessibility */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <SectionHeading
                align="left"
                eyebrow="Our Facilities"
                title={
                  <>
                    Sanidhya clinic in <span className="italic text-gold-deep">Jankipuram</span>
                  </>
                }
              />
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Our Sector I Main Road clinic provides quiet private consultation rooms and
                dedicated suites for water, mud, steam, acupressure, and yoga sessions.
              </p>

              <div className="mt-8 grid gap-x-8 gap-y-6 border-t border-beige pt-7 sm:grid-cols-2">
                {FACILITY_ITEMS.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-3">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
                    <div>
                      <h3 className="text-sm font-semibold text-forest">{title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/facilities"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-forest/25 bg-white px-5 text-sm font-semibold text-forest transition-colors hover:bg-cream"
                >
                  {pick("Explore facilities & suites", "थैरेपी कक्ष व सुविधाएं देखें")}
                </Link>
                <Link
                  to="/doctor"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-forest/25 bg-white px-5 text-sm font-semibold text-forest transition-colors hover:bg-cream"
                >
                  {pick("Dr. Kamal Kishore profile", "डॉ. कमल किशोर प्रोफ़ाइल")}
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-forest/25 bg-white px-5 text-sm font-semibold text-forest transition-colors hover:bg-cream"
                >
                  Location &amp; directions
                </Link>
                <a
                  href={clinic.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-forest/25 bg-white px-5 text-sm font-semibold text-forest transition-colors hover:bg-cream"
                >
                  <Phone className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                  <span>{clinic.phoneDisplay}</span>
                </a>
                <a
                  href={whatsappLink(
                    "Hello Sanidhya Naturopathy Center, I would like to know more about the clinic.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
                >
                  WhatsApp Clinic
                </a>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                {fullAddress} ·{" "}
                <Link
                  to="/medical-disclaimer"
                  className="font-semibold text-forest underline decoration-beige underline-offset-4 hover:text-gold-deep"
                >
                  {pick("Read Medical Disclaimer", "मेडिकल अस्वीकरण पढ़ें")}
                </Link>
              </p>
            </div>

            <Reveal className="lg:col-span-5">
              <ParallaxFrame range={24} className="rounded-2xl border border-beige bg-cream">
                <img
                  src={approachImg}
                  srcSet={`${approachImgMobile} 600w, ${approachImg} 960w`}
                  sizes="(max-width: 1023px) 100vw, 40vw"
                  alt="Herbal infusion and consultation setting at Sanidhya Naturopathy Center"
                  width={960}
                  height={1141}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[5/6] w-full object-cover"
                />
              </ParallaxFrame>
              <div className="mt-4 flex items-center justify-between border-t border-beige pt-3 text-sm">
                <span className="font-semibold text-forest">
                  Verified Google Rating: {clinic.rating} / 5.0
                </span>
                <span className="text-xs text-muted-foreground">{clinic.reviewCount} reviews</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
