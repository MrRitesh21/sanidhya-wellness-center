import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import practitionerPortrait from "@/assets/clinic-practitioner-portrait.webp";
import { clinic } from "@/lib/clinic";
import { useClinicData } from "@/lib/clinicSync";
import { DEFAULT_DOCTOR } from "@/lib/appointment";
import { Reveal, SectionHeading } from "./primitives";

const CONSULTATION_STANDARDS = [
  {
    title: "45 to 60 minute evaluations",
    desc: "Detailed review of medical reports, digestion, sleep, posture, and daily habits.",
  },
  {
    title: "Non-surgical musculoskeletal focus",
    desc: "Manual spinal alignment, acupressure, Sujok, hydrotherapy, and corrective movement.",
  },
  {
    title: "Transparent ₹600 OPD fee",
    desc: "Reserve a digital OPD token online with zero advance payment; pay at the clinic.",
  },
  {
    title: "DPDP Act 2023 consent",
    desc: "Patient intake records are collected with explicit consent and handled confidentially.",
  },
];

export function DoctorSpotlight() {
  const managedClinic = useClinicData();
  const doctorName = managedClinic.doctor_name || DEFAULT_DOCTOR.name;
  const specialty = managedClinic.specialization || DEFAULT_DOCTOR.specialty;
  const qualification = managedClinic.qualification || DEFAULT_DOCTOR.qualifications;
  const fee = managedClinic.consultation_fee || DEFAULT_DOCTOR.consultationFee;

  return (
    <section className="border-y border-beige bg-ivory py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-beige bg-cream">
              <img
                src={practitionerPortrait}
                alt={`${doctorName} at Sanidhya Naturopathy Center`}
                width={720}
                height={720}
                loading="lazy"
                decoding="async"
                className="aspect-square w-full object-cover object-center"
              />
            </div>
            <div className="mt-4 flex items-baseline justify-between border-t border-beige pt-3">
              <div>
                <p className="font-display text-xl font-semibold text-forest">{doctorName}</p>
                <p className="text-xs font-medium text-muted-foreground">{qualification}</p>
              </div>
              <p className="text-sm font-bold text-forest tabular-nums">₹{fee} OPD</p>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <SectionHeading
              align="left"
              eyebrow={specialty}
              title={
                <>
                  Consultations led by <span className="italic text-gold-deep">{doctorName}</span>
                </>
              }
              description="Every consultation pairs physiological assessment with traditional naturopathic therapies tailored to your condition and daily routine."
            />

            <Reveal delay={0.1}>
              <div className="mt-8 grid gap-x-8 gap-y-5 border-t border-beige pt-6 sm:grid-cols-2">
                {CONSULTATION_STANDARDS.map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-sm font-semibold text-forest">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.16} className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/booking"
                preload="render"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
              >
                <span>Book OPD with {doctorName}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/doctor"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-forest/25 bg-white px-6 text-sm font-semibold text-forest transition-colors hover:bg-cream"
              >
                Doctor profile
              </Link>
              <a
                href={clinic.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-sm font-semibold text-forest transition-colors hover:text-gold-deep"
              >
                <Phone className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                <span>{clinic.phoneDisplay}</span>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
