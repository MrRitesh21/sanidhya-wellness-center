import { useState } from "react";
import { ChevronDown, Phone } from "lucide-react";
import { clinic } from "@/lib/clinic";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./primitives";

interface FAQItem {
  question: string;
  answer: string | React.ReactNode;
}

const FAQS: FAQItem[] = [
  {
    question: "What is naturopathy and what happens in a consultation?",
    answer:
      "Naturopathy is a non-invasive system of care using nutrition, hydrotherapy, mud packs, steam baths, acupressure, and therapeutic yoga. At Sanidhya Naturopathy Center, Dr. Kamal Kishore reviews your health history, digestion, sleep, and daily schedule for 45 to 60 minutes before recommending clinic sessions or home habits.",
  },
  {
    question: "What is the OPD consultation fee and how do I book?",
    answer: (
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
  },
  {
    question: "What should I bring to my first visit?",
    answer:
      "Bring recent blood reports, MRI or X-ray findings, and a list of any ongoing prescriptions. Wear loose, comfortable clothing if you expect to try acupressure, spinal alignment, or yoga guidance.",
  },
  {
    question: "Where is Sanidhya Naturopathy Center located?",
    answer:
      "The clinic is at H-D/98, Sector I Main Road, Sector I, Janki Vihar Colony, Jankipuram, Lucknow, Uttar Pradesh 226021, with a wheelchair-accessible ground-floor entrance and visitor parking.",
  },
  {
    question: "What are the clinic timings on weekdays and Sundays?",
    answer:
      "Sanidhya Naturopathy Center is open Monday to Saturday from 10:00 AM to 9:30 PM, and on Sunday from 10:00 AM to 2:00 PM (IST).",
  },
  {
    question: "Do you offer Reiki Level I and Level II certification courses?",
    answer:
      "Yes. The clinic conducts structured Usui Reiki Level I (self-healing, attunement, hand placements) and Level II (sacred symbols, distance healing, practitioner protocols) certificate courses.",
  },
  {
    question: "Can I consult for cervical spondylosis, sciatica, or diabetes support?",
    answer:
      "Yes. Patients regularly visit for cervical spondylosis, lumbar back pain, slip disc, sciatica, varicose veins, digestive imbalance, blood pressure, and blood sugar lifestyle management alongside their regular medical care.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-beige bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          align="left"
          eyebrow="Common Questions"
          title={
            <>
              Visiting &amp; <span className="italic text-gold-deep">consultation</span> answers
            </>
          }
          description="Timings, fees, first-visit preparation, and available clinic modalities."
        />

        <div className="mt-10 divide-y divide-beige border-y border-beige">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            const itemId = `faq-item-${index}`;
            const headerId = `faq-header-${index}`;

            return (
              <div key={faq.question}>
                <button
                  type="button"
                  id={headerId}
                  aria-expanded={isOpen}
                  aria-controls={itemId}
                  onClick={() => setOpenIndex((prev) => (prev === index ? null : index))}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-gold-deep"
                >
                  <span className="font-display text-xl font-semibold text-forest sm:text-2xl">
                    {faq.question}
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
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span>Need a quick answer before visiting?</span>
          <a
            href={clinic.phoneHref}
            className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-forest underline decoration-gold-deep underline-offset-4 hover:text-gold-deep"
          >
            <Phone className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
            <span>Call {clinic.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
