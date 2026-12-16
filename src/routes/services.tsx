import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  AlertCircle,
  ArrowRight,
  Award,
  Brain,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Compass,
  Droplets,
  Flame,
  Flower2,
  Hand,
  HeartHandshake,
  History,
  Info,
  Layers,
  Leaf,
  Moon,
  Phone,
  Salad,
  Search,
  Shield,
  Smile,
  Sparkles,
  Sprout,
  Sun,
  Wind,
  X,
  type LucideIcon,
} from "lucide-react";
import { clinic, whatsappLink, type ServiceItem } from "@/lib/clinic";
import { SERVICES_HI, useLanguage } from "@/lib/i18n";
import {
  buildBreadcrumbSchema,
  buildPageMeta,
  clinicAddressSchema,
  clinicRef,
  getRequestOrigin,
} from "@/lib/seo";
import { Reveal, SectionHeading } from "@/components/site/primitives";
import { ClinicalCases } from "@/components/site/ClinicalCases";
import { cn } from "@/lib/utils";

type ServiceDetail = ServiceItem & {
  category:
    | "consultation"
    | "mind-movement"
    | "diet-lifestyle"
    | "naturopathy-therapies"
    | "yoga-relaxation"
    | "reiki-spiritual";
  duration: string;
  benefits: string[];
  whatToExpect: string;
};

