/**
 * Single source of truth for verified clinic information shown on the website.
 */

export const clinic = {
  name: "Sanidhya Naturopathy Center",
  category: "Naturopathy Clinic",
  careFormat: "OPD Day-Care Clinic (No Inpatient / Residential Stay)",
  tagline: "Naturopathy & Holistic Wellness",
  description:
    "A welcoming ground-floor naturopathy clinic in Sector I, Jankipuram, Lucknow led by Dr. Kamal Kishore, offering 45–60 minute OPD consultations, hydrotherapy, mud therapy, herbal steam bath, acupressure, Sujok, therapeutic yoga, and Usui Reiki courses.",
  address: {
    line1: "H-D/98, Sector I Main Road",
    line2: "Sector I, Janki Vihar Colony",
    area: "Jankipuram",
    city: "Lucknow",
    state: "Uttar Pradesh",
    pin: "226021",
  },
  phoneDisplay: "+91 94150 26684",
  phoneHref: "tel:+919415026684",
  whatsappNumber: "919415026684",
  mapsUrl: "https://www.google.com/maps/place/?q=place_id:ChIJJ80omK1XmTkRSp7MzWn02MU",
  reviewsUrl: "https://search.google.com/local/reviews?placeid=ChIJJ80omK1XmTkRSp7MzWn02MU",
  rating: 4.7,
  reviewCount: 48,
  consultationFee: 600,
  consultationDuration: "45–60 minutes",
  timezone: "Asia/Kolkata",
  accessibility: "A wheelchair-accessible entrance and parking are available for visitors.",
  /** Optional GBP-verified coordinates; keep undefined until verified directly from GBP pin. */
  geo: undefined as { latitude: number; longitude: number } | undefined,
} as const;

export const fullAddress = `${clinic.address.line1}, ${clinic.address.line2}, ${clinic.address.area}, ${clinic.address.city}, ${clinic.address.state} ${clinic.address.pin}`;

export const hours = [
  { day: "Monday", open: "10:00", close: "21:30" },
  { day: "Tuesday", open: "10:00", close: "21:30" },
  { day: "Wednesday", open: "10:00", close: "21:30" },
  { day: "Thursday", open: "10:00", close: "21:30" },
  { day: "Friday", open: "10:00", close: "21:30" },
  { day: "Saturday", open: "10:00", close: "21:30" },
  { day: "Sunday", open: "10:00", close: "14:00" },
] as const;

/** Formats a 24h "HH:mm" string as e.g. "9:30 PM" (en-IN). */
export function formatTime(hhmm: string): string {
  const bits = hhmm.split(":");
  const h = Number(bits[0] ?? 0);
  const m = Number(bits[1] ?? 0);
  const ampm = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, "0")} ${ampm}`;
}

const dayMinutes = (hhmm: string) => {
  const bits = hhmm.split(":");
  const h = Number(bits[0] ?? 0);
  const m = Number(bits[1] ?? 0);
  return h * 60 + m;
};

/** Accurate open/closed status in the clinic's own time zone. */
export function getOpenStatus(now: Date = new Date()): {
  open: boolean;
  label: string;
} {
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: clinic.timezone,
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const parts = Object.fromEntries(fmt.formatToParts(now).map((p) => [p.type, p.value]));
  const weekday = parts["weekday"] as string;
  let h = Number(parts["hour"]);
  if (h === 24) h = 0; // some engines return "24" at midnight
  const nowMins = h * 60 + Number(parts["minute"]);

  const today = hours.find((d) => d.day === weekday);
  if (today) {
    const open = dayMinutes(today.open);
    const close = dayMinutes(today.close);
    if (nowMins >= open && nowMins < close) {
      return { open: true, label: `Open now · closes ${formatTime(today.close)}` };
    }
    if (nowMins < open) {
      return { open: false, label: `Closed · opens today at ${formatTime(today.open)}` };
    }
  }
  for (let i = 1; i <= 7; i++) {
    const next = hours[(hours.findIndex((d) => d.day === weekday) + i) % 7];
    if (next) {
      const when = i === 1 ? "tomorrow" : next.day;
      return { open: false, label: `Closed · opens ${when} at ${formatTime(next.open)}` };
    }
  }
  return { open: false, label: "" };
}

export const defaultWhatsappEnquiry =
  "Hello Sanidhya Naturopathy Center, I would like to enquire about an appointment. Please share the available timings.";

export function whatsappLink(message: string = defaultWhatsappEnquiry): string {
  return `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Verified clinic service categories rendered in the Services directory.
 */
export type ServiceItem = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

