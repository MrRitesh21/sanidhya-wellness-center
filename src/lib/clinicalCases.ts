import scoliosisSpineAlignment from "@/assets/scoliosis-spine-alignment-therapy.webp";
import lumbarSpineAdjustment from "@/assets/lumbar-spine-adjustment-treatment.webp";
import scoliosisLumbarPre from "@/assets/scoliosis-lumbar-curvature-pre-treatment.webp";
import scoliosisSevereListBefore from "@/assets/scoliosis-severe-spinal-list-before.webp";
import scoliosisSpinalAfter from "@/assets/scoliosis-spinal-alignment-after.webp";
import spineFlexibilityRehab from "@/assets/spine-flexibility-rehabilitation-exercise.webp";
import varicoseVeinsBeforeAfter from "@/assets/varicose-veins-before-after-15-days.webp";
import eyeHemorrhageHematoma from "@/assets/eye-hemorrhage-hematoma-recovery-case.webp";
import chronicVaricoseBilateral from "@/assets/chronic-varicose-spider-veins-bilateral.webp";
import clubfootCtevInversion from "@/assets/bilateral-clubfoot-ctev-inversion.webp";
import pediatricStrabismusSquint from "@/assets/pediatric-strabismus-squint-treatment.webp";
import clubfootNeuromuscularTherapy from "@/assets/clubfoot-neuromuscular-alignment-therapy.webp";

export interface CaseImage {
  src: string;
  title: string;
  stage: "before" | "after" | "procedure" | "progress";
  stageLabel: string;
  description: string;
  width: number;
  height: number;
  aspect?: string;
}

export interface ClinicalCase {
  id: string;
  category: "spine" | "veins" | "pediatric" | "trauma";
  categoryLabel: string;
  title: string;
  hindiTitle: string;
  summary: string;
  problem: string;
  therapyApproach: string;
  resultsKey: string[];
  timeline: string;
  images: CaseImage[];
  enquiryMessage: string;
}

