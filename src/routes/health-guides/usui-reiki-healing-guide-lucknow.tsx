import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { MedicalEditorialMeta } from "@/components/site/MedicalEditorialMeta";
import { clinic } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildPageMeta,
  getRequestOrigin,
} from "@/lib/seo";

const PAGE_PATH = "/health-guides/usui-reiki-healing-guide-lucknow";
const PAGE_TITLE = "Usui Reiki Healing & Level I–II Courses in Lucknow: What to Know | Sanidhya";
const PAGE_DESCRIPTION =
  "Practical guide to Usui Reiki healing sessions, Level I & II attunement training, session expectations, evidence limits, and choosing a practitioner in Jankipuram, Lucknow.";

export const Route = createFileRoute("/health-guides/usui-reiki-healing-guide-lucknow")({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    return buildPageMeta({
      origin,
      pathname: PAGE_PATH,
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      type: "article",
      keywords:
        "what is Usui Reiki, Reiki Level 1 vs Level 2 Lucknow, how to choose Reiki teacher Jankipuram Lucknow, Reiki safety and evidence limits",
      datePublished: "2026-12-16",
      dateModified: "2026-12-16",
      schemas: [
        buildBreadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Health Guides", path: "/health-guides" },
          { name: "Usui Reiki Guide", path: PAGE_PATH },
        ]),
        buildArticleSchema({
          origin,
          pathname: PAGE_PATH,
          headline: PAGE_TITLE,
          description: PAGE_DESCRIPTION,
          datePublished: "2026-12-16",
          dateModified: "2026-12-16",
          lastReviewed: "2026-12-16",
          citations: [
            "NCCIH (National Institutes of Health) — Reiki: What You Need to Know",
            "CCRYN (Ministry of AYUSH) — Holistic Relaxation & Stress Support Context",
          ],
        }),
      ],
    });
  },
  component: UsuiReikiGuidePage,
});