const DETAILED_SERVICES: ServiceDetail[] = [
  {
    id: "consultation",
    title: "Naturopathy Consultation",
    category: "consultation",
    duration: "45-60 Minutes",
    icon: "leaf",
    description:
      "A structured evaluation of your health picture, looking beyond isolated symptoms to identify underlying lifestyle patterns.",
    benefits: [
      "Review of sleep, digestion, stress, and daily routine",
      "Assessment of recurring fatigue, stiffness, or pain triggers",
      "Written action plan shaped around your schedule",
    ],
    whatToExpect:
      "You sit in a private consultation room with our doctor, review past diagnostic reports and daily habits, and leave with an immediate practical protocol.",
  },
  {
    id: "wellness-guidance",
    title: "Natural Wellness Guidance",
    category: "diet-lifestyle",
    duration: "30-45 Minutes",
    icon: "sprout",
    description:
      "Practical daily living adjustments rooted in natural philosophy: waking timings, hydration, meal intervals, and sun exposure.",
    benefits: [
      "Practical Dinacharya routine structuring",
      "Steadier daytime energy and deeper sleep quality",
      "Non-invasive schedule adjustments without strict rules",
    ],
    whatToExpect:
      "A clear review of your routine from morning to night, identifying manageable changes to meal timing, rest, and light exposure.",
  },
  {
    id: "lifestyle-counselling",
    title: "Lifestyle & Wellness Counselling",
    category: "consultation",
    duration: "45 Minutes",
    icon: "heart",
    description:
      "Attentive, structured support to examine daily stress triggers, irregular routines, and how work habits show up physically.",
    benefits: [
      "Private conversation around habit roadblocks",
      "Practical steps for sedentary fatigue and burnout",
      "Realistic pacing matched to your weekly workload",
    ],
    whatToExpect:
      "Open dialogue mapping how mental workload manifests as physical tightness, paired with realistic rest and boundary habits.",
  },
  {
    id: "yoga-relaxation",
    title: "Yoga & Relaxation Guidance",
    category: "mind-movement",
    duration: "40-60 Minutes",
    icon: "flower",
    description:
      "Therapeutic yoga postures, joint mobility drills, and guided relaxation matched safely to your physical capacity.",
    benefits: [
      "Support for stiff joints, lower back strain, and neck tightness",
      "Restoration of natural diaphragmatic breathing",
      "Suitable for beginners, older adults, and desk workers",
    ],
    whatToExpect:
      "Direct demonstration of safe restorative postures and breathing techniques so you can continue the sequence comfortably at home.",
  },
  {
    id: "diet-nutrition",
    title: "Diet & Nutrition Guidance",
    category: "diet-lifestyle",
    duration: "40 Minutes",
    icon: "salad",
    description:
      "Seasonal food planning built around fresh, easily digestible Satvik meals adapted for ordinary Indian home kitchens.",
    benefits: [
      "Targeted dietary fixes for sluggish digestion, bloating, and acidity",
      "Guidance on seasonal produce, hydration, and kitchen spices",
      "No extreme calorie counting or packaged supplements",
    ],
    whatToExpect:
      "We review your current kitchen schedule and meal staples, recommending practical substitutions, digestive herbs, and balanced timings.",
  },
  {
    id: "stress-mindfulness",
    title: "Stress Management & Mindfulness",
    category: "mind-movement",
    duration: "35-45 Minutes",
    icon: "wind",
    description:
      "Focused mindfulness routines and Pranayama breathing practices to slow down an overworked nervous system.",
    benefits: [
      "Helps lower physical stress tension and restlessness",
      "Supports quieter focus before bedtime",
      "Brief 5-minute reset techniques for busy workdays",
    ],
    whatToExpect:
      "Guided instruction in rhythmic breathing and seated awareness so you leave knowing exact techniques to repeat daily.",
  },
  {
    id: "holistic-planning",
    title: "Integrated Care Planning",
    category: "consultation",
    duration: "60 Minutes",
    icon: "compass",
    description:
      "A coordinated monthly roadmap bringing together diet, movement, sleep timing, hydrotherapy, and daily habits.",
    benefits: [
      "Single written schedule covering diet and therapy sessions",
      "Clear checkpoints to track comfort, sleep, and mobility",
      "Built for consistent multi-week follow-through",
    ],
    whatToExpect:
      "A full consultation synthesizing findings from your health history and lifestyle review into a printed or digital care guide.",
  },
  {
    id: "followups",
    title: "Follow-up Consultations",
    category: "consultation",
    duration: "30 Minutes",
    icon: "calendar",
    description:
      "Scheduled check-ins to evaluate recovery progress, resolve practical challenges, and refine your therapy plan.",
    benefits: [
      "Consistent accountability and clinical monitoring",
      "Adjustment of food, yoga, or water-therapy routines",
      "Prevents slipping back into symptom-triggering habits",
    ],
    whatToExpect:
      "A focused review of what improved, what felt difficult to follow at home, and clear updates for the coming weeks.",
  },
  {
    id: "hydrotherapy",
    title: "Hydrotherapy",
    category: "naturopathy-therapies",
    duration: "30-45 Minutes",
    icon: "droplets",
    description:
      "Traditional water therapy using temperature-controlled hip baths, spinal sprays, and compresses to stimulate circulation.",
    benefits: [
      "Supports pelvic, spinal, and peripheral micro-circulation",
      "Natural support for digestive sluggishness and abdominal heat",
      "Helps regulate autonomic nervous tension and comfort",
    ],
    whatToExpect:
      "Conducted in clean, private hydrotherapy units under practitioner supervision, with water temperatures adjusted to your comfort.",
  },
  {
    id: "mud-therapy",
    title: "Mud Therapy",
    category: "naturopathy-therapies",
    duration: "30-45 Minutes",
    icon: "layers",
    description:
      "Clean, solar-treated mineral clay packs applied to targeted zones to cool excess metabolic heat and soothe the gut.",
    benefits: [
      "Cooling relief for chronic acidity and abdominal warmth",
      "Helps draw out surface heat and ease localized swelling",
      "Relaxing packs for the forehead, eyes, and lower abdomen",
    ],
    whatToExpect:
      "Freshly prepared natural clay packs are applied while you rest comfortably on a dedicated therapy bed.",
  },
  {
    id: "steam-bath",
    title: "Steam Bath & Herbal Fomentation",
    category: "naturopathy-therapies",
    duration: "20-30 Minutes",
    icon: "flame",
    description:
      "Herbal steam chamber sessions designed to induce gentle perspiration, ease muscle stiffness, and support circulation.",
    benefits: [
      "Encourages natural pore cleansing and warmth",
      "Eases tight lumbar muscles, knots, and joint stiffness",
      "Supports upper respiratory and sinus comfort",
    ],
    whatToExpect:
      "You sit comfortably inside a wooden steam cabinet with your head kept outside in fresh air, followed by a cool wash.",
  },
  {
    id: "acupressure",
    title: "Acupressure Therapy",
    category: "naturopathy-therapies",
    duration: "35-45 Minutes",
    icon: "hand",
    description:
      "Systematic manual pressure along key meridian channels to ease back pain, cervical stiffness, and sciatic tension.",
    benefits: [
      "Targeted relief for cervical spondylosis, backache, and neck strain",
      "Supports neuromuscular comfort and joint range of motion",
      "Non-invasive manual therapy without forceful cracking",
    ],
    whatToExpect:
      "Trained thumb and finger pressure applied patiently along trigger points and meridian pathways in a private treatment room.",
  },
  {
    id: "sujok",
    title: "Sujok Therapy",
    category: "naturopathy-therapies",
    duration: "30-40 Minutes",
    icon: "sparkles",
    description:
      "Hand and foot correspondence therapy stimulating reflex points on palms and soles to support spine, joint, and organ function.",
    benefits: [
      "Remote stimulation for spinal, knee, and musculoskeletal pain",
      "Helpful support for peripheral numbness and tingling",
      "Simple self-care point guidance you can continue at home",
    ],
    whatToExpect:
      "Diagnostic point checking on the hands or feet followed by gentle probe work, micro-magnets, or natural seed stimulation.",
  },
  {
    id: "yoga-classes",
    title: "Regular Yoga Classes",
    category: "yoga-relaxation",
    duration: "60 Minutes",
    icon: "sun",
    description:
      "Structured daily asana sessions centered on joint mobility (Sukshma Vyayama), spinal flexibility, balance, and breath.",
    benefits: [
      "Builds spinal stability, posture alignment, and lasting stamina",
      "Supports weight management and metabolic consistency",
      "Adapted variations available for beginners and older adults",
    ],
    whatToExpect:
      "Taught in our ground-floor Sector I hall with direct posture corrections and pacing adapted to your comfort level.",
  },
  {
    id: "yoga-nidra",
    title: "Yoga Nidra",
    category: "yoga-relaxation",
    duration: "45 Minutes",
    icon: "moon",
    description:
      "Traditional conscious yogic relaxation that releases physical and mental tension to counter chronic tiredness and poor sleep.",
    benefits: [
      "Helpful for irregular sleep, insomnia, and nervous fatigue",
      "Encourages systematic muscular release without exertion",
      "Leaves mental focus clear and settled",
    ],
    whatToExpect:
      "You lie comfortably on cushioned mats while an instructor guides your attention through a structured body-scan sequence.",
  },
  {
    id: "meditation",
    title: "Meditation & Breathwork",
    category: "yoga-relaxation",
    duration: "40-50 Minutes",
    icon: "brain",
    description:
      "Seated stillness practices (Dhyana) paired with classical Pranayama (Anulom Vilom, Bhramari, Sheetali) to settle attention.",
    benefits: [
      "Slows racing thoughts and daily anxiousness",
      "Regulates breathing rhythm and chest tension",
      "Builds practical emotional balance over time",
    ],
    whatToExpect:
      "Clear instruction in comfortable seated posture, breath pacing, and silent observation inside our Sector I practice hall.",
  },
  {
    id: "reiki-healing",
    title: "Reiki Healing",
    category: "reiki-spiritual",
    duration: "45-60 Minutes",
    icon: "sparkles",
    description:
      "Non-invasive energy work aimed at easing emotional strain, quietening the nervous system, and restoring personal steadiness.",
    benefits: [
      "Deep physical and mental settling during stressful periods",
      "Gentle non-contact or light-touch format fully clothed",
      "Often paired with rest routines and naturopathic recovery",
    ],
    whatToExpect:
      "You rest fully clothed on a therapy bed in a private suite while the practitioner works gently across energy centers.",
  },
  {
    id: "reiki-training",
    title: "Reiki Training (Level I & II Certificate Courses)",
    category: "reiki-spiritual",
    duration: "Weekend / Multi-Day Intensive",
    icon: "award",
    description:
      "Structured certificate workshops in Usui Reiki. Level I covers personal healing fundamentals; Level II covers sacred symbols and distance methods.",
    benefits: [
      "Traditional in-person attunements at the Jankipuram clinic",
      "Printed manuals, hand placement drills, and guided exchange",
      "Level I or Level II Certificate of Completion awarded",
    ],
    whatToExpect:
      "Small-group instruction, attunement sessions, practical partner drills, and guidance for safe family and self-practice.",
  },
  {
    id: "past-life-regression",
    title: "Past Life Regression",
    category: "reiki-spiritual",
    duration: "90-120 Minutes",
    icon: "history",
    description:
      "Guided meditative introspection exploring subconscious impressions to work through persistent fears and unresolved emotional patterns.",
    benefits: [
      "Explores underlying roots of recurring emotional tension",
      "Provides space to process long-standing fears or grief",
      "You remain fully conscious and in control throughout",
    ],
    whatToExpect:
      "An initial preparatory discussion followed by paced meditative guidance in a private room with full post-session grounding.",
  },
  {
    id: "srt",
    title: "S.R.T. (Spiritual Response Therapy)",
    category: "reiki-spiritual",
    duration: "60-90 Minutes",
    icon: "shield",
    description:
      "A structured chart-guided inquiry method aimed at identifying and clearing subconscious emotional patterns and mental blocks.",
    benefits: [
      "Addresses recurring personal or stress-driven patterns",
      "Structured consultative process without invasive methods",
      "Supports mental clarity and renewed focus",
    ],
    whatToExpect:
      "A private one-on-one session using specialized S.R.T. charts to identify mental friction points and establish clearer habits.",
  },
  {
    id: "spiritual-therapy",
    title: "Spiritual Therapy",
    category: "reiki-spiritual",
    duration: "45-60 Minutes",
    icon: "heart-handshake",
    description:
      "Private contemplative dialogue supporting emotional grounding, forgiveness practices, and personal resilience through life transitions.",
    benefits: [
      "Dedicated listening space during grief or major life changes",
      "Contemplative habits aligned with everyday family responsibilities",
      "Practical tools for clearer perspective",
    ],
    whatToExpect:
      "A confidential one-on-one conversation combined with simple reflective and breathing exercises.",
  },
  {
    id: "mental-wellbeing",
    title: "Mental Wellbeing Consultation",
    category: "consultation",
    duration: "45-60 Minutes",
    icon: "smile",
    description:
      "Confidential consultations addressing anxiousness, burnout, and mental fatigue through sleep, nutrition, and daily rest routines.",
    benefits: [
      "Judgement-free discussion of stress, sleep, and mood",
      "Dietary and nervous-system habits supporting balanced mood",
      "Practical evening boundaries to reduce overstimulation",
    ],
    whatToExpect:
      "An attentive review of work schedule, sleep hours, and stressors, resulting in a practical weekly recovery routine.",
  },
  {
    id: "stress-management",
    title: "Stress Management Guidance",
    category: "consultation",
    duration: "45 Minutes",
    icon: "wind",
    description:
      "Practical planning aimed at occupational and household stress, pairing brief breathing resets with sleep hygiene rules.",
    benefits: [
      "Helps reduce stress-linked tension headaches and acidity",
      "Introduces realistic breaks you can keep during work hours",
      "Supports deeper evening wind-down before sleep",
    ],
    whatToExpect:
      "A focused schedule audit followed by concrete relaxation checkpoints suited to office or home routines.",
  },
];