export const CLINICAL_CASES: ClinicalCase[] = [
  {
    id: "scoliosis-spine-correction",
    category: "spine",
    categoryLabel: "Spine & Posture",
    title: "Severe Sciatic Scoliosis & Lumbar Curvature Realignment",
    hindiTitle: "रीढ़ की हड्डी का गंभीर टेढ़ापन व साइटिका दर्द निवारण",
    summary:
      "A young adult presented with acute lateral spinal tilt (functional sciatic scoliosis), uneven pelvic alignment, and severe back pain. Documented before-and-after posture changes following non-surgical manual spine mobilization, acupressure, and corrective exercises. Individual recovery depends on structural vs. functional cause.",
    problem:
      "Marked right-sided trunk tilt with lateral spinal displacement, paraspinal muscle spasm, and severe functional restriction preventing upright walking.",
    therapyApproach:
      "Naturopathic manual spinal mobilization, Sujok acupressure reflex stimulation, gentle traction, and personalized corrective yoga asanas (complementary to orthopedic evaluation where indicated).",
    resultsKey: [
      "Observed return toward neutral upright posture without surgery in a functional sciatic tilt case",
      "Markedly reduced sciatic discomfort and paraspinal guarding across clinic sessions",
      "Restored active spinal flexion and mobility during follow-up assessment",
    ],
    timeline: "Structured In-Clinic Sessions",
    enquiryMessage:
      "Hello Sanidhya Naturopathy Center, I would like to consult the doctor regarding Scoliosis / Spine Alignment & Back Pain treatment.",
    images: [
      {
        src: scoliosisSevereListBefore,
        title: "Initial Standing Posture (Before)",
        stage: "before",
        stageLabel: "Before Treatment",
        width: 576,
        height: 1280,
        description:
          "Severe lateral trunk deviation to the right with prominent lumbar spinal curvature and pelvic tilt.",
      },
      {
        src: scoliosisSpinalAfter,
        title: "Standing Realignment (After)",
        stage: "after",
        stageLabel: "After Realignment",
        width: 576,
        height: 1280,
        description:
          "Significant spinal straightening achieved; trunk is centered over the pelvis with balanced shoulders.",
      },
      {
        src: scoliosisLumbarPre,
        title: "Lumbar Curvature Pre-Assessment",
        stage: "progress",
        stageLabel: "Pre-Assessment",
        width: 576,
        height: 1280,
        description:
          "Oblique view capturing deep lumbar distortion and asymmetrical paraspinal muscle contraction.",
      },
      {
        src: scoliosisSpineAlignment,
        title: "Spinal Adjustment Session",
        stage: "procedure",
        stageLabel: "Doctor Therapy Session",
        width: 576,
        height: 1280,
        description:
          "Doctor administering targeted spinal mobilization and therapeutic pressure along affected vertebrae.",
      },
      {
        src: lumbarSpineAdjustment,
        title: "Lower Spine Decompression",
        stage: "procedure",
        stageLabel: "Lumbar Adjustment",
        width: 576,
        height: 1280,
        description:
          "Gentle non-invasive decompression technique restoring segmental lumbar mobility and reducing disc strain.",
      },
      {
        src: spineFlexibilityRehab,
        title: "Flexibility & Rehab Forward Bend",
        stage: "progress",
        stageLabel: "Rehabilitation Assessment",
        width: 576,
        height: 1280,
        description:
          "Patient demonstrating restored forward spinal flexion and balanced paraspinal muscular symmetry on yoga mat.",
      },
    ],
  },
  {
    id: "varicose-spider-veins",
    category: "veins",
    categoryLabel: "Circulation & Veins",
    title: "Varicose Veins & Reticular Spider Vein Support (15-Day Case Record)",
    hindiTitle: "वेरिकोज़ वेंस व नसों का नीलापन (15-दिवसीय क्लिनिकल अवलोकन)",
    summary:
      "Documented 15-day observational record of visible reticular spider veins and venous heaviness managed alongside hydrotherapy, cooling clay packs, and circulatory support routines. Individual vascular outcomes vary and severe venous insufficiency warrants vascular specialist assessment.",
    problem:
      "Prominent purple/blue spider web veins on the calves, heavy legs, persistent aching, and poor microcirculation.",
    therapyApproach:
      "Targeted alternating hot & cold Hydrotherapy (Jal Chikitsa), cooling mud wraps to reduce local warmth, and lifestyle/elevation guidance.",
    resultsKey: [
      "Visible fading of superficial reticular spider veins documented over 15 days",
      "Reported relief from leg heaviness, cramps, and evening discomfort",
      "Non-invasive outpatient support protocol (no claims of universal cure)",
    ],
    timeline: "Rapid 15-Day Improvement",
    enquiryMessage:
      "Hello Sanidhya Naturopathy Center, I am looking for non-surgical natural treatment for Varicose Veins / Spider Veins.",
    images: [
      {
        src: varicoseVeinsBeforeAfter,
        title: "Clinical 15-Day Before & After",
        stage: "after",
        stageLabel: "15-Day Direct Comparison",
        width: 1280,
        height: 1280,
        description:
          "Left: Dark engorged spider veins before treatment. Right: Visible fading and clearer skin tone after 15 days of natural therapy.",
      },
      {
        src: chronicVaricoseBilateral,
        title: "Chronic Bilateral Presentation",
        stage: "before",
        stageLabel: "Bilateral Clinical Case",
        width: 576,
        height: 1280,
        description:
          "Elderly patient with extensive bilateral reticular venous congestion undergoing the clinic's venous recovery protocol.",
      },
    ],
  },
  {
    id: "pediatric-clubfoot-ctev",
    category: "pediatric",
    categoryLabel: "Pediatric & Orthopedic",
    title: "Pediatric Bilateral Clubfoot (CTEV) Neuromuscular Mobilization",
    hindiTitle: "बच्चों में पैर का मुड़ना (Clubfoot / CTEV) प्राकृतिक सुधार",
    summary:
      "Observational record of supportive gentle neuromuscular mobilization and tendon stretching for a pediatric inward foot-turning presentation. Congenital CTEV normally requires early pediatric orthopedic assessment (such as Ponseti serial casting); clinic sessions are offered strictly as gentle supportive care alongside specialist guidance.",
    problem:
      "Bilateral inward inversion of the feet and restricted ankle dorsiflexion limiting comfortable foot placement.",
    therapyApproach:
      "Gentle practitioner-guided manual joint mobilization, soft-tissue stretching, Sujok reflexology, and parent-guided passive movement exercises alongside orthopedic follow-up.",
    resultsKey: [
      "Gradual improvement in foot flexibility and resting alignment observed across sessions",
      "Gentle, child-tolerant passive mobilization without forceful manipulation",
      "Supportive rehabilitation coordinated with family and specialist care",
    ],
    timeline: "Progressive Rehabilitation",
    enquiryMessage:
      "Hello Sanidhya Naturopathy Center, I would like to consult the doctor regarding pediatric Clubfoot (CTEV) natural therapy.",
    images: [
      {
        src: clubfootCtevInversion,
        title: "Bilateral Inward Inversion (CTEV)",
        stage: "before",
        stageLabel: "Clinical Presentation",
        width: 720,
        height: 1280,
        description:
          "Severe bilateral inward turning and inversion of both feet prior to manual therapy.",
      },
      {
        src: clubfootNeuromuscularTherapy,
        title: "Doctor Mobilization Session",
        stage: "procedure",
        stageLabel: "Doctor Manual Therapy",
        width: 720,
        height: 1280,
        description:
          "Doctor performing precise neuromuscular alignment and ankle joint mobilization on the clinic bed.",
      },
    ],
  },
  {
    id: "subconjunctival-hematoma-recovery",
    category: "trauma",
    categoryLabel: "Trauma & Tissue Healing",
    title: "Subconjunctival Eye Hemorrhage & Facial Hematoma Healing",
    hindiTitle: "आंख की लालिमा (खून जमना) व चेहरे की चोट/सूजन की त्वरित रिकवरी",
    summary:
      "Observational recovery record after accidental facial contusion and subconjunctival hemorrhage. Once emergency ophthalmologic screening ruled out intraocular injury, supportive cold herbal hydro-compresses and rest routines were provided alongside natural healing.",
    problem:
      "Blood collection under the conjunctiva (red eye), painful facial contusion, dark purple hematoma, and localized swelling following trauma.",
    therapyApproach:
      "Supportive cool herbal hydro-compresses, gentle rest hygiene, Jal Chikitsa, and nutritional recovery guidance following medical/ophthalmic clearance.",
    resultsKey: [
      "Progressive clearing of subconjunctival redness during follow-up",
      "Resolution of facial bruising and localized swelling over recovery",
      "Supported alongside urgent ophthalmic clearance for vision safety",
    ],
    timeline: "Rapid Tissue Regeneration",
    enquiryMessage:
      "Hello Sanidhya Naturopathy Center, I would like to enquire about natural trauma recovery and anti-inflammatory therapies.",
    images: [
      {
        src: eyeHemorrhageHematoma,
        title: "Before & After Recovery",
        stage: "after",
        stageLabel: "Healing Progression",
        width: 1280,
        height: 1280,
        description:
          "Left: Acute trauma showing deep red ocular hemorrhage and dark cheek bruise. Right: Cleared sclera, healed cheek tissue, and restored natural appearance.",
      },
    ],
  },
  {
    id: "pediatric-strabismus-squint",
    category: "pediatric",
    categoryLabel: "Pediatric & Neuro",
    title: "Pediatric Strabismus (Squint Eye) Coordination",
    hindiTitle: "बच्चों में भेंगापन / आंखों का तिरछापन (Squint) प्राकृतिक उपचार",
    summary:
      "Supportive non-invasive ocular relaxation, gentle periorbital acupressure, and Trataka eye-coordination exercises for a pediatric squint case. Pediatric strabismus requires timely pediatric ophthalmologist evaluation to protect binocular vision and prevent amblyopia.",
    problem:
      "Ocular divergence / misaligned visual axes affecting comfortable gaze tracking in a young patient.",
    therapyApproach:
      "Gentle periorbital acupressure, Sujok reflex points, and guided Trataka (gaze fixation) practices used alongside standard ophthalmological monitoring.",
    resultsKey: [
      "Practiced extraocular muscle relaxation and visual focus drills",
      "Supportive tracking and gaze coordination exercises",
      "Child-friendly non-invasive routine paired with eye specialist oversight",
    ],
    timeline: "Non-Surgical Eye Muscle Care",
    enquiryMessage:
      "Hello Sanidhya Naturopathy Center, I would like to consult the doctor regarding natural treatment for Squint / Strabismus.",
    images: [
      {
        src: pediatricStrabismusSquint,
        title: "Strabismus Clinical Assessment",
        stage: "before",
        stageLabel: "Clinical Assessment",
        width: 695,
        height: 1280,
        description:
          "Pediatric patient presenting with ocular divergence being evaluated for naturopathic neuro-ocular therapy.",
      },
    ],
  },
];
