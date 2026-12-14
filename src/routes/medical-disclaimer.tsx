import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  HeartPulse,
  Phone,
  ShieldAlert,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { clinic } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";
import {
  buildBreadcrumbSchema,
  buildPageMeta,
  buildWebPageSchema,
  getRequestOrigin,
} from "@/lib/seo";
import { MedicalEditorialMeta } from "@/components/site/MedicalEditorialMeta";
import { Reveal, SectionHeading } from "@/components/site/primitives";

const PAGE_TITLE = "Medical Disclaimer & Emergency Scope | Sanidhya Naturopathy Center";
const PAGE_DESCRIPTION =
  "Healthcare YMYL disclaimer for Sanidhya Naturopathy Center, Jankipuram, Lucknow: complementary naturopathic scope, medication continuity warning, emergency red-flag symptoms, pediatric co-management, and Tele-MANAS 14416 crisis support.";

export const Route = createFileRoute("/medical-disclaimer")({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    return buildPageMeta({
      origin,
      pathname: "/medical-disclaimer",
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      keywords:
        "Sanidhya Naturopathy Center medical disclaimer, naturopathy scope and limitations, Tele-MANAS 14416, emergency red flags naturopathy, Lucknow",
      datePublished: "2026-12-15",
      dateModified: "2026-12-15",
      schemas: [
        buildBreadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Medical Disclaimer", path: "/medical-disclaimer" },
        ]),
        buildWebPageSchema({
          origin,
          pathname: "/medical-disclaimer",
          type: "MedicalWebPage",
          name: PAGE_TITLE,
          description: PAGE_DESCRIPTION,
          datePublished: "2026-12-15",
          lastReviewed: "2026-12-15",
          includeReviewer: true,
        }),
      ],
    });
  },
  component: MedicalDisclaimerPage,
});

const RED_FLAG_SYMPTOMS = [
  {
    titleEn: "Cauda Equina & Severe Spinal Red Flags",
    titleHi: "रीढ़ की गंभीर आपात स्थिति (Cauda Equina)",
    descEn:
      "Sudden loss of bladder or bowel control, numbness in the groin/saddle area, or rapidly progressive weakness in one or both legs.",
    descHi:
      "अचानक मल-मूत्र नियंत्रण खोना, कमर के निचले हिस्से में सुन्नपन, या पैरों में तेजी से बढ़ती कमजोरी।",
  },
  {
    titleEn: "Acute Chest Pain or Cardiac Distress",
    titleHi: "अचानक सीने में दर्द या हृदय संबंधी आपात लक्षण",
    descEn:
      "Crushing chest pressure, pain radiating to the jaw, neck, or left arm, severe shortness of breath, cold sweats, or sudden fainting.",
    descHi:
      "सीने में तेज दबाव, जबड़े या बांह तक फैलता दर्द, गंभीर सांस फूलना, ठंडा पसीना या अचानक बेहोशी।",
  },
  {
    titleEn: "Acute Trauma, Fractures & Uncontrolled Fever",
    titleHi: "गंभीर चोट, फ्रैक्चर या अनियंत्रित तेज बुखार",
    descEn:
      "Recent road or fall injuries, suspected fractures, inability to bear weight, high persistent fever, seizures, or altered consciousness.",
    descHi:
      "दुर्घटना या गिरने से लगी चोट, हड्डी टूटने का संदेह, लगातार तेज बुखार, झटके आना या बेहोशी।",
  },
  {
    titleEn: "Sudden Vision Loss or Ocular Trauma",
    titleHi: "अचानक दृष्टि हानि या आंख में गंभीर चोट",
    descEn:
      "Sudden partial or complete loss of vision, flashes with curtain-like shadow, severe eye pain, or chemical/mechanical eye injury.",
    descHi: "अचानक आंखों की रोशनी कम होना या जाना, आंख में तेज दर्द या कोई चोट लगना।",
  },
] as const;

