import { useState } from "react";
import { ArrowUpRight, Compass, MapPin, Navigation } from "lucide-react";
import { clinic, fullAddress } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const PINNED_MAP_EMBED =
  "https://www.google.com/maps?q=place_id:ChIJJ80omK1XmTkRSp7MzWn02MU&output=embed";

/**
 * Lightweight click-to-load Google Maps facade.
 * Keeps initial page load and scroll INP free of heavy Maps third-party scripts
 * while giving visitors instant address context, Google Maps directions, and 1-tap map loading.
 */
export function ClinicMapFacade({
  className,
  showFooterBar = false,
}: {
  className?: string;
  showFooterBar?: boolean;
}) {
  const { pick } = useLanguage();
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={cn(
        "flex h-full min-h-[26rem] flex-col overflow-hidden rounded-2xl border border-beige bg-cream",
        className,
      )}
    >
      {loaded ? (
        <iframe
          title="Map showing Sanidhya Naturopathy Center in Sector I, Jankipuram, Lucknow"
          src={PINNED_MAP_EMBED}
          width={800}
          height={520}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="h-full min-h-[22rem] w-full flex-1 border-0"
        />
      ) : (
        <div className="relative flex flex-1 flex-col justify-between bg-[radial-gradient(circle_at_top_right,rgba(184,154,98,0.16),transparent_55%),linear-gradient(160deg,#FAF8F1_0%,#EDE5D6_100%)] p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-forest">
              <MapPin className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
              <span>{pick("Sector I · Jankipuram, Lucknow", "सेक्टर I · जानकीपुरम, लखनऊ")}</span>
            </span>
            <span className="rounded-full bg-sage-soft px-3 py-1 text-[11px] font-semibold text-forest">
              PIN 226021
            </span>
          </div>

          <div className="my-6 max-w-md space-y-3">
            <h3 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
              {clinic.name}
            </h3>
            <p className="text-sm leading-relaxed text-charcoal">{fullAddress}</p>
            <div className="flex items-start gap-2 text-xs text-muted-foreground">
              <Compass className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
              <span>
                {pick(
                  "Near Engineering College Chauraha, Sitapur Road, Kursi Road & Tedhi Pulia Ring Road. Step-free ground-floor entry & visitor parking.",
                  "इंजीनियरिंग कॉलेज चौराहा, सीतापुर रोड, कुर्सी रोड व टेढ़ी पुलिया के पास। भूतल पर व्हीलचेयर-सुलभ प्रवेश व पार्किंग उपलब्ध।",
                )}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setLoaded(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
            >
              <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{pick("Load Interactive Google Map", "इंटरैक्टिव गूगल मैप लोड करें")}</span>
            </button>
            <a
              href={clinic.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-forest/25 bg-white px-5 text-xs font-semibold text-forest transition-colors hover:bg-ivory"
            >
              <span>{pick("Open in Google Maps", "गूगल मैप्स में खोलें")}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      {showFooterBar && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-beige bg-white px-5 py-3.5">
          <span className="text-xs text-muted-foreground">{fullAddress}</span>
          <a
            href={clinic.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-forest px-4 text-xs font-semibold text-ivory transition-colors hover:bg-forest-deep"
          >
            <span>{pick("Open Directions", "दिशा-निर्देश खोलें")}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}
