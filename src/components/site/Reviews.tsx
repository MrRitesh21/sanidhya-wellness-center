import { Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink } from "lucide-react";
import botanicalImg from "@/assets/botanical-band.webp";
import { clinic } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";
import { ParallaxBackdrop, Reveal } from "./primitives";
import { Stars } from "./Stars";

export function Reviews() {
  const { pick } = useLanguage();

  return (
    <section id="reviews" className="relative overflow-hidden bg-forest py-20 text-ivory sm:py-24">
      <ParallaxBackdrop range={32}>
        <img
          src={botanicalImg}
          alt=""
          width={1280}
          height={470}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover opacity-15"
        />
      </ParallaxBackdrop>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                {pick("Verified Google Profile", "सत्यापित गूगल प्रोफ़ाइल")}
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-ivory sm:text-4xl lg:text-5xl">
                {pick("Patient feedback on Google Maps", "गूगल मैप्स पर रोगियों के अनुभव")}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ivory/85">
                {pick(
                  "All public ratings come directly from Sanidhya Naturopathy Center's verified Google Business Profile in Jankipuram, Lucknow. Read unedited patient reviews directly on Google.",
                  "सभी सार्वजनिक रेटिंग जानकीपुरम, लखनऊ स्थित सानिध्य नैचुरोपैथी सेंटर की सत्यापित गूगल बिज़नेस प्रोफ़ाइल से ली गई हैं।",
                )}
              </p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <a
                  href={clinic.reviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gold px-6 text-sm font-semibold text-forest-deep transition-colors hover:bg-ivory"
                >
                  <span>{pick("Read reviews on Google", "गूगल पर समीक्षाएं पढ़ें")}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  to="/results"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-ivory/30 px-6 text-sm font-semibold text-ivory transition-colors hover:bg-ivory/10"
                >
                  <span>{pick("View clinical case records", "क्लिनिकल परिणाम देखें")}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 lg:justify-self-end">
              <div className="rounded-2xl border border-ivory/20 bg-forest-deep p-8 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  {pick("Google Rating", "गूगल रेटिंग")}
                </p>
                <div className="mt-3 flex items-baseline gap-3">
                  <span className="font-display text-6xl font-semibold leading-none text-ivory tabular-nums">
                    {clinic.rating}
                  </span>
                  <span className="text-base font-medium text-ivory/80">/ 5.0</span>
                </div>
                <div className="mt-4">
                  <Stars rating={clinic.rating} starClass="h-5 w-5" />
                </div>
                <p className="mt-3 text-sm text-ivory/85">
                  {pick(
                    `Based on ${clinic.reviewCount} patient reviews on Google Maps`,
                    `गूगल मैप्स पर ${clinic.reviewCount} रोगी समीक्षाओं पर आधारित`,
                  )}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