function MedicalDisclaimerPage() {
  const { pick } = useLanguage();

  return (
    <div className="pt-20 sm:pt-24">
      {/* Page Hero */}
      <section className="border-b border-beige bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-muted-foreground">
            <Link to="/" className="hover:text-forest">
              {pick("Home", "होम")}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-forest">{pick("Medical Disclaimer", "चिकित्सकीय अस्वीकरण")}</span>
          </nav>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
                {pick(
                  "Patient Safety & Clinical Scope · Sanidhya Naturopathy Center",
                  "रोगी सुरक्षा व क्लिनिकल दायरा · सानिध्य नैचुरोपैथी सेंटर",
                )}
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-forest sm:text-5xl lg:text-6xl">
                {pick("Medical disclaimer &", "चिकित्सकीय अस्वीकरण एवं")}{" "}
                <span className="italic text-gold-deep">
                  {pick("safety boundaries", "सुरक्षा सीमाएं")}
                </span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {pick(
                  "Clear explanation of complementary naturopathic care, prescription medication safety, emergency hospital red flags, and mental health support resources.",
                  "पूरक प्राकृतिक चिकित्सा का दायरा, नियमित दवाओं की सुरक्षा, आपातकालीन अस्पताल लक्षण व मानसिक स्वास्थ्य हेल्पलाइन की स्पष्ट जानकारी।",
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core YMYL Safety Statements */}
      <section className="bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <SectionHeading
            align="left"
            eyebrow={pick("Clinical Transparency", "चिकित्सकीय पारदर्शिता")}
            title={
              <>
                {pick("Scope of practice &", "उपचार का दायरा और")}{" "}
                <span className="italic text-gold-deep">
                  {pick("patient responsibilities", "आवश्यक सावधानियाँ")}
                </span>
              </>
            }
          />

          <div className="mt-10 space-y-6">
            {/* Complementary Scope & Zero Guarantees */}
            <article className="rounded-2xl border border-beige bg-white p-6 sm:p-8">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-soft text-forest">
                  <Stethoscope className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-semibold text-forest sm:text-2xl">
                    {pick(
                      "1. Complementary Naturopathic Scope & Zero Guarantee Claims",
                      "1. पूरक प्राकृतिक चिकित्सा दायरा व परिणाम की कोई गारंटी नहीं",
                    )}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                    {pick(
                      "Naturopathy consultations, Satvik diet planning, hydrotherapy, mud packs, herbal steam baths, acupressure, Sujok, therapeutic yoga, and Usui Reiki offered at Sanidhya Naturopathy Center are complementary, non-invasive lifestyle and supportive care modalities. Content on this website is educational and never replaces licensed emergency medicine, surgery when clinically indicated, or specialist medical diagnosis.",
                      "सानिध्य नैचुरोपैथी सेंटर में प्रदान किए जाने वाले परामर्श, आहार मार्गदर्शन, जल व मिट्टी चिकित्सा, हर्बल स्टीम बाथ, एक्यूप्रेशर, सुजोक, योग और रेकी केवल पूरक व गैर-सर्जिकल सहायक पद्धतियाँ हैं। इस वेबसाइट की जानकारी किसी आपातकालीन चिकित्सा, आवश्यक सर्जरी या विशेषज्ञ डॉक्टर के निदान का विकल्प नहीं है।",
                    )}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {pick(
                      "We make zero claims of guaranteed recovery or permanent cure. Unretouched case photographs on our Clinical Results page reflect individual observational records taken with informed consent rather than controlled clinical trial efficacy; individual outcomes vary by age, severity, chronicity, and concurrent medical care.",
                      "हम किसी निश्चित या स्थायी इलाज की गारंटी नहीं देते। क्लिनिकल परिणाम पृष्ठ पर दिखाए गए चित्र रोगियों की सहमति से लिए गए व्यक्तिगत अवलोकन हैं, न कि किसी नियंत्रित क्लिनिकल परीक्षण का प्रमाण; परिणाम उम्र, गंभीरता व नियमित चिकित्सा सहयोग के अनुसार भिन्न होते हैं।",
                    )}
                  </p>
                </div>
              </div>
            </article>

            {/* Strict Medication Continuity */}
            <article className="rounded-2xl border border-gold-deep/35 bg-white p-6 sm:p-8">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-gold-deep">
                  <HeartPulse className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-semibold text-forest sm:text-2xl">
                    {pick(
                      "2. Never Discontinue Prescribed Medications on Your Own",
                      "2. अपनी निर्धारित दवाएं कभी स्वयं बंद न करें",
                    )}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                    {pick(
                      "Do NOT stop, taper, or alter prescribed medicines for diabetes, high or low blood pressure, cardiac disease, thyroid disorders, epilepsy, Parkinson's disease, or other neurological/chronic conditions without explicit evaluation and approval from your prescribing physician or specialist. Naturopathic lifestyle routines are designed to work responsibly alongside medical supervision, never in reckless opposition to essential prescriptions.",
                      "डायबिटीज़ (शुगर), ब्लड प्रेशर (BP), हृदय रोग, थायरॉइड, मिर्गी, पार्किंसंस या अन्य पुरानी बीमारियों की निर्धारित दवाएं अपने डॉक्टर की स्पष्ट सलाह के बिना कभी बंद या कम न करें। प्राकृतिक जीवनशैली हमेशा नियमित चिकित्सकीय देखरेख के साथ सुरक्षित रूप से अपनाई जाती है।",
                    )}
                  </p>
                </div>
              </div>
            </article>

            {/* Emergency Red-Flag Symptoms */}
            <article className="rounded-2xl border border-destructive/35 bg-white p-6 sm:p-8">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
                  <ShieldAlert className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="w-full">
                  <h2 className="font-display text-xl font-semibold text-forest sm:text-2xl">
                    {pick(
                      "3. Emergency Red-Flag Symptoms — Seek Immediate Hospital Care",
                      "3. आपातकालीन लक्षण — तुरंत नजदीकी अस्पताल जाएं",
                    )}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                    {pick(
                      "Sanidhya Naturopathy Center is an OPD day-care clinic only (no inpatient beds, trauma bay, or 24-hour critical care). If you or a family member experience any of the following red-flag symptoms, visit a hospital emergency department immediately or call emergency services (112 / 108 in India):",
                      "सानिध्य केवल एक OPD डे-केयर क्लिनिक है (यहाँ भर्ती, ट्रॉमा या 24 घंटे आपातकालीन सुविधा नहीं है)। नीचे दिए गए किसी भी गंभीर लक्षण की स्थिति में तुरंत अस्पताल के इमरजेंसी विभाग में जाएं या 112 / 108 पर कॉल करें:",
                    )}
                  </p>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {RED_FLAG_SYMPTOMS.map((item) => (
                      <div
                        key={item.titleEn}
                        className="rounded-xl border border-beige bg-ivory/70 p-4"
                      >
                        <h3 className="flex items-start gap-2 text-sm font-semibold text-forest">
                          <AlertTriangle
                            className="mt-0.5 h-4 w-4 shrink-0 text-destructive"
                            aria-hidden="true"
                          />
                          <span>{pick(item.titleEn, item.titleHi)}</span>
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                          {pick(item.descEn, item.descHi)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>

            {/* Pediatric Co-Management */}
            <article className="rounded-2xl border border-beige bg-white p-6 sm:p-8">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-soft text-forest">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-semibold text-forest sm:text-2xl">
                    {pick(
                      "4. Pediatric Orthopedic & Ophthalmologic Co-Management",
                      "4. बाल रोगों में आर्थोपेडिक व नेत्र विशेषज्ञ का सह-परामर्श",
                    )}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                    {pick(
                      "For children presenting with developmental posture concerns, post-polio mobility support, squint/strabismus, or pediatric visual issues, naturopathic yoga, gentle acupressure, or supportive routines are offered strictly as complementary guidance alongside timely evaluation by a qualified pediatrician, pediatric orthopedist, or ophthalmologist.",
                      "बच्चों में रीढ़ या पैर की बनावट, पोस्ट-पोलियो समस्या, भेंगापन (स्क्विंट) या दृष्टि संबंधी स्थितियों में प्राकृतिक योग व सहायक अभ्यास हमेशा योग्य बाल रोग विशेषज्ञ, आर्थोपेडिक या नेत्र विशेषज्ञ की जांच और सह-परामर्श के साथ ही अपनाए जाने चाहिए।",
                    )}
                  </p>
                </div>
              </div>
            </article>

            {/* Mental Health Scope Boundaries + Tele-MANAS 14416 */}
            <article className="rounded-2xl border border-beige bg-white p-6 sm:p-8">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-soft text-forest">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-semibold text-forest sm:text-2xl">
                    {pick(
                      "5. Mental Health Scope & Non-Clinical Sessions (Tele-MANAS: 14416)",
                      "5. मानसिक स्वास्थ्य दायरा व गैर-चिकित्सकीय सत्र (Tele-MANAS: 14416)",
                    )}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                    {pick(
                      "Sessions such as Past Life Regression, S.R.T. (Spiritual Response Therapy), Spiritual Therapy, Reiki Healing, and Yoga Nidra are non-clinical relaxation and contemplative sessions aimed at stress relief and personal clarity. They are NOT psychiatric treatment, clinical psychotherapy, or acute mental health crisis care.",
                      "पास्ट लाइफ रिग्रेशन, S.R.T. (स्पिरिचुअल रिस्पॉन्स थैरेपी), स्पिरिचुअल थैरेपी, रेकी हीलिंग और योग निद्रा तनाव कम करने और आत्मिक शांति के लिए गैर-चिकित्सकीय विश्राम सत्र हैं — ये मनोचिकित्सा (Psychiatry), क्लिनिकल साइकोथैरेपी या मानसिक संकट प्रबंधन का विकल्प नहीं हैं।",
                    )}
                  </p>
                  <div className="mt-4 rounded-xl border border-gold-deep/30 bg-cream p-4 text-sm">
                    <p className="font-semibold text-forest">
                      {pick(
                        "24×7 Mental Health Crisis Helpline (Government of India — Tele-MANAS):",
                        "24×7 मानसिक स्वास्थ्य संकट हेल्पलाइन (भारत सरकार — Tele-MANAS):",
                      )}
                    </p>
                    <p className="mt-1 text-charcoal">
                      {pick(
                        "If you or someone you know is experiencing severe depression, self-harm thoughts, panic, or an acute psychological crisis, please call Tele-MANAS toll-free at ",
                        "यदि आप या आपका कोई परिचित गंभीर अवसाद, आत्म-नुकसान के विचार या तीव्र मानसिक संकट से गुजर रहा है, तो कृपया तुरंत निःशुल्क Tele-MANAS हेल्पलाइन ",
                      )}
                      <a
                        href="tel:14416"
                        className="font-bold text-forest underline decoration-gold-deep underline-offset-4"
                      >
                        14416
                      </a>{" "}
                      {pick("or ", "या ")}{" "}
                      <a
                        href="tel:18008914416"
                        className="font-bold text-forest underline decoration-gold-deep underline-offset-4"
                      >
                        1800-891-4416
                      </a>
                      {pick(
                        " immediately, or visit the nearest psychiatric emergency unit.",
                        " पर कॉल करें या नजदीकी अस्पताल जाएं।",
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </div>

          {/* SSR-Visible Hindi Summary */}
          <Reveal delay={0.08}>
            <div lang="hi" className="mt-10 rounded-2xl border border-beige bg-cream p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
                संक्षिप्त हिंदी अस्वीकरण · रोगी सुरक्षा
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-forest">
                चिकित्सकीय अस्वीकरण व सुरक्षा दिशानिर्देश — Tele-MANAS 14416
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                सानिध्य नैचुरोपैथी सेंटर, जानकीपुरम, लखनऊ एक OPD डे-केयर क्लिनिक है जो केवल पूरक
                प्राकृतिक चिकित्सा व जीवनशैली परामर्श प्रदान करता है। किसी बीमारी के निश्चित इलाज की
                गारंटी नहीं दी जाती। शुगर, बीपी, हृदय या न्यूरोलॉजी की दवाएं अपने डॉक्टर की सलाह के
                बिना कभी बंद न करें। अचानक सीने में दर्द, पेशाब-लैट्रिन नियंत्रण खोना, गंभीर चोट,
                तेज बुखार या अचानक दृष्टि हानि होने पर तुरंत अस्पताल जाएं। पास्ट लाइफ रिग्रेशन व
                S.R.T. गैर-चिकित्सकीय सत्र हैं; मानसिक संकट में भारत सरकार की 24×7 हेल्पलाइन
                Tele-MANAS (14416) पर संपर्क करें।
              </p>
            </div>
          </Reveal>

          {/* Navigation Strip */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-beige bg-white p-6">
            <div className="flex flex-wrap gap-3">
              <Link
                to="/booking"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
              >
                <span>{pick("Book OPD Consultation", "OPD परामर्श बुक करें")}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/results"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-forest/25 bg-ivory px-5 text-sm font-semibold text-forest transition-colors hover:bg-cream"
              >
                {pick("Clinical Observations", "क्लिनिकल अवलोकन")}
              </Link>
              <Link
                to="/privacy-policy"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-forest/25 bg-ivory px-5 text-sm font-semibold text-forest transition-colors hover:bg-cream"
              >
                {pick("Privacy Policy", "गोपनीयता नीति")}
              </Link>
            </div>

            <a
              href={clinic.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-forest/25 bg-white px-5 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
            >
              <Phone className="h-4 w-4 text-gold-deep" aria-hidden="true" />
              <span>{clinic.phoneDisplay}</span>
            </a>
          </div>

          <MedicalEditorialMeta
            publishedDate="2026-12-15"
            lastReviewedDate="2026-12-15"
            contraindicationsEn="Always disclose acute pain, pregnancy, cardiac stents, implanted devices, severe hypertension, or active infections prior to any physical or steam therapy."
            contraindicationsHi="किसी भी थैरेपी से पहले तीव्र दर्द, गर्भावस्था, हृदय स्टेंट, उच्च रक्तचाप या सक्रिय संक्रमण की जानकारी अवश्य दें।"
            references={[
              {
                label: "National Mental Health Helpline",
                detail:
                  "Tele-MANAS (Ministry of Health & Family Welfare, India) — Toll-free 14416 / 1800-891-4416.",
              },
              {
                label: "Clinical Governance",
                detail:
                  "Reviewed by Dr. Kamal Kishore, Sanidhya Naturopathy Center, Jankipuram, Lucknow.",
              },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
