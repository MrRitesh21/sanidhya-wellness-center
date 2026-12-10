import { Link } from "@tanstack/react-router";
import { Accessibility, ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import aboutImg from "@/assets/about-clinic.webp";
import { clinic, fullAddress } from "@/lib/clinic";
import { Reveal, SectionHeading } from "./primitives";

const CLINIC_FACTS = [
  { icon: MapPin, label: "Location", value: "Sector I Main Road, Jankipuram, Lucknow" },
  { icon: Clock, label: "Clinic Hours", value: "Mon–Sat 10 AM–9:30 PM · Sun 10 AM–2 PM" },
  { icon: Accessibility, label: "Accessibility", value: "Wheelchair-accessible entrance and parking" },
  { icon: Phone, label: "Direct Desk", value: clinic.phoneDisplay },
];

export function About() {
  return (
    <section id="about" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-beige bg-ivory">
              <img
                src={aboutImg}
                alt="Consultation space with indoor plants at Sanidhya Naturopathy Center"
                width={960}
                height={1225}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover object-center"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <SectionHeading
              align="left"
              eyebrow="About the Clinic"
              title={
                <>
                  Natural care grounded in <span className="italic text-gold-deep">listening</span>
                </>
              }
            />
            <Reveal delay={0.08}>
              <p className="mt-5 text-base leading-relaxed text-charcoal/90 sm:text-lg">
                Sanidhya Naturopathy Center serves residents across Jankipuram, Aliganj, and greater
                Lucknow from a quiet ground-floor clinic in Janki Vihar Colony.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Every visit begins with your symptoms, sleep patterns, digestion, and daily
                schedule. From there, Dr. Kamal Kishore recommends diet adjustments and natural clinic
                therapies suited to your routine.
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <ul className="mt-8 grid gap-x-8 gap-y-5 border-t border-beige pt-6 sm:grid-cols-2">
                {CLINIC_FACTS.map(({ icon: Icon, label, value }) => (
                  <li key={label} className="flex items-start gap-3">
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {label}
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-forest">{value}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.16} className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
              >
                Read clinic philosophy
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-forest/25 bg-white px-6 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
              >
                Directions &amp; timings
              </Link>
            </Reveal>
            <p className="mt-4 text-xs text-muted-foreground">{fullAddress}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
