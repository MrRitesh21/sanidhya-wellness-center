import { Accessibility, Armchair, MapPin, MessagesSquare, NotebookPen, Phone } from "lucide-react";
import approachImg from "@/assets/approach-detail.webp";
import { Reveal, SectionHeading } from "./primitives";

const CLINIC_PRINCIPLES = [
  {
    icon: MessagesSquare,
    title: "Structured intake conversation",
    text: "Consultations begin with your medical history, sleep quality, and daily schedule before recommending any therapy.",
  },
  {
    icon: Armchair,
    title: "Private therapy rooms",
    text: "Separate suites for hydrotherapy, solar-prepared mud packs, herbal steam baths, and one-on-one evaluations.",
  },
  {
    icon: NotebookPen,
    title: "Written home routine",
    text: "Patients leave with clear meal timings, breathing exercises, and posture instructions suited to Indian home kitchens.",
  },
  {
    icon: MapPin,
    title: "Accessible Jankipuram address",
    text: "Located on Sector I Main Road near Janki Vihar Colony, within 10–12 minutes of Tedhi Pulia and Engineering College.",
  },
  {
    icon: Phone,
    title: "Direct clinic scheduling",
    text: "Reserve a digital OPD token online or call +91 94150 26684 to confirm morning or evening availability.",
  },
  {
    icon: Accessibility,
    title: "Step-free visitor access",
    text: "Wheelchair-accessible ground-floor entrance and parking for seniors and patients with limited mobility.",
  },
];

export function Approach() {
  return (
    <section id="approach" className="border-b border-beige bg-ivory py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              align="left"
              eyebrow="How Care Works"
              title={
                <>
                  What to expect during a <span className="italic text-gold-deep">visit</span>
                </>
              }
              description="Six practical commitments that shape every consultation and therapy session at our Lucknow centre."
            />

            <Reveal delay={0.1}>
              <div className="mt-8 grid gap-x-8 gap-y-6 border-t border-beige pt-7 sm:grid-cols-2">
                {CLINIC_PRINCIPLES.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-soft text-forest">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-forest">{title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-beige bg-cream">
              <img
                src={approachImg}
                alt="Herbal infusion and consultation setting at Sanidhya Naturopathy Center"
                width={960}
                height={1141}
                loading="lazy"
                decoding="async"
                className="aspect-[5/6] w-full object-cover object-center"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
