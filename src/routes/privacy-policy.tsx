import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Database,
  Lock,
  MapPin,
  Phone,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { clinic, fullAddress } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";
import {
  buildBreadcrumbSchema,
  buildPageMeta,
  buildWebPageSchema,
  getRequestOrigin,
} from "@/lib/seo";
import { Reveal, SectionHeading } from "@/components/site/primitives";

const PAGE_TITLE = "Privacy Policy & DPDP Act 2023 Compliance | Sanidhya Naturopathy Center";
const PAGE_DESCRIPTION =
  "DPDP Act 2023 privacy policy for Sanidhya Naturopathy Center, Jankipuram, Lucknow: explicit consent for OPD bookings & enquiries, ClinicX digital OPD token transmission, zero patient PII in GA4 analytics, and clinic grievance contact.";

export const Route = createFileRoute("/privacy-policy")({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    return buildPageMeta({
      origin,
      pathname: "/privacy-policy",
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      keywords:
        "Sanidhya Naturopathy Center privacy policy, DPDP Act 2023 clinic policy, ClinicX patient data privacy, Lucknow naturopathy clinic privacy",
      datePublished: "2026-12-15",
      dateModified: "2026-12-15",
      schemas: [
        buildBreadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ]),
        buildWebPageSchema({
          origin,
          pathname: "/privacy-policy",
          type: "WebPage",
          name: PAGE_TITLE,
          description: PAGE_DESCRIPTION,
          datePublished: "2026-12-15",
          lastReviewed: "2026-12-15",
        }),
      ],
    });
  },
  component: PrivacyPolicyPage,
});

const POLICY_SECTIONS = [
  {
    id: "data-collected",
    icon: Database,
    titleEn: "1. Personal Data Collected via Booking & Callback Forms",
    titleHi: "1. बुकिंग व कॉलबैक फॉर्म द्वारा एकत्रित जानकारी",
    bodyEn:
      "When you request an OPD appointment on /booking or submit a callback enquiry, we collect only the details needed to schedule and prepare for your consultation: your full name, 10-digit Indian mobile number, optional email address, preferred appointment type (in-clinic OPD or WhatsApp video), date and time slot, age group (adult/child), stated health concern or optional message, and your DPDP Act 2023 consent timestamp.",
    bodyHi:
      "जब आप /booking पर OPD अपॉइंटमेंट बुक करते हैं या कॉलबैक अनुरोध भेजते हैं, तो हम केवल परामर्श की व्यवस्था के लिए आवश्यक जानकारी लेते हैं: आपका नाम, 10-अंकीय मोबाइल नंबर, वैकल्पिक ईमेल, परामर्श माध्यम, तिथि व समय स्लॉट, आयु वर्ग, स्वास्थ्य संबंधी मुख्य समस्या और आपकी सहमति का समय।",
  },
  {
    id: "explicit-consent",
    icon: UserCheck,
    titleEn: "2. Explicit Consent Under Section 6 of the DPDP Act, 2023",
    titleHi: "2. DPDP एक्ट 2023 की धारा 6 के तहत स्पष्ट सहमति",
    bodyEn:
      "No appointment or callback form can be submitted unless you affirmatively tick the explicit consent checkbox. Your consent is voluntary, specific, and recorded with an ISO timestamp (dpdp_consent_at). You may withdraw consent or request deletion of your enquiry record at any time by contacting the clinic desk.",
    bodyHi:
      "स्पष्ट सहमति चेकबॉक्स पर टिक किए बिना कोई भी अपॉइंटमेंट या पूछताछ फॉर्म सबमिट नहीं होता। आपकी सहमति स्वैच्छिक है और समय के साथ दर्ज होती है। आप किसी भी समय क्लिनिक डेस्क से संपर्क कर अपनी सहमति वापस ले सकते हैं।",
  },
  {
    id: "clinicx-transmission",
    icon: Lock,
    titleEn: "3. ClinicX Digital OPD Token Transmission & Storage",
    titleHi: "3. ClinicX डिजिटल OPD टोकन ट्रांसमिशन व सुरक्षा",
    bodyEn:
      "Submitted booking details are transmitted over encrypted HTTPS directly to the ClinicX clinic scheduling endpoint (clinicx.digiwil.com) solely to generate your digital OPD token, manage doctor/receptionist schedules for Dr. Kamal Kishore, and confirm your visit. We do not sell, rent, or share patient enquiry details with third-party advertisers or data brokers. If your device is temporarily offline during submission, your browser retains only a local fallback OPD token number and language preference (sanidhya_lang) in browser storage.",
    bodyHi:
      "आपके द्वारा भरी गई जानकारी सुरक्षित HTTPS के माध्यम से सीधे ClinicX बुकिंग सिस्टम तक पहुँचती है ताकि डॉ. कमल किशोर के डेस्क पर आपका डिजिटल OPD टोकन और समय सुनिश्चित हो सके। रोगी की जानकारी किसी विज्ञापनदाता या तृतीय पक्ष को नहीं बेची जाती।",
  },
  {
    id: "analytics-no-pii",
    icon: ShieldCheck,
    titleEn: "4. Zero Patient PII in Analytics (GA4 Configuration)",
    titleHi: "4. एनालिटिक्स (GA4) में रोगी की कोई व्यक्तिगत पहचान नहीं",
    bodyEn:
      "Website analytics (Google Analytics 4, when active) is strictly configured with IP anonymization enabled (anonymize_ip: true), Google Signals disabled (allow_google_signals: false), and ad personalization signals disabled (allow_ad_personalization_signals: false). Names, phone numbers, email addresses, health concerns, and OPD token details are never transmitted to Google Analytics.",
    bodyHi:
      "वेबसाइट एनालिटिक्स (GA4) में IP एनोनिमाइज़ेशन सक्रिय है और Google Signals व विज्ञापन पर्सनलाइज़ेशन बंद हैं। रोगी का नाम, फोन नंबर, स्वास्थ्य समस्या या OPD टोकन कभी भी एनालिटिक्स में नहीं भेजे जाते।",
  },
] as const;

