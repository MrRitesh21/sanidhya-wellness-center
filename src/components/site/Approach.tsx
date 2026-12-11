import { Accessibility, Armchair, MapPin, MessagesSquare, NotebookPen, Phone } from "lucide-react";
import approachImg from "@/assets/approach-detail.webp";
import approachImgMobile from "@/assets/approach-detail-mobile.webp";
import { useLanguage } from "@/lib/i18n";
import { ParallaxFrame, Reveal, SectionHeading } from "./primitives";

const CLINIC_PRINCIPLES = [
  {
    icon: MessagesSquare,
    titleEn: "Structured intake conversation",
    titleHi: "विस्तृत प्राथमिक संवाद",
    textEn:
      "Consultations begin with your medical history, sleep quality, and daily schedule before recommending any therapy.",
    textHi:
      "किसी भी थैरेपी से पहले आपकी मेडिकल हिस्ट्री, नींद और दैनिक दिनचर्या को विस्तार से समझा जाता है।",
  },
  {
    icon: Armchair,
    titleEn: "Private therapy rooms",
    titleHi: "निजी व स्वच्छ चिकित्सा कक्ष",
    textEn:
      "Separate suites for hydrotherapy, solar-prepared mud packs, herbal steam baths, and one-on-one evaluations.",
    textHi:
      "जल चिकित्सा, मिट्टी लेप, हर्बल स्टीम बाथ और व्यक्तिगत परामर्श के लिए अलग शांत कक्ष।",
  },
  {
    icon: NotebookPen,
    titleEn: "Written home routine",
    titleHi: "लिखित घरेलू आहार व दिनचर्या",
    textEn:
      "Patients leave with clear meal timings, breathing exercises, and posture instructions suited to Indian home kitchens.",
    textHi:
      "घर की रसोई के अनुरूप सात्विक भोजन समय, प्राणायाम और पोस्चर के लिखित निर्देश।",
  },
  {
    icon: MapPin,
    titleEn: "Accessible Jankipuram address",
    titleHi: "सुगम जानकीपुरम पता",
    textEn:
      "Located on Sector I Main Road near Janki Vihar Colony, within 10–12 minutes of Tedhi Pulia and Engineering College.",
    textHi:
      "टेढ़ी पुलिया व इंजीनियरिंग कॉलेज चौराहे से मात्र 10–12 मिनट की दूरी पर सेक्टर I मेन रोड पर स्थित।",
  },
  {
    icon: Phone,
    titleEn: "Direct clinic scheduling",
    titleHi: "सीधी क्लिनिक बुकिंग",
    textEn:
      "Reserve a digital OPD token online or call +91 94150 26684 to confirm morning or evening availability.",
    textHi:
      "ऑनलाइन डिजिटल OPD टोकन लें या सुबह-शाम के समय की पुष्टि के लिए +91 94150 26684 पर कॉल करें।",
  },
  {
    icon: Accessibility,
    titleEn: "Step-free visitor access",
    titleHi: "व्हीलचेयर-सुलभ भूतल प्रवेश",
    textEn:
      "Wheelchair-accessible ground-floor entrance and parking for seniors and patients with limited mobility.",
    textHi:
      "बुजुर्गों और चलने में कठिनाई वाले रोगियों के लिए भूतल प्रवेश व पार्किंग की सुविधा।",
  },
];

export function Approach() {
  const { pick } = useLanguage();
  return (
    <section id="approach" className="border-b border-beige bg-ivory py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              align="left"
              eyebrow={pick("How Care Works", "चिकित्सा प्रक्रिया")}
              title={
                <>
                  {pick("What to expect during a", "क्लिनिक विज़िट में")}{" "}
                  <span className="italic text-gold-deep">{pick("visit", "क्या अपेक्षा करें")}</span>
                </>
              }
              description={pick(
                "Six practical commitments that shape every consultation and therapy session at our Lucknow centre.",
                "हमारे लखनऊ केंद्र में प्रत्येक परामर्श और थैरेपी सत्र के छह व्यावहारिक सिद्धांत।",
              )}
            />

            <Reveal delay={0.1}>
              <div className="mt-8 grid gap-x-8 gap-y-6 border-t border-beige pt-7 sm:grid-cols-2">
                {CLINIC_PRINCIPLES.map(({ icon: Icon, titleEn, titleHi, textEn, textHi }) => (
                  <div key={titleEn} className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-soft text-forest">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-forest">{pick(titleEn, titleHi)}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {pick(textEn, textHi)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08} className="lg:col-span-5">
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
                className="aspect-[5/6] w-full object-cover object-center"
              />
            </ParallaxFrame>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
