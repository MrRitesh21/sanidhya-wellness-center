import { Link } from "@tanstack/react-router";
import { AlertCircle, BookOpen, CalendarCheck, ShieldCheck, Stethoscope } from "lucide-react";
import { DEFAULT_DOCTOR } from "@/lib/appointment";
import { useLanguage } from "@/lib/i18n";

export interface MedicalEditorialMetaProps {
  publishedDate: string;
  lastReviewedDate: string;
  authorName?: string;
  reviewerName?: string;
  references?: Array<{ label: string; detail: string }>;
  contraindicationsEn?: string;
  contraindicationsHi?: string;
}

/**
 * Shared YMYL / Healthcare E-E-A-T trust block displaying verified authorship,
 * medical review status, publication/review dates, credible institutional sources,
 * contraindication scope, and a link to the clinic Medical Disclaimer.
 */
export function MedicalEditorialMeta({
  publishedDate,
  lastReviewedDate,
  authorName = DEFAULT_DOCTOR.name,
  reviewerName = DEFAULT_DOCTOR.name,
  references = [],
  contraindicationsEn,
  contraindicationsHi,
}: MedicalEditorialMetaProps) {
  const { pick } = useLanguage();

  return (
    <aside
      aria-label="Medical review and editorial standards"
      className="mt-10 space-y-5 rounded-2xl border border-beige bg-white p-6 text-xs leading-relaxed text-muted-foreground sm:p-7 sm:text-sm"
    >
      <div className="grid gap-4 border-b border-beige pb-5 sm:grid-cols-3">
        <div className="flex items-start gap-2.5">
          <Stethoscope className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {pick("Author & Clinical Review", "लेखक व क्लिनिकल समीक्षा")}
            </p>
            <p className="mt-0.5 font-semibold text-forest">
              <Link
                to="/doctor"
                className="underline decoration-beige underline-offset-4 hover:text-gold-deep"
              >
                {authorName}
              </Link>
            </p>
            <p className="text-xs text-muted-foreground">
              {pick(`Reviewed by ${reviewerName}`, `समीक्षक: ${reviewerName}`)}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <CalendarCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {pick("Editorial Dates", "प्रकाशन व समीक्षा तिथि")}
            </p>
            <p className="mt-0.5 font-medium text-forest tabular-nums">
              {pick(`Published: ${publishedDate}`, `प्रकाशित: ${publishedDate}`)}
            </p>
            <p className="text-xs font-semibold text-forest tabular-nums">
              {pick(`Last reviewed: ${lastReviewedDate}`, `अंतिम समीक्षा: ${lastReviewedDate}`)}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {pick("Clinical Scope", "चिकित्सकीय दायरा")}
            </p>
            <p className="mt-0.5 text-xs text-charcoal">
              {pick(
                "Complementary naturopathy & lifestyle care. Never stop prescribed medicines without your doctor.",
                "पूरक प्राकृतिक देखभाल। अपने चिकित्सक की सलाह के बिना निर्धारित दवाएं बंद न करें।",
              )}
            </p>
            <Link
              to="/medical-disclaimer"
              className="mt-1 inline-block text-xs font-semibold text-forest underline underline-offset-4 hover:text-gold-deep"
            >
              {pick("Read full Medical Disclaimer →", "पूर्ण मेडिकल अस्वीकरण पढ़ें →")}
            </Link>
          </div>
        </div>
      </div>

      {(contraindicationsEn || contraindicationsHi) && (
        <div className="flex items-start gap-2.5 rounded-xl border border-gold-deep/25 bg-ivory p-4 text-xs text-charcoal">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
          <div>
            <strong className="font-semibold text-forest">
              {pick(
                "Evidence Limitations & Contraindications: ",
                "साक्ष्य सीमाएं एवं सावधानियाँ: ",
              )}
            </strong>
            <span>
              {pick(
                contraindicationsEn || contraindicationsHi || "",
                contraindicationsHi || contraindicationsEn || "",
              )}
            </span>
          </div>
        </div>
      )}

      {references.length > 0 && (
        <div className="pt-1">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-forest">
            <BookOpen className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
            <span>{pick("Clinical & Institutional References", "संदर्भ एवं दिशानिर्देश")}</span>
          </p>
          <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
            {references.map((ref) => (
              <li key={ref.label}>
                <strong className="text-charcoal">{ref.label}:</strong> {ref.detail}
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}