const ICONS: Record<string, LucideIcon> = {
  leaf: Leaf,
  sprout: Sprout,
  heart: HeartHandshake,
  flower: Flower2,
  salad: Salad,
  wind: Wind,
  compass: Compass,
  calendar: CalendarCheck,
  droplets: Droplets,
  layers: Layers,
  flame: Flame,
  hand: Hand,
  sparkles: Sparkles,
  sun: Sun,
  moon: Moon,
  brain: Brain,
  award: Award,
  history: History,
  shield: Shield,
  "heart-handshake": HeartHandshake,
  smile: Smile,
};

const CATEGORIES = [
  { id: "all", label: "All Services" },
  { id: "naturopathy-therapies", label: "Naturopathy Therapies" },
  { id: "yoga-relaxation", label: "Yoga & Relaxation" },
  { id: "reiki-spiritual", label: "Reiki & Spiritual" },
  { id: "consultation", label: "Consultations" },
  { id: "diet-lifestyle", label: "Diet & Lifestyle" },
  { id: "mind-movement", label: "Mind & Movement" },
] as const;

/**
 * Lay-person search keywords (including Hindi/Hinglish terms) mapped to each service id
 * so patients can find therapies using everyday terms like "kamar dard", "neend", or "steam".
 */
const SEARCH_KEYWORDS: Record<string, string> = {
  consultation: "doctor checkup first visit appointment report discussion nidan",
  "wellness-guidance": "routine dincharya habit energy tiredness fatigue weakness",
  "lifestyle-counselling": "habit motivation burnout counselling support guidance",
  "yoga-relaxation": "gentle yoga beginner stretching flexibility relaxation",
  "diet-nutrition":
    "food aahar weight motapa obesity acidity digestion constipation kabz sugar diabetes thyroid diet",
  "stress-mindfulness": "stress tention anxiety mind breathing pranayama panic peace",
  "holistic-planning": "plan roadmap full body complete program package monthly",
  followups: "review revisit progress follow up second visit",
  hydrotherapy: "water paani hip bath spinal bath sitz jet circulation chakkar",
  "mud-therapy": "mud mitti clay pack cooling skin acidity heat rash",
  "steam-bath": "steam bhaap sauna sweat detox fomentation swedana sinus cold cough stiffness",
  acupressure:
    "pressure point back pain kamar dard cervical neck sciatica joint ghutna spondylosis",
  sujok: "hand foot palm hath pair seed magnet correspondence numbness tingling sunn pan",
  "yoga-classes": "asana class morning flexibility strength balance obesity weight posture",
  "yoga-nidra": "sleep neend insomnia nidra guided rest deep relaxation",
  meditation: "dhyan meditation breathing anulom vilom bhramari sheetali focus anxiety",
  "reiki-healing": "energy healing aura chakra touch relaxation positive",
  "reiki-training":
    "course certificate class level 1 level 2 attunement training learn degree master",
  "past-life-regression":
    "hypnosis hypnotherapy past life regression fear phobia subconscious purva janam",
  srt: "srt clearing charts subconscious patterns blocks response therapy",
  "spiritual-therapy": "spiritual aatma soul counselling peace grief purpose forgiveness",
  "mental-wellbeing": "mental health depression mood sadness burnout anxiety mind counselling",
  "stress-management": "stress workplace tension headache sleep relief relaxation",
};

