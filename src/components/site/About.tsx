import { Link } from "@tanstack/react-router";
import { Accessibility, ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import aboutImg from "@/assets/about-clinic.webp";
import aboutImgMobile from "@/assets/about-clinic-mobile.webp";
import { clinic, fullAddress } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";
import { ParallaxFrame, Reveal, SectionHeading } from "./primitives";

const CLINIC_FACTS = [
  {
    icon: MapPin,
    labelEn: "Location",
    labelHi: "पता",
    valueEn: "Sector I Main Road, Jankipuram, Lucknow",
    valueHi: "सेक्टर I मेन रोड, जानकीपुरम, लखनऊ",
  },
  {
    icon: Clock,
    labelEn: "Clinic Hours",
    labelHi: "क्लिनिक समय",
    valueEn: "Mon–Sat 10 AM–9:30 PM · Sun 10 AM–2 PM",
    valueHi: "सोम–शनि सुबह 10–रात 9:30 · रवि 10–दोपहर 2",
  },
  {
    icon: Accessibility,
    labelEn: "Accessibility",
    labelHi: "सुगमता",
    valueEn: "Wheelchair-accessible entrance and parking",
    valueHi: "व्हीलचेयर-सुलभ भूतल प्रवेश व पार्किंग",
  },
  {
    icon: Phone,
    labelEn: "Direct Desk",
    labelHi: "सीधा संपर्क",
    valueEn: clinic.phoneDisplay,
    valueHi: clinic.phoneDisplay,
  },
];

export function About() {
  const { pick } = useLanguage();
  return (
    <section id="about" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <ParallaxFrame range={24} className="rounded-2xl border border-beige bg-ivory">
              <img
                src={aboutImg}
                srcSet={`${aboutImgMobile} 540w, ${aboutImg} 960w`}
                sizes="(max-width: 1023px) 100vw, 40vw"
                alt="Consultation space with indoor plants at Sanidhya Naturopathy Center"
                width={960}
                height={1225}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover object-center"
              />
            </ParallaxFrame>
          </Reveal>

          <div className="lg:col-span-7">
            <SectionHeading
              align="left"
              eyebrow={pick("About the Clinic", "क्लिनिक परिचय")}
              title={
                <>
                  {pick("Natural care grounded in", "धैर्यपूर्वक संवाद पर आधारित")}{" "}
                  <span className="italic text-gold-deep">
                    {pick("listening", "प्राकृतिक देखभाल")}
                  </span>
                </>
              }
            />
            <Reveal delay={0.08}>
              <p className="mt-5 text-base leading-relaxed text-charcoal/90 sm:text-lg">
                {pick(
                  "Sanidhya Naturopathy Center is an OPD day-care clinic (no inpatient beds) serving residents across Jankipuram, Aliganj, Vikas Nagar, Sitapur Road, and greater Lucknow from a ground-floor clinic in Janki Vihar Colony.",
                  "सानिध्य नैचुरोपैथी सेंटर जानकी विहार कॉलोनी, जानकीपुरम में एक भूतल OPD डे-केयर क्लिनिक है जो अलीगंज, विकास नगर, सीतापुर रोड व पूरे लखनऊ को प्राकृतिक चिकित्सा सेवाएं देता है।",
                )}
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {pick(
                  "Every visit begins with a 45–60 minute constitutional evaluation with Dr. Kamal Kishore (₹600 OPD fee paid at clinic) covering symptoms, sleep, digestion, and daily schedule before recommending non-surgical therapies.",
                  "प्रत्येक परामर्श में डॉ. कमल किशोर (₹600 OPD शुल्क क्लिनिक पर देय) आपके लक्षण, नींद, पाचन और दिनचर्या को समझकर बिना सर्जरी वाली प्राकृतिक थैरेपी तय करते हैं।",
                )}
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <ul className="mt-8 grid gap-x-8 gap-y-5 border-t border-beige pt-6 sm:grid-cols-2">
                {CLINIC_FACTS.map(({ icon: Icon, labelEn, labelHi, valueEn, valueHi }) => (
                  <li key={labelEn} className="flex items-start gap-3">
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {pick(labelEn, labelHi)}
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-forest">
                        {pick(valueEn, valueHi)}
                      </p>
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
                {pick("Read clinic philosophy", "हमारा सिद्धांत जानें")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/facilities"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-forest/25 bg-white px-6 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
              >
                {pick("Clinic facilities", "क्लिनिक सुविधाएं")}
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-forest/25 bg-white px-6 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
              >
                {pick("Directions & timings", "पता व क्लिनिक समय")}
              </Link>
            </Reveal>
            <p className="mt-4 text-xs text-muted-foreground">{fullAddress}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
