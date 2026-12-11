import { useState } from "react";
import { ChevronDown, Phone } from "lucide-react";
import { clinic } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./primitives";

interface FAQItem {
  questionEn: string;
  questionHi: string;
  answerEn: string | React.ReactNode;
  answerHi: string | React.ReactNode;
}

const FAQS: FAQItem[] = [
  {
    questionEn: "What is naturopathy and what happens in a consultation?",
    questionHi: "प्राकृतिक चिकित्सा (Naturopathy) क्या है और परामर्श में क्या होता है?",
    answerEn:
      "Naturopathy is a non-invasive system of care using nutrition, hydrotherapy, mud packs, steam baths, acupressure, and therapeutic yoga. At Sanidhya Naturopathy Center, Dr. Kamal Kishore reviews your health history, digestion, sleep, and daily schedule for 45 to 60 minutes before recommending clinic sessions or home habits.",
    answerHi:
      "प्राकृतिक चिकित्सा बिना दवा व सर्जरी के आहार, जल चिकित्सा, मिट्टी लेप, वाष्प स्नान, एक्यूप्रेशर व योग द्वारा उपचार की पद्धति है। सानिध्य में डॉ. कमल किशोर 45–60 मिनट तक आपकी रिपोर्ट, पाचन व दिनचर्या समझकर उपयुक्त थैरेपी बताते हैं।",
  },
  {
    questionEn: "What is the OPD consultation fee and how do I book?",
    questionHi: "OPD परामर्श शुल्क कितना है और बुकिंग कैसे करें?",
    answerEn: (
      <span>
        The standard OPD consultation fee is ₹600, paid directly at the clinic with no online
        prepayment required. You can reserve an instant digital OPD token on our{" "}
        <a
          href="/booking"
          className="font-semibold text-forest underline decoration-gold-deep underline-offset-4 hover:text-gold-deep"
        >
          booking page
        </a>{" "}
        or call{" "}
        <a
          href={clinic.phoneHref}
          className="font-semibold text-forest underline decoration-gold-deep underline-offset-4 hover:text-gold-deep"
        >
          {clinic.phoneDisplay}
        </a>
        .
      </span>
    ),
    answerHi: (
      <span>
        सामान्य OPD परामर्श शुल्क ₹600 है जो सीधे क्लिनिक पर देय है (कोई ऑनलाइन एडवांस भुगतान नहीं)। आप हमारे{" "}
        <a
          href="/booking"
          className="font-semibold text-forest underline decoration-gold-deep underline-offset-4 hover:text-gold-deep"
        >
          बुकिंग पेज
        </a>{" "}
        से तुरंत डिजिटल OPD टोकन ले सकते हैं या{" "}
        <a
          href={clinic.phoneHref}
          className="font-semibold text-forest underline decoration-gold-deep underline-offset-4 hover:text-gold-deep"
        >
          {clinic.phoneDisplay}
        </a>{" "}
        पर कॉल कर सकते हैं।
      </span>
    ),
  },
  {
    questionEn: "What should I bring to my first visit?",
    questionHi: "पहली बार क्लिनिक आते समय साथ क्या लाएं?",
    answerEn:
      "Bring recent blood reports, MRI or X-ray findings, and a list of any ongoing prescriptions. Wear loose, comfortable clothing if you expect to try acupressure, spinal alignment, or yoga guidance.",
    answerHi:
      "अपनी हाल की खून की जांच, MRI या X-ray रिपोर्ट और चल रही दवाओं की सूची साथ लाएं। एक्यूप्रेशर या योगाभ्यास के लिए ढीले व आरामदायक कपड़े पहनकर आएं।",
  },
  {
    questionEn: "Where is Sanidhya Naturopathy Center located?",
    questionHi: "सानिध्य नैचुरोपैथी सेंटर कहाँ स्थित है?",
    answerEn:
      "The clinic is at H-D/98, Sector I Main Road, Sector I, Janki Vihar Colony, Jankipuram, Lucknow, Uttar Pradesh 226021, with a wheelchair-accessible ground-floor entrance and visitor parking.",
    answerHi:
      "क्लिनिक H-D/98, सेक्टर I मेन रोड, जानकी विहार कॉलोनी, जानकीपुरम, लखनऊ 226021 में भूतल पर व्हीलचेयर-सुलभ प्रवेश और पार्किंग सुविधा के साथ स्थित है।",
  },
  {
    questionEn: "What are the clinic timings on weekdays and Sundays?",
    questionHi: "सोमवार से शनिवार और रविवार को क्लिनिक का समय क्या है?",
    answerEn:
      "Sanidhya Naturopathy Center is open Monday to Saturday from 10:00 AM to 9:30 PM, and on Sunday from 10:00 AM to 2:00 PM (IST).",
    answerHi:
      "क्लिनिक सोमवार से शनिवार सुबह 10:00 बजे से रात 9:30 बजे तक और रविवार सुबह 10:00 बजे से दोपहर 2:00 बजे तक खुला रहता है।",
  },
  {
    questionEn: "Do you offer Reiki Level I and Level II certification courses?",
    questionHi: "क्या यहाँ रेकी लेवल 1 और लेवल 2 सर्टिफिकेट कोर्स कराए जाते हैं?",
    answerEn:
      "Yes. The clinic conducts structured Usui Reiki Level I (self-healing, attunement, hand placements) and Level II (sacred symbols, distance healing, practitioner protocols) certificate courses.",
    answerHi:
      "हाँ। क्लिनिक में उसुई रेकी लेवल I (आत्म-उपचार, अट्यूनमेंट) और लेवल II (पारंपरिक प्रतीक, डिस्टेंस हीलिंग व प्रैक्टिशनर प्रोटोकॉल) के प्रमाणित कोर्स कराए जाते हैं।",
  },
  {
    questionEn: "Can I consult for cervical spondylosis, sciatica, or diabetes support?",
    questionHi: "क्या सर्वाइकल, साइटिका या डायबिटीज़ व बीपी में प्राकृतिक सलाह ले सकते हैं?",
    answerEn:
      "Yes. Patients regularly visit for cervical spondylosis, lumbar back pain, slip disc, sciatica, varicose veins, digestive imbalance, blood pressure, and blood sugar lifestyle management alongside their regular medical care.",
    answerHi:
      "हाँ। सर्वाइकल, कमर दर्द, स्लिप डिस्क, साइटिका, वेरिकोज़ वेंस, गैस-कब्ज़, बीपी व शुगर की जीवनशैली आधारित देखभाल के लिए नियमित परामर्श उपलब्ध है।",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { pick } = useLanguage();

  return (
    <section id="faq" className="border-t border-beige bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          align="left"
          eyebrow={pick("Common Questions", "सामान्य प्रश्न")}
          title={
            <>
              {pick("Visiting &", "परामर्श एवं")}{" "}
              <span className="italic text-gold-deep">{pick("consultation", "विज़िट")}</span>{" "}
              {pick("answers", "संबंधित उत्तर")}
            </>
          }
          description={pick(
            "Timings, fees, first-visit preparation, and available clinic modalities.",
            "क्लिनिक समय, शुल्क, पहली विज़िट की तैयारी व उपलब्ध प्राकृतिक थैरेपी।",
          )}
        />

        <div className="mt-10 divide-y divide-beige border-y border-beige">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            const itemId = `faq-item-${index}`;
            const headerId = `faq-header-${index}`;

            return (
              <div key={faq.questionEn}>
                <button
                  type="button"
                  id={headerId}
                  aria-expanded={isOpen}
                  aria-controls={itemId}
                  onClick={() => setOpenIndex((prev) => (prev === index ? null : index))}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-gold-deep"
                >
                  <span className="font-display text-xl font-semibold text-forest sm:text-2xl">
                    {pick(faq.questionEn, faq.questionHi)}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-forest transition-transform duration-200",
                      isOpen && "rotate-180",
                    )}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={itemId}
                    role="region"
                    aria-labelledby={headerId}
                    className="pb-6 pr-6 text-sm leading-relaxed text-muted-foreground sm:text-base"
                  >
                    {pick(faq.answerEn, faq.answerHi)}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span>{pick("Need a quick answer before visiting?", "आने से पहले कोई प्रश्न पूछना है?")}</span>
          <a
            href={clinic.phoneHref}
            className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-forest underline decoration-gold-deep underline-offset-4 hover:text-gold-deep"
          >
            <Phone className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
            <span>{pick(`Call ${clinic.phoneDisplay}`, `कॉल ${clinic.phoneDisplay}`)}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