export const services: ServiceItem[] = [
  {
    id: "consultation",
    title: "Naturopathy Consultation",
    description:
      "A private evaluation of your sleep, digestion, stress, and medical history to identify underlying lifestyle factors.",
    icon: "leaf",
  },
  {
    id: "wellness-guidance",
    title: "Natural Wellness Guidance",
    description:
      "Practical daily guidance rooted in natural living: sleep timing, hydration, sun exposure, and sustainable habits.",
    icon: "sprout",
  },
  {
    id: "lifestyle-counselling",
    title: "Lifestyle & Wellness Counselling",
    description:
      "Structured support to understand how daily habits affect energy levels, with practical adjustments for your schedule.",
    icon: "heart",
  },
  {
    id: "yoga-relaxation",
    title: "Yoga & Relaxation Guidance",
    description:
      "Gentle yoga postures and guided relaxation practices introduced at a comfortable pace for your physical capacity.",
    icon: "flower",
  },
  {
    id: "diet-nutrition",
    title: "Diet & Nutrition Guidance",
    description:
      "Seasonal nutritional planning built around fresh, easily digestible Satvik meals suited to everyday Indian kitchens.",
    icon: "salad",
  },
  {
    id: "stress-mindfulness",
    title: "Stress Management & Mindfulness",
    description:
      "Focused breathing exercises and mindfulness routines to steady an overworked nervous system and improve rest.",
    icon: "wind",
  },
  {
    id: "holistic-planning",
    title: "Integrated Care Planning",
    description:
      "A structured monthly care plan combining diet, daily routine, joint mobility, and relaxation in one clear schedule.",
    icon: "compass",
  },
  {
    id: "followups",
    title: "Follow-up Consultations",
    description:
      "Scheduled check-ins to review symptom changes, resolve practical hurdles, and adjust your care protocol.",
    icon: "calendar",
  },
  {
    id: "hydrotherapy",
    title: "Hydrotherapy",
    description:
      "Water-based applications including hip baths, spinal sprays, and cold-warm compresses to stimulate circulation and digestion.",
    icon: "droplets",
  },
  {
    id: "mud-therapy",
    title: "Mud Therapy",
    description:
      "Solar-prepared clay packs applied locally to cool metabolic heat, soothe acidity, and ease abdominal or joint discomfort.",
    icon: "layers",
  },
  {
    id: "steam-bath",
    title: "Steam Bath",
    description:
      "Individual herbal steam chamber sessions designed to encourage perspiration, ease muscular stiffness, and clear congestion.",
    icon: "flame",
  },
  {
    id: "acupressure",
    title: "Acupressure",
    description:
      "Targeted manual pressure along meridian pathways to relieve cervical stiffness, lumbar pain, and localized muscular tension.",
    icon: "hand",
  },
  {
    id: "sujok",
    title: "Sujok Therapy",
    description:
      "Hand and foot correspondence therapy using gentle probes, micro-magnets, and seeds to support joint and nerve relief.",
    icon: "sparkles",
  },
  {
    id: "yoga-classes",
    title: "Regular Yoga Classes",
    description:
      "Guided daily asana sessions focused on joint mobility, spinal flexibility, posture alignment, and steady breathing.",
    icon: "sun",
  },
  {
    id: "yoga-nidra",
    title: "Yoga Nidra",
    description:
      "Guided conscious relaxation that systematically releases muscular and mental tension to support restorative sleep.",
    icon: "moon",
  },
  {
    id: "meditation",
    title: "Meditation & Breathwork",
    description:
      "Classical Pranayama and quiet stillness practices designed to steady respiration, lower mental fatigue, and improve focus.",
    icon: "brain",
  },
  {
    id: "reiki-healing",
    title: "Reiki Healing",
    description:
      "Non-invasive energy sessions aimed at easing emotional strain, quietening the nervous system, and supporting recovery.",
    icon: "sparkles",
  },
  {
    id: "reiki-training",
    title: "Reiki Training (Level I & II)",
    description:
      "Certified Level I and Level II Usui Reiki training covering traditional attunements, hand positions, and practice protocols.",
    icon: "award",
  },
  {
    id: "past-life-regression",
    title: "Past Life Regression",
    description:
      "Guided meditative sessions exploring subconscious patterns to address persistent fears and gain emotional clarity.",
    icon: "history",
  },
  {
    id: "srt",
    title: "S.R.T. (Spiritual Response Therapy)",
    description:
      "Structured consultation sessions using chart-guided inquiry to identify and release recurring emotional blocks.",
    icon: "shield",
  },
  {
    id: "spiritual-therapy",
    title: "Spiritual Therapy",
    description:
      "Contemplative counselling focused on emotional grounding, personal clarity, and steadier everyday perspective.",
    icon: "heart-handshake",
  },
  {
    id: "mental-wellbeing",
    title: "Mental Wellbeing Consultation",
    description:
      "Confidential consultations addressing anxiety, fatigue, and burnout through practical sleep and lifestyle adjustments.",
    icon: "smile",
  },
  {
    id: "stress-management",
    title: "Stress Management Guidance",
    description:
      "Practical protocols combining brief workplace breathing routines, evening wind-down habits, and sleep hygiene.",
    icon: "wind",
  },
];

/**
 * Health-concern enquiry categories from the clinic brochure.
 * Note: These are enquiry categories for natural, lifestyle, and yogic guidance,
 * not medical diagnoses, promises of cure, or replacements for conventional care.
 */
export const HEALTH_CONCERN_ENQUIRIES = [
  "Cervical Spondylosis",
  "Back Pain",
  "Polio-related Concerns",
  "Parkinson's Disease",
  "High and Low Blood Pressure",
  "Digestive Concerns",
  "Diabetes / Blood Sugar Support",
  "Numbness or Tingling in Hands and Feet",
  "Slip Disc",
  "Sciatica",
  "Mental Health Concerns",
  "Stress, Fatigue & Sleep",
  "Weight Management & Detox",
  "Reiki Healing & Training Courses",
  "Hydrotherapy & Steam Bath Enquiry",
] as const;
