import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Eye,
  MessageCircle,
  Phone,
  ShieldCheck,
  Stethoscope,
  X,
} from "lucide-react";
import { CLINICAL_CASES, type CaseImage, type ClinicalCase } from "@/lib/clinicalCases";
import { clinic, whatsappLink } from "@/lib/clinic";
import { CASES_HI, useLanguage } from "@/lib/i18n";
import { Reveal, SectionHeading } from "./primitives";
import { cn } from "@/lib/utils";

const CATEGORY_TABS = [
  { id: "all", labelEn: "All Cases", labelHi: "सभी मामले" },
  { id: "spine", labelEn: "Spine & Scoliosis", labelHi: "रीढ़ व स्कोलियोसिस" },
  { id: "veins", labelEn: "Varicose Veins", labelHi: "वेरिकोज़ वेंस" },
  { id: "pediatric", labelEn: "Pediatric & Clubfoot", labelHi: "बाल अस्थि देखभाल" },
  { id: "trauma", labelEn: "Trauma & Recovery", labelHi: "चोट व सूजन रिकवरी" },
] as const;

export function ClinicalCases({ compact = false }: { compact?: boolean }) {
  const { pick, isHindi } = useLanguage();
  const [activeTab, setActiveTab] = useState<string>("all");
  const [selectedCaseId, setSelectedCaseId] = useState<string>(CLINICAL_CASES[0]?.id ?? "");
  const [activeImageIndex, setActiveImageIndex] = useState<Record<string, number>>({});
  const [lightboxImage, setLightboxImage] = useState<CaseImage | null>(null);

  const filteredCases = compact
    ? CLINICAL_CASES.filter((c) => c.id === selectedCaseId).slice(0, 1)
    : activeTab === "all"
      ? CLINICAL_CASES
      : CLINICAL_CASES.filter((c) => c.category === activeTab);

  const getCurrentImage = (caseItem: ClinicalCase): CaseImage => {
    const idx = activeImageIndex[caseItem.id] ?? 0;
    const selected = caseItem.images[idx] ?? caseItem.images[0];
    if (!selected) {
      throw new Error(`No images found for case ${caseItem.id}`);
    }
    return selected;
  };

  const handleSelectImage = (caseId: string, index: number) => {
    setActiveImageIndex((prev) => ({ ...prev, [caseId]: index }));
  };

  return (
    <section id="results" className="bg-ivory py-20 sm:py-24 border-t border-beige">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            eyebrow={pick("Clinical Documentation", "क्लिनिकल केस रिकॉर्ड")}
            title={
              <>
                {pick("Patient cases treated at", "रोगियों के उपचार परिणाम —")}{" "}
                <span className="italic text-gold-deep">{pick("Sanidhya", "सानिध्य")}</span>
              </>
            }
            description={pick(
              "Photographic case records from Jankipuram, Lucknow using non-surgical spinal alignment, acupressure, Sujok, hydrotherapy, and corrective movement.",
              "जानकीपुरम, लखनऊ में बिना सर्जरी स्पाइन अलाइनमेंट, एक्यूप्रेशर, सुजोक व जल चिकित्सा द्वारा उपचारित मामलों का विवरण।",
            )}
          />
          {compact && (
            <Link
              to="/results"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-full border border-forest/25 bg-white px-5 text-sm font-semibold text-forest transition-colors hover:bg-cream lg:self-auto"
            >
              <span>
                {pick(
                  `View all ${CLINICAL_CASES.length} case records`,
                  `सभी ${CLINICAL_CASES.length} केस रिकॉर्ड देखें`,
                )}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* Filter or Compact Case Selector */}
        {compact ? (
          <div
            role="tablist"
            aria-label="Select documented clinical case"
            className="mt-10 flex flex-wrap gap-2 border-b border-beige pb-4"
          >
            {CLINICAL_CASES.map((item) => {
              const selected = item.id === selectedCaseId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSelectedCaseId(item.id)}
                  className={cn(
                    "min-h-[44px] rounded-full px-4 text-xs font-semibold transition-colors sm:text-sm",
                    selected
                      ? "bg-primary text-primary-foreground"
                      : "border border-beige bg-white text-forest hover:bg-cream",
                  )}
                >
                  {pick(item.categoryLabel, CASES_HI[item.id]?.categoryLabel || item.categoryLabel)}
                </button>
              );
            })}
          </div>
        ) : (
          <div
            role="tablist"
            aria-label="Filter clinical cases by category"
            className="mt-10 flex flex-wrap gap-2 border-b border-beige pb-4"
          >
            {CATEGORY_TABS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "min-h-[44px] rounded-full px-5 text-sm font-semibold transition-colors",
                    selected
                      ? "bg-primary text-primary-foreground"
                      : "border border-beige bg-white text-forest hover:bg-cream",
                  )}
                >
                  {pick(tab.labelEn, tab.labelHi)}
                </button>
              );
            })}
          </div>
        )}

        {/* Cases List */}
        <div className="mt-10 space-y-12">
          {filteredCases.map((caseItem) => {
            const currentImg = getCurrentImage(caseItem);
            const currentIdx = activeImageIndex[caseItem.id] ?? 0;
            const hiCase = CASES_HI[caseItem.id];

            return (
              <Reveal key={caseItem.id}>
                <article className="overflow-hidden rounded-2xl border border-beige bg-white p-5 sm:p-8">
                  <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
                    {/* Left: Clinical Photo Frame + Below-Photo Caption */}
                    <div className="flex min-w-0 flex-col lg:col-span-5">
                      <button
                        type="button"
                        onClick={() => setLightboxImage(currentImg)}
                        aria-label={`Enlarge clinical photograph: ${currentImg.title}`}
                        className="group relative block w-full overflow-hidden rounded-xl border border-beige bg-cream text-left cursor-zoom-in"
                      >
                        <img
                          src={currentImg.src}
                          alt={`${currentImg.title} — ${caseItem.title}`}
                          width={currentImg.width}
                          height={currentImg.height}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[4/5] w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <span className="absolute left-3 top-3 rounded-full bg-ivory/95 px-3 py-1 text-xs font-semibold text-forest border border-beige">
                          {currentImg.stageLabel}
                        </span>
                        <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/95 text-forest border border-beige">
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </button>

                      <div className="mt-3 border-b border-beige pb-3">
                        <p className="text-sm font-semibold text-forest">{currentImg.title}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                          {currentImg.description}
                        </p>
                      </div>

                      {caseItem.images.length > 1 && (
                        <div className="mt-3 flex w-full max-w-full gap-2 overflow-x-auto pb-1">
                          {caseItem.images.map((img, imgIdx) => (
                            <button
                              key={`${caseItem.id}-img-${imgIdx}`}
                              type="button"
                              onClick={() => handleSelectImage(caseItem.id, imgIdx)}
                              aria-label={`View ${img.title}`}
                              className={cn(
                                "relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-colors",
                                currentIdx === imgIdx
                                  ? "border-forest"
                                  : "border-transparent opacity-75 hover:opacity-100",
                              )}
                            >
                              <img
                                src={img.src}
                                alt={img.title}
                                width={img.width}
                                height={img.height}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Right: Clinical Details */}
                    <div className="flex min-w-0 flex-col justify-between lg:col-span-7">
                      <div>
                        <div className="flex flex-wrap items-center gap-3 text-xs">
                          <span className="rounded-full bg-sage-soft px-3 py-1 font-semibold text-forest">
                            {pick(
                              caseItem.categoryLabel,
                              hiCase?.categoryLabel || caseItem.categoryLabel,
                            )}
                          </span>
                          <span className="inline-flex items-center gap-1 font-medium text-gold-deep">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            {pick(caseItem.timeline, hiCase?.timeline || caseItem.timeline)}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-forest sm:text-3xl">
                          {isHindi ? caseItem.hindiTitle : caseItem.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-muted-foreground">
                          {isHindi ? caseItem.title : caseItem.hindiTitle}
                        </p>

                        <p className="mt-4 text-sm leading-relaxed text-charcoal/90 sm:text-base">
                          {pick(caseItem.summary, hiCase?.summary || caseItem.summary)}
                        </p>

                        <dl className="mt-6 space-y-4 border-y border-beige py-5">
                          <div>
                            <dt className="text-xs font-semibold uppercase tracking-wider text-forest">
                              Presented Condition
                            </dt>
                            <dd className="mt-1 text-sm text-muted-foreground">
                              {caseItem.problem}
                            </dd>
                          </div>
                          <div>
                            <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest">
                              <Stethoscope
                                className="h-3.5 w-3.5 text-gold-deep"
                                aria-hidden="true"
                              />
                              Clinic Protocol
                            </dt>
                            <dd className="mt-1 text-sm font-medium text-charcoal">
                              {caseItem.therapyApproach}
                            </dd>
                          </div>
                        </dl>

                        <div className="mt-5">
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-forest">
                            {pick("Observed Outcomes", "मुख्य परिणाम")}
                          </h4>
                          <ul className="mt-2.5 space-y-2">
                            {(isHindi && hiCase ? hiCase.resultsKey : caseItem.resultsKey).map(
                              (result) => (
                                <li
                                  key={result}
                                  className="flex items-start gap-2 text-sm text-charcoal"
                                >
                                  <CheckCircle2
                                    className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                                    aria-hidden="true"
                                  />
                                  <span>{result}</span>
                                </li>
                              ),
                            )}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-beige pt-6">
                        <Link
                          to="/booking"
                          search={{ reason: caseItem.title }}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
                        >
                          <span>{pick("Book Consultation", "परामर्श बुक करें")}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                        <a
                          href={whatsappLink(caseItem.enquiryMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-forest/25 bg-ivory px-5 text-sm font-semibold text-forest transition-colors hover:bg-cream"
                        >
                          <MessageCircle className="h-4 w-4 text-forest" aria-hidden="true" />
                          <span>{pick("Enquire on WhatsApp", "व्हाट्सएप पर पूछें")}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Documentation Transparency Note */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-beige bg-cream p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
              <strong className="text-forest">
                {pick("Observational documentation notice:", "क्लिनिकल अवलोकन सूचना:")}
              </strong>{" "}
              {pick(
                "Photographs shown above are unretouched single-case clinical records taken with informed consent at Sanidhya Naturopathy Center, Lucknow. They reflect individual observations rather than controlled trial efficacy; outcomes vary by age, severity, and timely orthopedic or ophthalmologic co-management.",
                "ऊपर दिखाए गए चित्र लखनऊ स्थित सानिध्य नैचुरोपैथी सेंटर में रोगियों की सहमति से लिए गए वास्तविक क्लिनिकल अवलोकन हैं। ये किसी निश्चित परिणाम की गारंटी नहीं देते और उम्र, स्थिति व विशेषज्ञ चिकित्सकीय परामर्श पर निर्भर करते हैं।",
              )}{" "}
              <Link
                to="/medical-disclaimer"
                className="font-semibold text-forest underline underline-offset-4 hover:text-gold-deep"
              >
                {pick("Read medical disclaimer", "मेडिकल अस्वीकरण पढ़ें")}
              </Link>
            </p>
          </div>
          <a
            href={clinic.phoneHref}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-forest/25 bg-white px-5 text-xs font-semibold text-forest transition-colors hover:bg-ivory"
          >
            <Phone className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
            <span>{clinic.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/80 text-white transition-colors hover:bg-charcoal"
              aria-label="Close image preview"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="flex max-h-[90vh] flex-col">
              <div className="flex flex-1 items-center justify-center overflow-auto bg-cream p-3">
                <img
                  src={lightboxImage.src}
                  alt={lightboxImage.title}
                  width={lightboxImage.width}
                  height={lightboxImage.height}
                  className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain"
                />
              </div>
              <div className="border-t border-beige bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                  {lightboxImage.stageLabel}
                </p>
                <h4 className="mt-1 font-display text-xl font-semibold text-forest">
                  {lightboxImage.title}
                </h4>
                <p className="mt-1 text-sm text-muted-foreground">{lightboxImage.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