function UsuiReikiGuidePage() {
  const { pick, isHindi } = useLanguage();

  return (
    <div className="pt-20 sm:pt-24">
      <article className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-muted-foreground">
            <Link to="/" className="hover:text-forest">
              {pick("Home", "होम")}
            </Link>
            <span className="mx-2">/</span>
            <Link to="/health-guides" className="hover:text-forest">
              {pick("Health Guides", "स्वास्थ्य मार्गदर्शिका")}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-forest">{pick("Usui Reiki Guide", "उसुई रेकी गाइड")}</span>
          </nav>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
            {pick(
              "Health Guide · Complementary Relaxation & Training",
              "स्वास्थ्य गाइड · पूरक विश्राम व प्रशिक्षण",
            )}
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-forest sm:text-5xl">
            {pick(
              "Usui Reiki Healing & Level I–II Courses in Lucknow: What to Know",
              "लखनऊ में उसुई रेकी हीलिंग व लेवल I–II प्रशिक्षण: संपूर्ण जानकारी",
            )}
          </h1>

          <aside
            aria-label="Quick Answer"
            role="region"
            className="mt-8 rounded-2xl border border-beige bg-white p-5 sm:p-6"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
              {pick("Quick Answer", "संक्षिप्त उत्तर")}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-charcoal sm:text-base">
              {pick(
                "Usui Reiki is a gentle, non-invasive Japanese relaxation technique practiced while you rest fully clothed. At Sanidhya Naturopathy Center in Jankipuram, Lucknow, Dr. Kamal Kishore conducts private 45–60 minute Reiki healing sessions alongside certified Level I (self-healing) and Level II (symbols & distance protocols) workshops.",
                "उसुई रेकी एक सौम्य, गैर-इनवेसिव जापानी विश्राम पद्धति है जो पूरे कपड़ों में की जाती है। जानकीपुरम, लखनऊ स्थित सानिध्य नैचुरोपैथी सेंटर में डॉ. कमल किशोर निजी रेकी सत्र तथा प्रमाणित लेवल I व लेवल II प्रशिक्षण कार्यशालाएं कराते हैं।",
              )}
            </p>
            {!isHindi && (
              <p
                lang="hi"
                className="mt-2.5 border-t border-beige pt-2.5 text-xs leading-relaxed text-muted-foreground"
              >
                <strong>हिन्दी सारांश:</strong> रेकी हीलिंग सत्र और उसुई रेकी लेवल 1 व 2 सर्टिफिकेट
                कोर्स के लिए जानकीपुरम में सानिध्य नैचुरोपैथी सेंटर पर पारदर्शी परामर्श उपलब्ध है।
              </p>
            )}
          </aside>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-charcoal sm:text-base">
            <section>
              <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
                {pick(
                  "1. Healing Sessions vs. Reiki Certification Courses",
                  "1. हीलिंग सत्र बनाम रेकी सर्टिफिकेट कोर्स",
                )}
              </h2>
              <p className="mt-3 text-muted-foreground">
                {pick(
                  "People searching for a Reiki practitioner in Lucknow usually have one of two distinct goals: receiving calming one-on-one sessions during periods of stress, poor sleep, or recovery, or learning traditional Usui Reiki through formal attunement workshops.",
                  "लखनऊ में रेकी की तलाश करने वाले लोगों के प्रायः दो उद्देश्य होते हैं: तनाव या अनिद्रा में निजी हीलिंग सत्र लेना, या अट्यूनमेंट के माध्यम से स्वयं उसुई रेकी सीखना।",
                )}
              </p>
              <ul className="mt-4 space-y-2.5">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Reiki Healing Session (45–60 min):</strong> Conducted fully clothed in a
                    quiet private room without medication or forceful manipulation.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Level I (First Degree):</strong> Focuses on traditional history, energy
                    awareness, attunement, and 12 hand placements for personal and family self-care.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Level II (Second Degree):</strong> Teaches classical Usui symbols,
                    structured distance-healing methods, and practitioner ethics.
                  </span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
                {pick(
                  "2. How to Evaluate a Reiki Center in Lucknow",
                  "2. लखनऊ में रेकी केंद्र का चयन कैसे करें",
                )}
              </h2>
              <p className="mt-3 text-muted-foreground">
                {pick(
                  "Before booking any session or training batch, verify four practical standards: (1) a physical clinic address and clear practitioner accountability, (2) upfront clarity on session format and whether manuals and completion certificates are included, (3) calm privacy in treatment suites, and (4) ethical boundaries—any credible teacher respects ongoing medical care and never advises stopping prescribed medicines.",
                  "किसी भी केंद्र से जुड़ने से पहले चार बातें जांचें: (1) स्थायी क्लिनिक पता व चिकित्सक का उत्तरदायित्व, (2) मैनुअल व सर्टिफिकेट की स्पष्ट जानकारी, (3) शांत निजी कक्ष, और (4) नैतिक सीमाएं—जो नियमित दवाओं को बंद करने की सलाह न दें।",
                )}
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
                {pick(
                  "3. Evidence Limitations & Medical Boundaries",
                  "3. वैज्ञानिक साक्ष्य की सीमाएं व सुरक्षा",
                )}
              </h2>
              <p className="mt-3 text-muted-foreground">
                {pick(
                  "According to the U.S. National Center for Complementary and Integrative Health (NCCIH), clinical studies on Reiki remain small and inconsistent, and Reiki has not been proven to treat or cure medical diseases. Patients commonly use it alongside standard healthcare for subjective relaxation, calmer breathing, and reduced stress tension.",
                  "NCCIH (NIH) के अनुसार रेकी पर उपलब्ध शोध सीमित हैं और यह किसी बीमारी के इलाज या रोग-निवारण का प्रमाणित विकल्प नहीं है। लोग इसे मुख्य रूप से विश्राम और तनाव कम करने की सहायक पद्धति के रूप में अपनाते हैं।",
                )}
              </p>
            </section>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 rounded-2xl border border-beige bg-cream p-6">
            <Link
              to="/treatments/reiki-healing-lucknow"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-forest-deep"
            >
              <span>{pick("Explore Reiki Sessions & Courses", "रेकी सत्र व कोर्स देखें")}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/booking"
              search={{ reason: "Reiki Healing & Training Courses" }}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-forest/25 bg-white px-5 text-sm font-semibold text-forest hover:bg-ivory"
            >
              <span>{pick("Book ₹600 OPD Evaluation", "₹600 OPD परामर्श बुक करें")}</span>
            </Link>
            <a
              href={clinic.phoneHref}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-forest/25 bg-white px-5 text-sm font-semibold text-forest hover:bg-ivory"
            >
              <Phone className="h-4 w-4 text-gold-deep" aria-hidden="true" />
              <span>{clinic.phoneDisplay}</span>
            </a>
          </div>

          <MedicalEditorialMeta
            publishedDate="2026-12-16"
            lastReviewedDate="2026-12-16"
            contraindicationsEn="Reiki is non-invasive and generally low-risk, but it must never delay urgent hospital care, surgical evaluation, or prescribed psychiatric/medical therapy. Call emergency services or Tele-MANAS (14416) for acute physical or mental health crises."
            contraindicationsHi="रेकी एक सौम्य सहायक पद्धति है, पर इसके कारण कभी भी आपातकालीन अस्पताल जांच या निर्धारित चिकित्सकीय/मनोचिकित्सकीय उपचार में देरी न करें।"
            references={[
              {
                label: "NCCIH (National Institutes of Health)",
                detail:
                  "Reiki: What You Need to Know — clinical scope, relaxation context, and safety.",
              },
              {
                label: "CCRYN (Ministry of AYUSH)",
                detail:
                  "Complementary mind-body and relaxation practices in outpatient wellness clinics.",
              },
            ]}
          />
        </div>
      </article>
    </div>
  );
}
