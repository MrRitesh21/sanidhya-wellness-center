import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  HeartPulse,
  MessageCircle,
  Phone,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { clinic, whatsappLink } from "@/lib/clinic";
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
import { ClinicalCases } from "@/components/site/ClinicalCases";

export const Route = createFileRoute("/results")({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    return buildPageMeta({
      origin,
      pathname: "/results",
      title: "Clinical Results & Case Documentation | Sanidhya Naturopathy Center Lucknow",
      description:
        "Photographic clinical documentation from Sanidhya Naturopathy Center, Jankipuram, Lucknow covering scoliosis spine alignment, varicose veins, pediatric clubfoot, trauma recovery, and strabismus.",
      keywords:
        "Sanidhya clinical results, Scoliosis before after Lucknow, Varicose veins natural care Lucknow, Pediatric clubfoot CTEV Lucknow, Strabismus squint therapy",
      schemas: [
        buildBreadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Results", path: "/results" },
        ]),
        buildWebPageSchema({
          origin,
          pathname: "/results",
          type: "CollectionPage",
          name: "Documented Clinical Cases at Sanidhya Naturopathy Center",
          description:
            "Before-and-after photographic clinical records treated with non-surgical naturopathy in Jankipuram, Lucknow.",
          lastReviewed: "2026-12-15",
          includeReviewer: true,
        }),
        buildFaqSchema(RESULTS_FAQS.map((faq) => ({ question: faq.q, answer: faq.a }))),
      ],
    });
  },
  component: ResultsPage,
});

const CLINICAL_PILLARS = [
  {
    icon: Stethoscope,
    title: "Practitioner-supervised",
    desc: "Every case was evaluated and treated directly by Dr. Kamal Kishore at our Jankipuram clinic.",
  },
  {
    icon: HeartPulse,
    title: "Non-surgical modalities",
    desc: "Manual spinal alignment, acupressure, Sujok, hydrotherapy, and therapeutic exercise.",
  },
  {
    icon: ShieldCheck,
    title: "Unretouched clinic photos",
    desc: "Photographs show real patients taken with informed consent without cosmetic edits.",
  },
  {
    icon: Activity,
    title: "Functional recovery focus",
    desc: "Protocols target posture, microcirculation, nerve mobility, and tissue healing.",
  },
];

const RESULTS_FAQS = [
  {
    q: "How soon do patients notice visible improvement?",
    a: "Acute trauma and vascular cases can show rapid visible improvement, such as our documented 15-day spider vein case. Chronic musculoskeletal conditions like scoliosis or clubfoot progress gradually over structured clinic sessions and guided home exercises.",
  },
  {
    q: "Can functional or sciatic scoliosis improve without surgery?",
    a: "In functional and sciatic scoliosis, severe paraspinal muscle spasm and pelvic tilt pull the spine off its vertical axis. Manual spinal mobilization, Sujok reflex therapy, and corrective asanas help release spasm and restore posture.",
  },
  {
    q: "Are pediatric therapies gentle for young children?",
    a: "Yes. Pediatric protocols for clubfoot (CTEV) and strabismus use gentle passive joint mobilization, soft-tissue release, and reflexology without surgical trauma.",
  },
  {
    q: "How do I get my case evaluated by Dr. Kamal Kishore?",
    a: "Book an in-clinic OPD consultation on our booking page or contact the clinic on WhatsApp or +91 94150 26684 with your reports.",
  },
];

function ResultsPage() {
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
            <span className="text-forest">{pick("Results", "क्लिनिकल परिणाम")}</span>
          </nav>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
                {pick("Clinical Case Documentation", "प्रलेखित क्लिनिकल केस रिकॉर्ड")}
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-forest sm:text-5xl lg:text-6xl">
                {pick("Documented patient", "रोगियों के वास्तविक")}{" "}
                <span className="italic text-gold-deep">
                  {pick("case records", "सुधार परिणाम")}
                </span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {pick(
                  "Photographic records from Sanidhya Naturopathy Center, Jankipuram covering spine alignment, vascular recovery, pediatric care, and tissue healing.",
                  "जानकीपुरम, लखनऊ में रीढ़ सुधार, वेरिकोज़ वेंस, बाल अस्थि देखभाल और चोट रिकवरी के प्रमाणित फोटो रिकॉर्ड।",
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
              <span>{pick("Book OPD Consultation", "OPD परामर्श बुक करें")}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={whatsappLink(
                "Hello Sanidhya Naturopathy Center, I saw your clinical cases and would like to consult the doctor.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-forest/25 bg-white px-6 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
            >
              <MessageCircle className="h-4 w-4 text-forest" aria-hidden="true" />
              <span>
                {pick("Discuss your reports on WhatsApp", "व्हाट्सएप पर रिपोर्ट साझा करें")}
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-beige bg-ivory py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal delay={0.08} className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {CLINICAL_PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-soft text-forest">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-sm font-semibold text-forest">{p.title}</h2>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{p.desc}</p>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>

      <ClinicalCases />

      <section className="border-t border-beige bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <SectionHeading
            align="left"
            eyebrow="Clinical Questions"
            title={
              <>
                Questions about <span className="italic text-gold-deep">outcomes</span>
              </>
            }
          />

          <Reveal delay={0.08} className="mt-10 divide-y divide-beige border-y border-beige">
            {RESULTS_FAQS.map((faq) => (
              <div key={faq.q} className="py-6">
                <h3 className="font-display text-xl font-semibold text-forest sm:text-2xl">
                  {faq.q}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {faq.a}
                </p>
              </div>
            ))}
          </Reveal>

          <MedicalEditorialMeta
            publishedDate="2026-12-15"
            lastReviewedDate="2026-12-15"
            contraindicationsEn="Clinical photographs represent individual observational outcomes, not guaranteed results. Congenital orthopedic (CTEV) and pediatric ocular conditions (strabismus, eye trauma) require timely specialist evaluation alongside supportive care."
            contraindicationsHi="क्लिनिकल तस्वीरें व्यक्तिगत अवलोकन परिणाम हैं, निश्चित परिणाम की गारंटी नहीं। जन्मजात अस्थि रोग (CTEV) और बाल नेत्र स्थितियों (भेंगापन, नेत्र चोट) में समय पर विशेषज्ञ चिकित्सक की जांच आवश्यक है।"
            references={[
              {
                label: "CCRYN (Ministry of AYUSH, Government of India)",
                detail:
                  "Outpatient clinical documentation standards for complementary non-surgical naturopathy and physical rehabilitation.",
              },
            ]}
          />
        </div>
      </section>

      <section className="bg-forest py-20 text-ivory">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="font-display text-3xl font-semibold text-ivory sm:text-4xl">
            Schedule an in-person case evaluation
          </h2>
          <p className="mt-3 text-base text-ivory/85">
            Bring your diagnostic reports to discuss non-surgical options with Dr. Kamal Kishore.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/booking"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-gold px-7 text-sm font-semibold text-forest-deep transition-colors hover:bg-ivory"
            >
              <span>Book Clinic Appointment</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={clinic.phoneHref}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-ivory/30 px-6 text-sm font-semibold text-ivory transition-colors hover:bg-ivory/10"
            >
              <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Call {clinic.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
