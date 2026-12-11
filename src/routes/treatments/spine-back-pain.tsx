import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertCircle, ArrowRight, CheckCircle2, FileText, Phone, Stethoscope } from "lucide-react";
import { clinic, fullAddress, whatsappLink } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";
import { buildBreadcrumbSchema, buildPageMeta, getRequestOrigin } from "@/lib/seo";
import { Reveal } from "@/components/site/primitives";
import { ClinicalCases } from "@/components/site/ClinicalCases";

const PROTOCOLS = [
  {
    title: "Meridian Acupressure & Soft-Tissue Release",
    detail:
      "Manual thumb and finger pressure applied along paraspinal, cervical, and sciatic pathways to ease muscle guarding and spasm without forceful manipulation.",
  },
  {
    title: "Sujok Correspondence Therapy",
    detail:
      "Stimulation of mapped spine and joint reflex zones on the hands and feet using blunt diagnostic probes, micro-magnets, or seeds to support home continuity.",
  },
  {
    title: "Spinal Hydrotherapy & Herbal Steam",
    detail:
      "Warm and neutral spinal sprays, hip baths, and wooden chamber herbal steam sessions to improve peripheral circulation and soften lumbar stiffness.",
  },
  {
    title: "Guided Posture & Corrective Asana Drills",
    detail:
      "Progressive gentle flexion, stabilization movements, and sitting ergonomics built around desk hours, driving routines, or recovery limitations.",
  },
];

const CONCERNS = [
  "Cervical spondylosis & radiating neck/shoulder stiffness",
  "Lower back pain & acute paraspinal spasm",
  "Slip disc / lumbar disc bulge supportive management",
  "Sciatica nerve discomfort & leg tingling",
  "Functional or sciatic scoliosis postural shift",
  "Knee & ankle stiffness and mobility support",
];

export const Route = createFileRoute("/treatments/spine-back-pain")({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    return buildPageMeta({
      origin,
      pathname: "/treatments/spine-back-pain",
      title: "Back Pain, Slip Disc & Sciatica Care in Lucknow | Sanidhya",
      description:
        "Non-surgical naturopathic support for back pain, cervical spondylosis, slip disc, and sciatica with Dr. Kamal Kishore in Jankipuram, Lucknow using acupressure, Sujok, and hydrotherapy.",
      keywords:
        "back pain naturopathy Lucknow, slip disc non-surgical Lucknow, sciatica acupressure Jankipuram, cervical spondylosis natural treatment Lucknow",
      schemas: [
        buildBreadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Spine & Back Pain Care", path: "/treatments/spine-back-pain" },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          name: "Back Pain, Slip Disc, Sciatica & Cervical Naturopathy Care",
          description:
            "Conservative non-surgical naturopathic protocols evaluated by Dr. Kamal Kishore in Jankipuram, Lucknow.",
          lastReviewed: "2026-12-10",
        },
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Non-Surgical Spine, Back Pain & Sciatica Naturopathy Consultation",
          serviceType: "Spine and Musculoskeletal Naturopathy",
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
  component: SpineBackPainPage,
});

function SpineBackPainPage() {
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
            <Link to="/services" className="hover:text-forest">
              {pick("Services", "सेवाएं")}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-forest">{pick("Spine & Back Pain", "रीढ़ व कमर दर्द")}</span>
          </nav>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
                {pick("Musculoskeletal & Nerve Care · Jankipuram, Lucknow", "रीढ़ व स्नायु देखभाल · जानकीपुरम, लखनऊ")}
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-forest sm:text-5xl lg:text-6xl">
                {pick("Non-surgical care for", "बिना सर्जरी देखभाल —")}{" "}
                <span className="italic text-gold-deep">
                  {pick("spine, slip disc, and sciatica", "कमर दर्द, स्लिप डिस्क व साइटिका")}
                </span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {pick(
                  "Evaluated in person by Dr. Kamal Kishore (₹600 OPD fee). Protocols pair meridian acupressure, Sujok, hydrotherapy, and posture rehabilitation.",
                  "डॉ. कमल किशोर (₹600 OPD शुल्क) द्वारा प्रत्यक्ष जांच—एक्यूप्रेशर, सुजोक, जल चिकित्सा व पोस्चर सुधार के साथ।",
                )}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/booking"
              search={{ reason: "Back Pain / Slip Disc / Sciatica" }}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
            >
              <span>{pick("Book Spine OPD Evaluation", "स्पाइन OPD परामर्श बुक करें")}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={clinic.phoneHref}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-forest/25 bg-white px-5 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
            >
              <Phone className="h-4 w-4 text-gold-deep" aria-hidden="true" />
              <span>Call {clinic.phoneDisplay}</span>
            </a>
            <a
              href={whatsappLink(
                "Hello Sanidhya Naturopathy Center, I want to consult Dr. Kamal Kishore regarding back pain / sciatica / cervical issues.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center px-3 text-sm font-semibold text-forest underline decoration-forest/30 underline-offset-4 hover:text-gold-deep"
            >
              Share MRI/report query on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
                Clinical Protocol
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-forest sm:text-4xl">
                Four-part clinic &amp; home approach
              </h2>
              <div className="mt-8 divide-y divide-beige border-t border-beige">
                {PROTOCOLS.map((item) => (
                  <div key={item.title} className="py-5">
                    <h3 className="font-display text-2xl font-semibold text-forest">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-beige bg-white p-6 sm:p-7">
                <div className="flex items-center gap-2.5 text-forest">
                  <Stethoscope className="h-5 w-5 text-gold-deep" aria-hidden="true" />
                  <h2 className="font-display text-2xl font-semibold">Conditions Seen at OPD</h2>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {CONCERNS.map((c) => (
                    <li key={c} className="flex items-start gap-2.5 text-sm text-charcoal">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                        aria-hidden="true"
                      />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-beige bg-cream p-6">
                <div className="flex items-center gap-2.5 text-forest">
                  <FileText className="h-5 w-5 text-gold-deep" aria-hidden="true" />
                  <h3 className="font-display text-xl font-semibold">What to bring</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Bring any prior X-ray, MRI films/reports, orthopaedic notes, and current
                  prescription list so Dr. Kamal Kishore can assess red-flag exclusions before
                  starting physical therapy.
                </p>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-gold-deep/25 bg-white p-5">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-charcoal">
                  <strong className="font-semibold text-forest">Red-Flag Advisory: </strong>
                  Progressive leg weakness, loss of bladder or bowel control, fever, or recent
                  high-impact spinal trauma requires urgent emergency hospital evaluation rather than
                  outpatient naturopathy.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ClinicalCases compact />

      <section className="border-t border-beige bg-cream py-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
              Travelling across Lucknow?
            </p>
            <p className="mt-1 text-sm text-charcoal">
              Ground-floor step-free access off Sector I Main Road, Jankipuram with visitor parking.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/lucknow"
              className="inline-flex min-h-[44px] items-center rounded-full border border-forest/25 bg-white px-5 text-xs font-semibold text-forest hover:bg-ivory"
            >
              View directions from 23 Lucknow areas
            </Link>
            <Link
              to="/services"
              className="inline-flex min-h-[44px] items-center rounded-full border border-forest/25 bg-white px-5 text-xs font-semibold text-forest hover:bg-ivory"
            >
              Browse all 23 therapies
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