const HEALTH_CONCERNS = [
  {
    title: "Cervical Spondylosis",
    desc: "Cervical traction drills, acupressure, posture alignment, and herbal fomentation for neck stiffness and radiating ache.",
    tag: "Spine & Neck",
  },
  {
    title: "Back Pain & Lumbar Stiffness",
    desc: "Spinal hydrotherapy sprays, warm mud packs, and gentle restorative postures to ease lower-back tension.",
    tag: "Musculoskeletal",
  },
  {
    title: "Slip Disc & Disc Bulge Care",
    desc: "Conservative non-invasive alignment, gentle core stability work, and anti-inflammatory meal planning.",
    tag: "Spinal Health",
  },
  {
    title: "Sciatica Nerve Discomfort",
    desc: "Targeted meridian acupressure, gentle nerve-mobility stretches, and warm steam applications along affected pathways.",
    tag: "Nerve Relief",
  },
  {
    title: "Numbness & Tingling in Hands / Feet",
    desc: "Sujok micro-point stimulation, local arm/foot hydrotherapy baths, and circulation-focused packs.",
    tag: "Circulation & Nerve",
  },
  {
    title: "Digestive Concerns & Gut Sluggishness",
    desc: "Abdominal mud packs, Satvik diet adjustments, hip baths, and herbal infusions for acidity and constipation.",
    tag: "Gut Health",
  },
  {
    title: "Diabetes / Blood Sugar Support",
    desc: "Daily meal timing, low-glycemic seasonal food selection, gentle asanas, and stress reduction habits.",
    tag: "Metabolic Support",
  },
  {
    title: "High & Low Blood Pressure",
    desc: "Autonomic nervous regulation via Pranayama, relaxation packs, and sodium-balanced whole food nutrition.",
    tag: "Vascular Health",
  },
  {
    title: "Parkinson's Disease Supportive Care",
    desc: "Complementary gentle coordination drills, soothing relaxation work, and nervous-system friendly daily routines.",
    tag: "Neurological Care",
  },
  {
    title: "Polio-Related Mobility Concerns",
    desc: "Supportive hydrotherapy, non-strenuous passive joint mobilization, and daily comfort routines.",
    tag: "Mobility Support",
  },
  {
    title: "Mental Fatigue & Burnout",
    desc: "Yoga Nidra, private lifestyle consultations, breathwork, and rest schedules for anxiety and low mood.",
    tag: "Mental Wellbeing",
  },
  {
    title: "Sleep Imbalances & Chronic Stress",
    desc: "Rhythmic breathing practices, evening screen limits, and guided relaxation for deeper, uninterrupted sleep.",
    tag: "Rest & Recovery",
  },
];

