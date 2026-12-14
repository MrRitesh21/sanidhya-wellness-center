import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, HeartHandshake, Leaf, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import practitionerPortrait from "@/assets/clinic-practitioner-portrait.webp";
import practitionerPortraitMobile from "@/assets/clinic-practitioner-portrait-mobile.webp";
import { clinic, whatsappLink } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";
import { useClinicData } from "@/lib/clinicSync";
import { DEFAULT_DOCTOR } from "@/lib/appointment";
import {
  buildBreadcrumbSchema,
  buildPageMeta,
  buildPhysicianSchema,
  buildWebPageSchema,
  getRequestOrigin,
  resolveAbsoluteUrl,
} from "@/lib/seo";
import { MedicalEditorialMeta } from "@/components/site/MedicalEditorialMeta";
import { ParallaxFrame, Reveal } from "@/components/site/primitives";

const PAGE_TITLE = "Dr. Kamal Kishore | Naturopathy Specialist in Jankipuram, Lucknow";
const PAGE_DESCRIPTION =
  "Meet Dr. Kamal Kishore at Sanidhya Naturopathy Center, Jankipuram, Lucknow. 45–60 minute constitutional consultations (₹600 OPD fee paid at clinic) with instant digital OPD token booking.";

export const Route = createFileRoute("/doctor")({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    return buildPageMeta({
      origin,
      pathname: "/doctor",
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      type: "profile",
      keywords:
        "Dr Kamal Kishore Lucknow, Dr Kamal Lucknow, Naturopath Jankipuram Lucknow, Sanidhya Naturopathy Center doctor, OPD consultation Lucknow",
      schemas: [
        buildBreadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Doctor", path: "/doctor" },
        ]),
        buildWebPageSchema({
          origin,
          pathname: "/doctor",
          name: PAGE_TITLE,
          description: PAGE_DESCRIPTION,
          lastReviewed: "2026-12-15",
          includeReviewer: true,
        }),
        {
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "@id": `${resolveAbsoluteUrl(origin, "/doctor")}#profile`,
          url: resolveAbsoluteUrl(origin, "/doctor"),
          name: PAGE_TITLE,
          mainEntity: buildPhysicianSchema(origin, { includeContext: false }),
        },
      ],
    });
  },
  component: DoctorPage,
});

const CARE_PRACTICES = [
  {
    icon: HeartHandshake,
    title: "Start with your medical history",
    description:
      "Bring existing reports and share your symptoms, sleep quality, and daily schedule in detail.",
  },
  {
    icon: Leaf,
    title: "Review non-surgical options",
    description:
      "Discuss diet changes, hydrotherapy, mud therapy, acupressure, Sujok, or corrective yoga tailored to your case.",
  },
  {
    icon: MessageCircle,
    title: "Direct follow-up",
    description:
      "Confirm questions before or after visiting by calling the clinic desk or sending a WhatsApp message.",
  },
];

