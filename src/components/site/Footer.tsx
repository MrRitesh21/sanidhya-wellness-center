import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Accessibility,
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { clinic, fullAddress, whatsappLink } from "@/lib/clinic";
import { Logo } from "./Header";
import { EASE } from "./primitives";

const FOOTER_THERAPIES = [
  "Naturopathy Consultation",
  "Hydrotherapy",
  "Mud Therapy",
  "Herbal Steam Bath",
  "Acupressure & Sujok",
  "Regular Yoga & Yoga Nidra",
  "Diet & Lifestyle Guidance",
  "Usui Reiki Level I & II Courses",
];

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <>
      <footer className="bg-forest-deep text-ivory border-t border-ivory/10">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Column 1: Clinic Identity & Verified NAP */}
            <div className="lg:col-span-5">
              <Logo tone="light" />
              <p className="mt-5 max-w-md text-sm leading-relaxed text-ivory/80">
                Naturopathy consultations, hydrotherapy, mud therapy, steam baths, acupressure,
                Sujok, yoga, and Reiki courses in Jankipuram, Lucknow.
              </p>

              <div className="mt-6 space-y-3 text-sm text-ivory/85">
                <a
                  href={clinic.phoneHref}
                  className="flex items-center gap-3 font-semibold text-ivory transition-colors hover:text-gold"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>{clinic.phoneDisplay}</span>
                </a>

                <a
                  href={whatsappLink(
                    "Hello Sanidhya Naturopathy Center, I would like to enquire about treatments and consultations.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 font-medium text-ivory/90 transition-colors hover:text-gold"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>WhatsApp Clinic Desk</span>
                </a>

                <div className="flex items-start gap-3 text-xs leading-relaxed text-ivory/80">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>{fullAddress}</span>
                </div>

                <div className="flex items-center gap-3 text-xs text-ivory/80">
                  <Accessibility className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>{clinic.accessibility}</span>
                </div>
              </div>
            </div>

            {/* Column 2: Site Links */}
            <div className="sm:col-span-4 lg:col-span-2">
              <h3 className="font-display text-lg font-semibold text-ivory">Pages</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
                <li>
                  <Link to="/" className="transition-colors hover:text-gold">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="transition-colors hover:text-gold">
                    About the Centre
                  </Link>
                </li>
                <li>
                  <Link to="/doctor" className="transition-colors hover:text-gold">
                    Dr. Kamal Kishore
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="transition-colors hover:text-gold">
                    Services &amp; Therapies
                  </Link>
                </li>
                <li>
                  <Link to="/results" className="transition-colors hover:text-gold">
                    Clinical Results
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="transition-colors hover:text-gold">
                    Contact &amp; Map
                  </Link>
                </li>
                <li>
                  <Link to="/lucknow" className="transition-colors hover:text-gold">
                    Lucknow Areas &amp; Directions
                  </Link>
                </li>
                <li>
                  <Link
                    to="/booking"
                    className="font-semibold text-gold transition-colors hover:text-ivory"
                  >
                    Book OPD Appointment
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Core Modalities */}
            <div className="sm:col-span-4 lg:col-span-2">
              <h3 className="font-display text-lg font-semibold text-ivory">Treatments</h3>
              <ul className="mt-4 space-y-2 text-xs text-ivory/80">
                <li>
                  <Link to="/treatments/spine-back-pain" className="font-semibold text-ivory transition-colors hover:text-gold">
                    Spine, Slip Disc &amp; Sciatica
                  </Link>
                </li>
                <li>
                  <Link to="/treatments/gut-metabolic-care" className="font-semibold text-ivory transition-colors hover:text-gold">
                    Gut, Sugar &amp; BP Support
                  </Link>
                </li>
                <li>
                  <Link to="/treatments/yoga-reiki-lucknow" className="font-semibold text-ivory transition-colors hover:text-gold">
                    Yoga, Nidra &amp; Usui Reiki
                  </Link>
                </li>
                {FOOTER_THERAPIES.map((item) => (
                  <li key={item}>
                    <Link to="/services" className="transition-colors hover:text-gold">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Hours & Verified Google Profile */}
            <div className="sm:col-span-4 lg:col-span-3">
              <h3 className="font-display text-lg font-semibold text-ivory">Opening Hours</h3>
              <dl className="mt-4 space-y-2 text-xs text-ivory/85">
                <div className="flex justify-between gap-2 border-b border-ivory/10 pb-2">
                  <dt>Mon – Sat</dt>
                  <dd className="font-semibold tabular-nums text-ivory">10:00 AM – 9:30 PM</dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-ivory/10 pb-2">
                  <dt>Sunday</dt>
                  <dd className="font-semibold tabular-nums text-ivory">10:00 AM – 2:00 PM</dd>
                </div>
              </dl>
              <p className="mt-2 text-xs text-ivory/80">IST (Asia/Kolkata)</p>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={clinic.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold transition-colors hover:text-ivory"
                >
                  <span>Google Maps Directions</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={clinic.reviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-ivory/85 transition-colors hover:text-gold"
                >
                  <span>Google Profile ({clinic.rating} / 5 · {clinic.reviewCount} reviews)</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ivory/15 pt-8 text-xs text-ivory/80 sm:flex-row">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center sm:justify-start sm:text-left">
              <p suppressHydrationWarning>
                © {currentYear} {clinic.name}.
              </p>
              <span aria-hidden="true" className="hidden sm:inline text-ivory/40">·</span>
              <p>
                Site by{" "}
                <a
                  href="https://digiwil.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-gold transition-colors hover:text-ivory underline underline-offset-2"
                >
                  DigiWil
                </a>
              </p>
            </div>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="min-h-[40px] text-ivory/85 underline underline-offset-4 transition-colors hover:text-gold"
              >
                Privacy &amp; Patient Ethics
              </button>
              <a
                href="#top"
                className="min-h-[40px] inline-flex items-center text-ivory/85 transition-colors hover:text-gold"
              >
                Back to top
              </a>
            </div>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {privacyOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPrivacyOpen(false)}
              className="absolute inset-0 bg-charcoal/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.22, ease: EASE }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="privacy-title"
              className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-beige bg-white p-7 text-charcoal shadow-lift sm:p-9"
            >
              <div className="flex items-center justify-between border-b border-beige pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sage-soft text-forest">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 id="privacy-title" className="font-display text-2xl font-semibold text-forest">
                    Privacy &amp; Patient Ethics
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPrivacyOpen(false)}
                  aria-label="Close privacy dialog"
                  className="flex h-10 w-10 items-center justify-center rounded-full text-charcoal/70 hover:bg-cream hover:text-forest"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground">
                <p>
                  <strong className="text-forest">DPDP Act 2023 Consent:</strong> When you book an
                  OPD appointment or submit an enquiry on this site, your name, mobile number, and
                  stated health concern are submitted only with your explicit consent for
                  appointment scheduling, digital OPD token issuance via ClinicX, and clinic
                  follow-up.
                </p>
                <p>
                  <strong className="text-forest">Direct Clinic Communication:</strong> Consultations
                  and schedule confirmations happen directly with Dr. Kamal Kishore and the Sanidhya
                  Naturopathy Center desk at Sector I, Jankipuram, Lucknow or via official clinic
                  telephone ({clinic.phoneDisplay}).
                </p>
                <p>
                  <strong className="text-forest">Medical Advisory:</strong> Naturopathy, yoga,
                  acupressure, and lifestyle guidance are complementary wellness approaches. They
                  do not replace emergency medical care, hospital surgery when indicated, or
                  prescribed pharmaceuticals without consulting your primary physician.
                </p>
              </div>

              <div className="mt-7 flex justify-end">
                <button
                  type="button"
                  onClick={() => setPrivacyOpen(false)}
                  className="min-h-[44px] rounded-full bg-forest px-6 text-sm font-semibold text-ivory transition-colors hover:bg-forest-deep"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