const CLINIC_FACILITIES = [
  {
    title: "Hydrotherapy Suite",
    desc: "Equipped with dedicated spinal spray units, sitz/hip bath tubs, and temperature-controlled compresses.",
    icon: Droplets,
  },
  {
    title: "Mud Therapy Station",
    desc: "Hygienic earth preparation setup using mineral-rich, solar-treated clay packs mixed fresh daily.",
    icon: Layers,
  },
  {
    title: "Herbal Steam Bath Cabinet",
    desc: "Traditional wooden steam chamber built so your head stays outside in cool air during sessions.",
    icon: Flame,
  },
  {
    title: "Yoga & Meditation Hall",
    desc: "Ventilated practice room furnished with mats, cushions, and bolsters for asana, Pranayama, and Yoga Nidra.",
    icon: Sun,
  },
  {
    title: "Private Consultation Rooms",
    desc: "Closed doctor-patient chambers preserving complete privacy for medical report and habit reviews.",
    icon: HeartHandshake,
  },
  {
    title: "Step-Free Main Road Premises",
    desc: "Ground-floor entry on Sector I Main Road with wheelchair ramp and patient visitor parking.",
    icon: Shield,
  },
];

const STEPS = [
  {
    num: "01",
    title: "OPD Consultation",
    desc: "We review your health history, diagnostic reports, sleep, and daily schedule without rushing.",
  },
  {
    num: "02",
    title: "Structured Protocol",
    desc: "You receive a clear plan combining clinic therapies, Satvik food habits, and realistic daily timing.",
  },
  {
    num: "03",
    title: "In-Clinic & Home Practice",
    desc: "Therapies are delivered on-site while simple posture, diet, and breath routines carry over at home.",
  },
  {
    num: "04",
    title: "Follow-Up Review",
    desc: "Regular check-ins track symptom changes and update the protocol as your comfort improves.",
  },
];

export const Route = createFileRoute("/services")({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    const provider = clinicRef(origin);
    const courseLocation = {
      "@type": "Place",
      name: clinic.name,
      address: clinicAddressSchema(),
    };

    return buildPageMeta({
      origin,
      pathname: "/services",
      title: "Naturopathy Services & Therapies | Sanidhya, Lucknow",
      description:
        "Explore 23 therapies at Sanidhya Naturopathy Center, Jankipuram, Lucknow: OPD consultations, hydrotherapy, mud therapy, steam bath, acupressure, Sujok, yoga, and Reiki courses.",
      keywords:
        "Naturopathy services Lucknow, Hydrotherapy Jankipuram, Mud therapy Lucknow, Steam bath, Acupressure, Sujok therapy, Yoga classes Jankipuram, Reiki Level 1 2 Lucknow",
      schemas: [
        buildBreadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Naturopathy Services & Therapies at Sanidhya Naturopathy Center",
          description:
            "Complete catalog of 23 naturopathy consultations, water and mud therapies, acupressure, Sujok, yoga, and certified Reiki training in Jankipuram, Lucknow.",
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: DETAILED_SERVICES.length,
            itemListElement: DETAILED_SERVICES.map((svc, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              item: {
                "@type": "Service",
                name: svc.title,
                description: svc.description,
                serviceType: svc.category,
                provider,
              },
            })),
          },
        },
        {
          "@context": "https://schema.org",
          "@type": "Course",
          name: "Usui Reiki Level I Certificate Course (1st Degree)",
          description:
            "Foundational Usui Reiki workshop covering personal attunement, 12 hand positions, self-healing routines, and completion certification in Jankipuram, Lucknow.",
          provider,
          hasCourseInstance: {
            "@type": "CourseInstance",
            courseMode: "Onsite",
            location: courseLocation,
          },
        },
        {
          "@context": "https://schema.org",
          "@type": "Course",
          name: "Usui Reiki Level II Certificate Course (2nd Degree)",
          description:
            "Advanced Usui Reiki workshop covering traditional symbols, distance healing protocols, and practitioner ethics at Sanidhya Naturopathy Center, Lucknow.",
          provider,
          hasCourseInstance: {
            "@type": "CourseInstance",
            courseMode: "Onsite",
            location: courseLocation,
          },
        },
      ],
    });
  },
  component: ServicesPage,
});

const SPECIALIZED_GUIDES = [
  {
    to: "/treatments/naturopathy" as const,
    en: "Naturopathy Consultation & Panchamahabhuta",
    hi: "प्राकृतिक चिकित्सा व पंचमहाभूत",
  },
  {
    to: "/treatments/hydrotherapy-mud-therapy" as const,
    en: "Hydrotherapy, Mud & Steam Bath",
    hi: "जल चिकित्सा, मिट्टी लेप व स्टीम बाथ",
  },
  {
    to: "/treatments/acupressure-sujok-lucknow" as const,
    en: "Acupressure & Sujok Therapy",
    hi: "एक्यूप्रेशर व सुजोक चिकित्सा",
  },
  {
    to: "/treatments/spine-back-pain" as const,
    en: "Spine, Slip Disc & Sciatica",
    hi: "रीढ़, स्लिप डिस्क व साइटिका",
  },
  {
    to: "/treatments/gut-metabolic-care" as const,
    en: "Digestive, Sugar & BP Care",
    hi: "पाचन, शुगर व बीपी देखभाल",
  },
  {
    to: "/treatments/diet-nutrition" as const,
    en: "Satvik Diet & Nutrition",
    hi: "सात्विक आहार व पोषण",
  },
  {
    to: "/treatments/yoga-reiki-lucknow" as const,
    en: "Yoga, Nidra & Pranayama",
    hi: "योग, योग निद्रा व प्राणायाम",
  },
  {
    to: "/treatments/reiki-healing-lucknow" as const,
    en: "Usui Reiki Healing & Level I–II",
    hi: "उसुई रेकी हीलिंग व लेवल I–II",
  },
];

