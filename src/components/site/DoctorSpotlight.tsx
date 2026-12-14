import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import practitionerPortrait from "@/assets/clinic-practitioner-portrait.webp";
import practitionerPortraitMobile from "@/assets/clinic-practitioner-portrait-mobile.webp";
import { clinic } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";
import { useClinicData } from "@/lib/clinicSync";
import { DEFAULT_DOCTOR } from "@/lib/appointment";
import { ParallaxFrame, Reveal, SectionHeading } from "./primitives";

const CONSULTATION_STANDARDS = [
  {
    titleEn: "45 to 60 minute evaluations",
    titleHi: "45 से 60 मिनट का गहन परामर्श",
    descEn: "Detailed review of medical reports, digestion, sleep, posture, and daily habits.",
    descHi: "पुरानी मेडिकल रिपोर्ट, पाचन, नींद, रीढ़ की स्थिति और दिनचर्या की विस्तार से समीक्षा।",
  },
  {
    titleEn: "Non-surgical musculoskeletal focus",
    titleHi: "बिना सर्जरी रीढ़ व जोड़ों की देखभाल",
    descEn: "Manual spinal alignment, acupressure, Sujok, hydrotherapy, and corrective movement.",
    descHi: "सौम्य स्पाइन अलाइनमेंट, एक्यूप्रेशर, सुजोक, जल चिकित्सा और सुधारात्मक योगाभ्यास।",
  },
  {
    titleEn: "Transparent ₹600 OPD fee",
    titleHi: "पारदर्शी ₹600 OPD शुल्क",
    descEn: "Reserve a digital OPD token online with zero advance payment; pay at the clinic.",
    descHi: "ऑनलाइन डिजिटल टोकन निःशुल्क बुक करें; शुल्क सीधे क्लिनिक पर जमा करें।",
  },
  {
    titleEn: "DPDP Act 2023 consent",
    titleHi: "DPDP एक्ट 2023 रोगी गोपनीयता",
    descEn:
      "Patient intake records are collected with explicit consent and handled confidentially.",
    descHi: "रोगी की जानकारी स्पष्ट सहमति से ली जाती है और पूर्णतः गोपनीय रखी जाती है।",
  },
];

export function DoctorSpotlight() {
  const { pick } = useLanguage();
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
            <ParallaxFrame range={22} className="rounded-2xl border border-beige bg-cream">
              <img
                src={practitionerPortrait}
                srcSet={`${practitionerPortraitMobile} 480w, ${practitionerPortrait} 720w`}
                sizes="(max-width: 1023px) 100vw, 40vw"
                alt={`${doctorName} at Sanidhya Naturopathy Center`}
                width={720}
                height={720}
                loading="lazy"
                decoding="async"
                className="aspect-square w-full object-cover object-center"
              />
            </ParallaxFrame>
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
                  {pick("Consultations led by", "परामर्श नेतृत्व —")}{" "}
                  <span className="italic text-gold-deep">{doctorName}</span>
                </>
              }
              description={pick(
                "Every consultation pairs physiological assessment with traditional naturopathic therapies tailored to your condition and daily routine.",
                "प्रत्येक परामर्श में शारीरिक परीक्षण के साथ आपकी स्थिति और दिनचर्या के अनुसार पारंपरिक प्राकृतिक थैरेपी तय की जाती है।",
              )}
            />

            <Reveal delay={0.1}>
              <div className="mt-8 grid gap-x-8 gap-y-5 border-t border-beige pt-6 sm:grid-cols-2">
                {CONSULTATION_STANDARDS.map((item) => (
                  <div key={item.titleEn} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-sm font-semibold text-forest">
                        {pick(item.titleEn, item.titleHi)}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {pick(item.descEn, item.descHi)}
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
                <span>
                  {pick(`Book OPD with ${doctorName}`, `${doctorName} से परामर्श बुक करें`)}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/doctor"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-forest/25 bg-white px-6 text-sm font-semibold text-forest transition-colors hover:bg-cream"
              >
                {pick("Doctor profile", "डॉक्टर प्रोफ़ाइल देखें")}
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