function DoctorPage() {
  const { pick } = useLanguage();
  const managedClinic = useClinicData();
  const doctorName = managedClinic.doctor_name || DEFAULT_DOCTOR.name;
  const specialty = managedClinic.specialization || DEFAULT_DOCTOR.specialty;
  const qualification = managedClinic.qualification || DEFAULT_DOCTOR.qualifications;
  const fee = managedClinic.consultation_fee || DEFAULT_DOCTOR.consultationFee;

  return (
    <div className="pt-20 sm:pt-24">
      <section className="border-b border-beige bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-muted-foreground">
            <Link to="/" className="hover:text-forest">
              {pick("Home", "होम")}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-forest">{pick("Doctor", "चिकित्सक")}</span>
          </nav>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
                {pick(`Lead Practitioner · ${specialty}`, `प्रमुख चिकित्सक · प्राकृतिक चिकित्सा`)}
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-forest sm:text-5xl lg:text-6xl">
                {doctorName}
              </h1>
              <p className="mt-2 text-sm font-medium text-muted-foreground">{qualification}</p>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal/90 sm:text-lg">
                {pick(
                  "At Sanidhya Naturopathy Center in Sector I, Jankipuram, consultations run 45 to 60 minutes so your reports, posture, digestion, and daily habits are evaluated before starting any therapy.",
                  "सानिध्य नैचुरोपैथी सेंटर, सेक्टर I जानकीपुरम में प्रत्येक परामर्श 45 से 60 मिनट का होता है ताकि किसी भी थैरेपी से पहले आपकी रिपोर्ट, पोस्चर, पाचन और दिनचर्या को भली-भांति समझा जा सके।",
                )}
              </p>

              <dl className="mt-8 grid max-w-lg grid-cols-2 gap-6 border-y border-beige py-5">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {pick("OPD Consultation Fee", "OPD परामर्श शुल्क")}
                  </dt>
                  <dd className="mt-1 font-display text-3xl font-semibold text-forest tabular-nums">
                    ₹{fee}
                  </dd>
                  <dd className="text-xs text-muted-foreground">
                    {pick("Paid at clinic", "क्लिनिक पर देय")}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {pick("Consultation Mode", "परामर्श माध्यम")}
                  </dt>
                  <dd className="mt-1 font-display text-3xl font-semibold text-forest">
                    {pick("In-Clinic & Video", "क्लिनिक व वीडियो")}
                  </dd>
                  <dd className="text-xs text-muted-foreground">
                    {pick("Instant digital OPD token", "तुरंत डिजिटल OPD टोकन")}
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  to="/booking"
                  preload="render"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
                >
                  <span>{pick("Book OPD Appointment", "OPD अपॉइंटमेंट बुक करें")}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={clinic.phoneHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-forest/25 bg-white px-6 text-sm font-semibold text-forest transition-colors hover:bg-cream"
                >
                  <Phone className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                  <span>{pick(`Call ${clinic.phoneDisplay}`, `कॉल ${clinic.phoneDisplay}`)}</span>
                </a>
                <a
                  href={whatsappLink(
                    `Hello Sanidhya Naturopathy Center, I would like to consult with ${doctorName}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 px-3 text-sm font-semibold text-forest underline decoration-forest/30 underline-offset-4 hover:text-gold-deep"
                >
                  WhatsApp enquiry
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                  <span>ClinicX OPD scheduling · DPDP Act 2023 consent</span>
                </span>
                <Link
                  to="/consultation-fees"
                  className="font-semibold text-forest underline decoration-beige underline-offset-4 hover:text-gold-deep"
                >
                  {pick("View ₹600 fee schedule", "₹600 परामर्श शुल्क विवरण")}
                </Link>
                <Link
                  to="/services"
                  className="font-semibold text-forest underline decoration-beige underline-offset-4 hover:text-gold-deep"
                >
                  {pick("Explore 23 therapies", "23 सेवाएं देखें")}
                </Link>
                <Link
                  to="/results"
                  className="font-semibold text-forest underline decoration-beige underline-offset-4 hover:text-gold-deep"
                >
                  {pick("Clinical results", "क्लिनिकल परिणाम")}
                </Link>
                <Link
                  to="/medical-disclaimer"
                  className="font-semibold text-forest underline decoration-beige underline-offset-4 hover:text-gold-deep"
                >
                  {pick("Medical disclaimer", "मेडिकल अस्वीकरण")}
                </Link>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5">
              <ParallaxFrame range={22} className="rounded-2xl border border-beige bg-cream">
                <img
                  src={practitionerPortrait}
                  srcSet={`${practitionerPortraitMobile} 480w, ${practitionerPortrait} 720w`}
                  sizes="(max-width: 1023px) 100vw, 40vw"
                  alt={`${doctorName} at Sanidhya Naturopathy Center in Jankipuram, Lucknow`}
                  width={720}
                  height={720}
                  fetchPriority="high"
                  loading="eager"
                  decoding="sync"
                  className="aspect-square w-full object-cover object-center"
                />
              </ParallaxFrame>
              <p className="mt-3 text-xs font-medium text-muted-foreground">
                Sanidhya Naturopathy Center · H-D/98, Sector I Main Road, Jankipuram, Lucknow
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
              Your Consultation
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-forest sm:text-4xl">
              How a consultation proceeds
            </h2>
          </div>

          <Reveal
            delay={0.08}
            className="mt-10 grid gap-8 border-t border-beige pt-8 sm:grid-cols-3"
          >
            {CARE_PRACTICES.map(({ icon: Icon, title, description }) => (
              <div key={title}>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage-soft text-forest">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-2xl font-semibold text-forest">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </div>
            ))}
          </Reveal>

          <MedicalEditorialMeta
            publishedDate="2026-12-15"
            lastReviewedDate="2026-12-15"
            contraindicationsEn="OPD naturopathy and lifestyle guidance at Sanidhya Naturopathy Center is complementary day-care support (no inpatient beds or emergency trauma care). Patients taking blood pressure, diabetes, or neurological prescriptions must continue regular medical supervision."
            contraindicationsHi="सानिध्य नैचुरोपैथी सेंटर में प्राकृतिक चिकित्सा और जीवनशैली परामर्श पूरक OPD डे-केयर सेवा है। बीपी, डायबिटीज़ या न्यूरोलॉजिकल दवाओं का सेवन कर रहे रोगी अपने नियमित चिकित्सक की देखरेख जारी रखें।"
            references={[
              {
                label: "CCRYN (Ministry of AYUSH, Government of India)",
                detail:
                  "Clinical Naturopathy & Yoga OPD consultation standards and non-invasive lifestyle therapy frameworks.",
              },
              {
                label: "ICMR-NIN",
                detail:
                  "Dietary Guidelines for Indians — balanced seasonal whole-food nutrition principles.",
              },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