function ServicesPage() {
  const { pick } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [query, setQuery] = useState("");

  const queryWords = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matchesQuery = (s: ServiceDetail) => {
    if (queryWords.length === 0) return true;
    const haystack =
      `${s.title} ${s.description} ${s.benefits.join(" ")} ${SEARCH_KEYWORDS[s.id] ?? ""}`.toLowerCase();
    return queryWords.every((w) => haystack.includes(w));
  };

  const filteredServices = DETAILED_SERVICES.filter(
    (s) => (activeCategory === "all" || s.category === activeCategory) && matchesQuery(s),
  );
  const isSearching = queryWords.length > 0;

  return (
    <div className="pt-20 sm:pt-24">
      {/* Architectural Editorial Subpage Header */}
      <section className="border-b border-beige bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-muted-foreground">
            <Link to="/" className="hover:text-forest">
              {pick("Home", "होम")}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-forest">{pick("Services", "सेवाएं व थैरेपी")}</span>
          </nav>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
                {pick(
                  "23 Natural Modalities · Jankipuram, Lucknow",
                  "23 प्राकृतिक थैरेपी व सेवाएं · जानकीपुरम, लखनऊ",
                )}
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-forest sm:text-5xl lg:text-6xl">
                {pick("Therapies, yoga, and", "प्राकृतिक चिकित्सा, योग एवं")}{" "}
                <span className="italic text-gold-deep">
                  {pick("clinical consultations", "विशेषज्ञ परामर्श")}
                </span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {pick(
                  "Every treatment begins with an in-person or video evaluation with Dr. Kamal Kishore, pairing traditional naturopathy suites with practical daily habits.",
                  "प्रत्येक उपचार की शुरुआत डॉ. कमल किशोर द्वारा व्यक्तिगत जांच से होती है, जिसमें पारंपरिक थैरेपी और दैनिक दिनचर्या को जोड़ा जाता है।",
                )}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/booking"
              preload="render"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
            >
              <span>{pick("Book OPD Consultation", "OPD परामर्श बुक करें")}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={clinic.phoneHref}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-forest/25 bg-white px-5 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
            >
              <Phone className="h-4 w-4 text-gold-deep" aria-hidden="true" />
              <span>{pick(`Call ${clinic.phoneDisplay}`, `कॉल ${clinic.phoneDisplay}`)}</span>
            </a>
            <Link
              to="/consultation-fees"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-forest/25 bg-white px-5 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
            >
              {pick("OPD Fees (₹600)", "OPD शुल्क (₹600)")}
            </Link>
            <Link
              to="/facilities"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-forest/25 bg-white px-5 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
            >
              {pick("Clinic Facilities", "क्लिनिक सुविधाएं")}
            </Link>
            <a
              href={whatsappLink(
                "Hello Sanidhya Naturopathy Center, I would like to enquire about your therapy services.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center px-3 text-sm font-semibold text-forest underline decoration-forest/30 underline-offset-4 hover:text-gold-deep"
            >
              {pick("WhatsApp enquiry", "व्हाट्सएप पर पूछें")}
            </a>
          </div>

          <div className="mt-8 border-t border-beige pt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-deep">
              {pick("Dedicated Therapy & Condition Guides", "विशेष रोग व थैरेपी मार्गदर्शिका")}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {SPECIALIZED_GUIDES.map((g) => (
                <Link
                  key={g.to}
                  to={g.to}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-forest/20 bg-white px-4 text-xs font-semibold text-forest transition-colors hover:border-forest hover:bg-ivory"
                >
                  <span>{pick(g.en, g.hi)}</span>
                  <ArrowRight className="h-3 w-3 text-gold-deep" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>

          {/* Search & Category Filter Controls */}
          <div className="mt-10 border-t border-beige pt-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="w-full lg:max-w-md">
                <label htmlFor="service-search" className="sr-only">
                  Search services by therapy or symptom
                </label>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-deep"
                    aria-hidden="true"
                  />
                  <input
                    id="service-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search — e.g. kamar dard, neend, steam, yoga…"
                    className="min-h-[46px] w-full rounded-full border border-forest/20 bg-white py-2.5 pl-11 pr-11 text-sm text-charcoal placeholder:text-muted-foreground outline-none transition-colors focus:border-forest [&::-webkit-search-cancel-button]:hidden"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                      className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-beige/70 hover:text-forest"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              <div
                className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-x-visible sm:px-0 sm:pb-0"
                role="tablist"
                aria-label="Filter services by category"
              >
                {CATEGORIES.map((cat) => {
                  const count =
                    cat.id === "all"
                      ? DETAILED_SERVICES.length
                      : DETAILED_SERVICES.filter((s) => s.category === cat.id).length;
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(cat.id)}
                      className={cn(
                        "flex min-h-[44px] shrink-0 snap-start items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "border border-beige bg-white text-forest hover:border-forest/30 hover:bg-ivory",
                      )}
                    >
                      <span>
                        {cat.label} ({count})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Directory */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col justify-between gap-3 border-b border-beige pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
                Service Directory
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-semibold text-forest sm:text-3xl">
                {CATEGORIES.find((c) => c.id === activeCategory)?.label ?? "All Services"}
              </h2>
            </div>
            <p className="text-sm font-medium text-muted-foreground tabular-nums" role="status">
              Showing {filteredServices.length} of {DETAILED_SERVICES.length} modalities
              {isSearching ? ` matching "${query.trim()}"` : ""}
            </p>
          </div>

          {filteredServices.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {filteredServices.map((service) => {
                const Icon = ICONS[service.icon] ?? Leaf;
                const hi = SERVICES_HI[service.id];
                return (
                  <article
                    key={service.id}
                    id={service.id}
                    className="flex h-full flex-col justify-between rounded-2xl border border-beige bg-white p-6 transition-colors hover:border-forest/30 sm:p-7"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-beige bg-cream text-forest">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div className="inline-flex items-center gap-1.5 rounded-full border border-beige bg-ivory px-3 py-1 text-xs font-medium text-forest">
                          <Clock className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                          <span>{service.duration}</span>
                        </div>
                      </div>

                      <h3 className="mt-5 font-display text-2xl font-semibold text-forest">
                        {pick(service.title, hi?.title || service.title)}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {pick(service.description, hi?.description || service.description)}
                      </p>

                      <div className="mt-5 border-t border-beige pt-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                          Key Benefits
                        </p>
                        <ul className="mt-2.5 space-y-2">
                          {service.benefits.map((b) => (
                            <li key={b} className="flex items-start gap-2 text-sm text-charcoal">
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                                aria-hidden="true"
                              />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <p className="mt-4 border-l-2 border-beige pl-3.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        <span className="font-semibold text-forest">Session format: </span>
                        {service.whatToExpect}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-col gap-3 border-t border-beige pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <Link
                        to="/booking"
                        search={{ reason: service.title }}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
                      >
                        <span>{pick("Book Consultation", "परामर्श बुक करें")}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <a
                        href={clinic.phoneHref}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-gold-deep"
                      >
                        <Phone className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                        <span>{pick("Ask by Phone", "फ़ोन पर पूछें")}</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mx-auto max-w-xl rounded-2xl border border-beige bg-white p-10 text-center">
              <Search className="mx-auto h-7 w-7 text-gold-deep" aria-hidden="true" />
              <h3 className="mt-4 font-display text-2xl font-semibold text-forest">
                No services found
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {isSearching
                  ? `Nothing matches "${query.trim()}" in this category. Try another keyword or call the clinic desk.`
                  : "No services match this filter right now."}
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveCategory("all");
                }}
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
              >
                Show all services
              </button>
            </div>
          )}

          {/* Advisory Notice */}
          <div className="mt-10 flex items-start gap-3.5 rounded-xl border border-beige bg-cream p-5">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
              <strong className="font-semibold text-forest">Advisory Note: </strong>
              These services represent naturopathic, yogic, and supportive therapies reviewed
              individually at consultation. Please bring prior blood reports, imaging, or
              prescriptions if you are managing an existing medical condition.
            </p>
          </div>
        </div>
      </section>

      {/* Reiki Training & Certificate Courses */}
      <section className="border-y border-beige bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            align="left"
            eyebrow="Certified Usui Reiki Courses"
            title={
              <>
                Reiki Training &amp;{" "}
                <span className="italic text-gold-deep">Certificate Batches</span>
              </>
            }
            description="Structured Level I and Level II Usui Reiki workshops taught in person at Sanidhya Naturopathy Center, Jankipuram."
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <Reveal>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-beige bg-white p-7 sm:p-9">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-beige bg-cream text-forest">
                      <Sparkles className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-beige bg-ivory px-3 py-1 text-xs font-semibold uppercase tracking-wider text-forest">
                      First Degree
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-semibold text-forest sm:text-3xl">
                    Reiki Level I Course <span className="text-gold-deep">(1st Degree)</span>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    Foundational initiation into Usui Reiki, covering hand sensitivity, chakra
                    basics, and daily self-healing protocols for family and personal use.
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-beige pt-5 text-sm text-charcoal">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                        aria-hidden="true"
                      />
                      <span>In-person attunement sessions at our Jankipuram center</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                        aria-hidden="true"
                      />
                      <span>12 foundational hand positions for self-care and family practice</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                        aria-hidden="true"
                      />
                      <span>Chakra alignment drills and grounding hygiene</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                        aria-hidden="true"
                      />
                      <span>Printed study manual and Level I Certificate of Completion</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-beige pt-6">
                  <Link
                    to="/booking"
                    search={{ reason: "Reiki Training (Level I & II)" }}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
                  >
                    <span>Enquire for Level I Batches</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <span className="text-xs font-medium text-muted-foreground">
                    Weekend &amp; weekday batches
                  </span>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.08}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-forest/25 bg-white p-7 sm:p-9">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold-deep/30 bg-ivory text-gold-deep">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-gold-deep/30 bg-ivory px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold-deep">
                      Second Degree
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-semibold text-forest sm:text-3xl">
                    Reiki Level II Course <span className="text-gold-deep">(2nd Degree)</span>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    Advanced practitioner training introducing the three traditional Usui symbols,
                    distance methods, and structured client care protocols.
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-beige pt-5 text-sm text-charcoal">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                        aria-hidden="true"
                      />
                      <span>Second-degree attunement and guided practical exchange</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                        aria-hidden="true"
                      />
                      <span>
                        Three sacred Usui symbols: Cho Ku Rei, Sei He Ki, and Hon Sha Ze Sho Nen
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                        aria-hidden="true"
                      />
                      <span>Absent and distance session methods across locations</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                        aria-hidden="true"
                      />
                      <span>Practitioner ethics, session logs, and Level II Certificate</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-beige pt-6">
                  <Link
                    to="/booking"
                    search={{ reason: "Reiki Training (Level I & II)" }}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-forest px-6 text-sm font-semibold text-ivory transition-colors hover:bg-forest-deep"
                  >
                    <span>Enquire for Level II Batches</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <span className="text-xs font-medium text-muted-foreground">
                    Prerequisite: Reiki Level I
                  </span>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Health-Concern Enquiry Matrix */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            align="left"
            eyebrow="Clinical Focus Areas"
            title={
              <>
                Health Concerns We <span className="italic text-gold-deep">Support Naturally</span>
              </>
            }
            description="Every enquiry starts with an individualized OPD evaluation combining diet correction, water or mud therapy, acupressure, and restorative habits."
          />

          <div className="mt-12 grid overflow-hidden rounded-2xl border border-beige bg-white sm:grid-cols-2 lg:grid-cols-3">
            {HEALTH_CONCERNS.map((concern) => (
              <div
                key={concern.title}
                className="flex flex-col justify-between border-b border-r border-beige p-6 transition-colors hover:bg-ivory/60"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-wider text-gold-deep">
                    <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                    {concern.tag}
                  </span>
                  <h3 className="mt-2.5 font-display text-xl font-semibold text-forest">
                    {concern.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {concern.desc}
                  </p>
                </div>
                <div className="mt-4 pt-2">
                  <Link
                    to="/booking"
                    search={{ reason: concern.title }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest transition-colors hover:text-gold-deep"
                  >
                    <span>Enquire for this concern</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex items-start gap-4 rounded-xl border border-gold-deep/25 bg-cream p-6">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-charcoal sm:text-sm">
              <strong className="font-semibold text-forest">
                Important Ethical &amp; Medical Advisory:{" "}
              </strong>
              The areas listed above describe supportive naturopathic, yogic, and lifestyle
              consultations. They do not replace emergency medicine, surgery, or primary medical
              diagnosis. Never discontinue prescribed medication without consulting your treating
              physician.
            </p>
          </div>
        </div>
      </section>

      {/* Clinic Facilities */}
      <section className="border-t border-beige bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            align="left"
            eyebrow="On-Site Infrastructure"
            title={
              <>
                Therapy Suites &amp;{" "}
                <span className="italic text-gold-deep">Clinic Facilities</span>
              </>
            }
            description="Dedicated rooms in Sector I, Jankipuram designed for clean, private sessions across every naturopathy modality."
          />

          <Reveal delay={0.08} className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {CLINIC_FACILITIES.map((facility) => {
              const Icon = facility.icon;
              return (
                <div key={facility.title} className="border-t border-beige pt-6">
                  <div className="flex items-center gap-3">
                    <Icon className="h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
                    <h3 className="font-display text-xl font-semibold text-forest">
                      {facility.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {facility.desc}
                  </p>
                </div>
              );
            })}
          </Reveal>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              to="/facilities"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-forest/25 bg-white px-5 text-xs font-semibold text-forest transition-colors hover:bg-ivory"
            >
              <span>
                {pick("Inspect therapy rooms & facilities", "सभी चिकित्सा कक्ष व सुविधाएं देखें")}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
            </Link>
            <Link
              to="/consultation-fees"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-forest/25 bg-white px-5 text-xs font-semibold text-forest transition-colors hover:bg-ivory"
            >
              <span>
                {pick(
                  "View transparent OPD & therapy fee guide",
                  "OPD एवं थैरेपी शुल्क विवरण देखें",
                )}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Real Clinical Case Documentation */}
      <ClinicalCases />

      {/* 4-Step Clinic Process */}
      <section className="bg-forest py-20 text-ivory sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            tone="light"
            align="left"
            eyebrow="How Care Is Structured"
            title={
              <>
                Four Clear Steps from <span className="italic text-gold">Visit to Recovery</span>
              </>
            }
            description="Gradual, practical steps built around clear assessment and consistent home routines."
          />

          <Reveal delay={0.08} className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => (
              <div key={step.num} className="border-t border-ivory/20 pt-6">
                <span className="font-display text-4xl font-semibold text-gold tabular-nums">
                  {step.num}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-ivory">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/80">{step.desc}</p>
              </div>
            ))}
          </Reveal>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              to="/facilities"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-forest/25 bg-white px-5 text-xs font-semibold text-forest transition-colors hover:bg-ivory"
            >
              <span>
                {pick("Inspect therapy rooms & facilities", "सभी चिकित्सा कक्ष व सुविधाएं देखें")}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
            </Link>
            <Link
              to="/consultation-fees"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-forest/25 bg-white px-5 text-xs font-semibold text-forest transition-colors hover:bg-ivory"
            >
              <span>
                {pick(
                  "View transparent OPD & therapy fee guide",
                  "OPD एवं थैरेपी शुल्क विवरण देखें",
                )}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-beige bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <SectionHeading
            eyebrow="Direct Guidance"
            title={
              <>
                Not sure which therapy fits{" "}
                <span className="italic text-gold-deep">your concern</span>?
              </>
            }
            description="Speak directly with the clinic desk or book an OPD assessment with Dr. Kamal Kishore to map out the right starting plan."
          />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4">
            <Link
              to="/booking"
              preload="render"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
            >
              <span>Book OPD Assessment</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={clinic.phoneHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-forest/25 bg-white px-6 text-sm font-semibold text-forest transition-colors hover:bg-cream"
            >
              <Phone className="h-4 w-4 text-gold-deep" aria-hidden="true" />
              <span>Call {clinic.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