function PrivacyPolicyPage() {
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
            <span className="text-forest">{pick("Privacy Policy", "गोपनीयता नीति")}</span>
          </nav>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
                {pick(
                  "DPDP Act 2023 Compliance · Sanidhya Naturopathy Center",
                  "DPDP एक्ट 2023 अनुपालन · सानिध्य नैचुरोपैथी सेंटर",
                )}
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-forest sm:text-5xl lg:text-6xl">
                {pick("Privacy policy &", "गोपनीयता नीति एवं")}{" "}
                <span className="italic text-gold-deep">
                  {pick("patient data rights", "रोगी डेटा सुरक्षा")}
                </span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {pick(
                  "Effective 15 December 2026. Transparent handling of OPD appointment bookings, ClinicX digital tokens, and zero-PII analytics.",
                  "प्रभावी तिथि: 15 दिसंबर 2026। OPD अपॉइंटमेंट बुकिंग, ClinicX टोकन व शून्य-PII एनालिटिक्स की पारदर्शी नीति।",
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Policy Details */}
      <section className="bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <SectionHeading
            align="left"
            eyebrow={pick(
              "Digital Personal Data Protection Act, 2023",
              "डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम, 2023",
            )}
            title={
              <>
                {pick("How your information is", "आपकी जानकारी कैसे")}{" "}
                <span className="italic text-gold-deep">
                  {pick("protected & used", "सुरक्षित रखी जाती है")}
                </span>
              </>
            }
          />

          <div className="mt-10 space-y-6">
            {POLICY_SECTIONS.map((sec) => {
              const Icon = sec.icon;
              return (
                <article
                  key={sec.id}
                  id={sec.id}
                  className="rounded-2xl border border-beige bg-white p-6 sm:p-8"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-soft text-forest">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="font-display text-xl font-semibold text-forest sm:text-2xl">
                        {pick(sec.titleEn, sec.titleHi)}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                        {pick(sec.bodyEn, sec.bodyHi)}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Patient Rights & Retention */}
          <Reveal delay={0.08} className="mt-8 rounded-2xl border border-beige bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-forest">
              {pick(
                "5. Your Rights & Clinic Desk Grievance Contact",
                "5. आपके अधिकार व शिकायत निवारण संपर्क",
              )}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-charcoal sm:text-base">
              {[
                {
                  en: "Right to confirmation and summary of personal booking data submitted at the clinic.",
                  hi: "क्लिनिक पर दर्ज अपने बुकिंग विवरण की जानकारी प्राप्त करने का अधिकार।",
                },
                {
                  en: "Right to request correction of an inaccurate phone number, name, or appointment slot.",
                  hi: "गलत मोबाइल नंबर, नाम या अपॉइंटमेंट समय में सुधार कराने का अधिकार।",
                },
                {
                  en: "Right to withdraw consent and request erasure of digital enquiry records when no longer required for active clinical follow-up or statutory compliance.",
                  hi: "सक्रिय फॉलो-अप या कानूनी आवश्यकता न होने पर सहमति वापस लेने व रिकॉर्ड हटाने का अनुरोध करने का अधिकार।",
                },
              ].map((item) => (
                <li key={item.en} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                    aria-hidden="true"
                  />
                  <span>{pick(item.en, item.hi)}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-xl border border-beige bg-cream p-5 text-sm">
              <p className="font-semibold text-forest">
                {pick(
                  "Clinic Desk & Data Grievance Contact",
                  "क्लिनिक डेस्क एवं डेटा शिकायत संपर्क",
                )}
              </p>
              <p className="mt-1.5 flex items-start gap-2 text-charcoal">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                <span>
                  {clinic.name} — {fullAddress}
                </span>
              </p>
              <p className="mt-2 flex items-center gap-2 text-charcoal">
                <Phone className="h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                <a
                  href={clinic.phoneHref}
                  className="font-semibold text-forest underline decoration-gold-deep underline-offset-4 hover:text-gold-deep"
                >
                  {clinic.phoneDisplay}
                </a>
                <span className="text-xs text-muted-foreground">
                  {pick(
                    "(Mon–Sat 10:00 AM–9:30 PM, Sun 10:00 AM–2:00 PM IST)",
                    "(सोम–शनि 10:00 AM–9:30 PM, रवि 10:00 AM–2:00 PM)",
                  )}
                </span>
              </p>
            </div>
          </Reveal>

          {/* SSR-Visible Hindi Summary */}
          <div lang="hi" className="mt-8 rounded-2xl border border-beige bg-cream p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
              संक्षिप्त हिंदी सारांश · DPDP एक्ट 2023
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-forest">
              गोपनीयता एवं रोगी डेटा संरक्षण नीति
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
              सानिध्य नैचुरोपैथी सेंटर, सेक्टर I, जानकीपुरम, लखनऊ केवल आपकी स्पष्ट सहमति (DPDP एक्ट
              2023 की धारा 6) के बाद ही अपॉइंटमेंट या कॉलबैक विवरण एकत्र करता है। आपका डेटा ClinicX
              डिजिटल OPD टोकन जारी करने और क्लिनिक फॉलो-अप के लिए उपयोग होता है। वेबसाइट एनालिटिक्स
              (GA4) में रोगी की कोई व्यक्तिगत पहचान (PII) नहीं भेजी जाती। डेटा सुधार या हटाने के लिए
              क्लिनिक डेस्क ({clinic.phoneDisplay}) पर संपर्क करें।
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/booking"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
            >
              <span>{pick("Proceed to OPD Booking", "OPD बुकिंग पर जाएं")}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/medical-disclaimer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-forest/25 bg-white px-6 text-sm font-semibold text-forest transition-colors hover:bg-cream"
            >
              {pick("Read Medical Disclaimer", "मेडिकल अस्वीकरण पढ़ें")}
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-forest/25 bg-white px-6 text-sm font-semibold text-forest transition-colors hover:bg-cream"
            >
              {pick("Contact Clinic Desk", "क्लिनिक डेस्क संपर्क")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
