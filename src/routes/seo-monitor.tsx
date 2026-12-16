import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  Database,
  Gauge,
  Globe,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { clinic, fullAddress } from "@/lib/clinic";
import { buildPageMeta, getRequestOrigin, PRODUCTION_ORIGIN } from "@/lib/seo";
import { cn } from "@/lib/utils";

const PAGE_TITLE = "Internal SEO & AI Visibility Monitor | Sanidhya Naturopathy Center";
const PAGE_DESCRIPTION =
  "Internal noindex dashboard tracking route coverage, Core Web Vitals targets, GA4 privacy-safe events, citation parity, and live AI prompt benchmark checks.";

export const Route = createFileRoute("/seo-monitor")({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    return buildPageMeta({
      origin,
      pathname: "/seo-monitor",
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      noindex: true,
    });
  },
  component: SeoMonitorPage,
});

interface RouteCoverageItem {
  path: string;
  role: string;
  clickDepth: string;
  schemas: string;
  indexPolicy: "index, follow" | "noindex, nofollow";
}

const ROUTE_COVERAGE: RouteCoverageItem[] = [
  {
    path: "/",
    role: "Homepage & clinic entity hub",
    clickDepth: "0",
    schemas: "MedicalClinic, WebSite, WebPage, FAQPage",
    indexPolicy: "index, follow",
  },
  {
    path: "/services",
    role: "23 therapies & Reiki courses directory",
    clickDepth: "1",
    schemas: "CollectionPage, ItemList, Service, Course, BreadcrumbList",
    indexPolicy: "index, follow",
  },
  {
    path: "/doctor",
    role: "Dr. Kamal Kishore practitioner profile",
    clickDepth: "1",
    schemas: "ProfilePage, Physician/Person, WebPage, BreadcrumbList",
    indexPolicy: "index, follow",
  },
  {
    path: "/booking",
    role: "Digital OPD token scheduling",
    clickDepth: "1",
    schemas: "MedicalWebPage, ReserveAction, BreadcrumbList",
    indexPolicy: "index, follow",
  },
  {
    path: "/consultation-fees",
    role: "Transparent ₹600 OPD & modality fee guide",
    clickDepth: "1",
    schemas: "MedicalWebPage, FAQPage, OfferCatalog",
    indexPolicy: "index, follow",
  },
  {
    path: "/facilities",
    role: "Ground-floor therapy suites & accessibility",
    clickDepth: "1",
    schemas: "MedicalWebPage, LocationFeatureSpecification",
    indexPolicy: "index, follow",
  },
  {
    path: "/results",
    role: "Documented patient case records",
    clickDepth: "1",
    schemas: "CollectionPage, FAQPage, BreadcrumbList",
    indexPolicy: "index, follow",
  },
  {
    path: "/lucknow",
    role: "23 Lucknow localities & transit corridors",
    clickDepth: "1",
    schemas: "MedicalWebPage, BreadcrumbList",
    indexPolicy: "index, follow",
  },
  {
    path: "/faq",
    role: "Comprehensive OPD & therapy Q&A",
    clickDepth: "1",
    schemas: "FAQPage, BreadcrumbList",
    indexPolicy: "index, follow",
  },
  {
    path: "/about",
    role: "Panchamahabhuta philosophy & standards",
    clickDepth: "1",
    schemas: "AboutPage, BreadcrumbList",
    indexPolicy: "index, follow",
  },
  {
    path: "/contact",
    role: "Map facade, hours & callback enquiry",
    clickDepth: "1",
    schemas: "ContactPage, BreadcrumbList",
    indexPolicy: "index, follow",
  },
  {
    path: "/treatments/naturopathy",
    role: "Core naturopathy & Panchamahabhuta guide",
    clickDepth: "2",
    schemas: "MedicalWebPage, MedicalTherapy, BreadcrumbList",
    indexPolicy: "index, follow",
  },
  {
    path: "/treatments/hydrotherapy-mud-therapy",
    role: "Hydrotherapy, mud packs & herbal steam",
    clickDepth: "2",
    schemas: "MedicalWebPage, MedicalTherapy/Service, BreadcrumbList",
    indexPolicy: "index, follow",
  },
  {
    path: "/treatments/acupressure-sujok-lucknow",
    role: "Acupressure & Sujok correspondence therapy",
    clickDepth: "2",
    schemas: "MedicalWebPage, MedicalTherapy/Service, BreadcrumbList",
    indexPolicy: "index, follow",
  },
  {
    path: "/treatments/spine-back-pain",
    role: "Spine, slip disc, sciatica & cervical care",
    clickDepth: "2",
    schemas: "MedicalWebPage, Service, BreadcrumbList",
    indexPolicy: "index, follow",
  },
  {
    path: "/treatments/gut-metabolic-care",
    role: "Digestive, blood sugar & BP support",
    clickDepth: "2",
    schemas: "MedicalWebPage, Service, BreadcrumbList",
    indexPolicy: "index, follow",
  },
  {
    path: "/treatments/diet-nutrition",
    role: "Satvik diet & seasonal kitchen nutrition",
    clickDepth: "2",
    schemas: "MedicalWebPage, Service, BreadcrumbList",
    indexPolicy: "index, follow",
  },
  {
    path: "/treatments/yoga-reiki-lucknow",
    role: "Therapeutic yoga, Yoga Nidra & Usui Reiki",
    clickDepth: "2",
    schemas: "MedicalWebPage, Service, Course, BreadcrumbList",
    indexPolicy: "index, follow",
  },
  {
    path: "/treatments/reiki-healing-lucknow",
    role: "Dedicated Usui Reiki healing & Level I–II courses",
    clickDepth: "2",
    schemas: "MedicalWebPage, Service, Course, FAQPage, BreadcrumbList",
    indexPolicy: "index, follow",
  },
  {
    path: "/health-guides/visiting-sanidhya-jankipuram-guide",
    role: "First-visit Jankipuram patient guide",
    clickDepth: "2",
    schemas: "MedicalWebPage, Article, BreadcrumbList",
    indexPolicy: "index, follow",
  },
  {
    path: "/health-guides/usui-reiki-healing-guide-lucknow",
    role: "Usui Reiki sessions, training & safety guide",
    clickDepth: "2",
    schemas: "MedicalWebPage, Article, BreadcrumbList",
    indexPolicy: "index, follow",
  },
  {
    path: "/privacy-policy",
    role: "DPDP Act 2023 data handling notice",
    clickDepth: "1",
    schemas: "WebPage, BreadcrumbList",
    indexPolicy: "index, follow",
  },
  {
    path: "/medical-disclaimer",
    role: "Clinical scope & safety limitations",
    clickDepth: "1",
    schemas: "WebPage, BreadcrumbList",
    indexPolicy: "index, follow",
  },
  {
    path: "/seo-monitor",
    role: "Internal SEO & AI visibility dashboard",
    clickDepth: "Direct",
    schemas: "None (internal tool)",
    indexPolicy: "noindex, nofollow",
  },
];

const CWV_TARGETS = [
  {
    metric: "LCP (Largest Contentful Paint)",
    target: "<= 2.5 s",
    focus: "Preloaded hero WebP, SSR HTML, single slide-0 eager image",
  },
  {
    metric: "INP (Interaction to Next Paint)",
    target: "<= 200 ms",
    focus: "Click-to-load Maps facade, lazy below-fold sections, minimal hydration",
  },
  {
    metric: "CLS (Cumulative Layout Shift)",
    target: "<= 0.1",
    focus: "Explicit width/height on images, min-h-[520px] Suspense placeholders",
  },
];

const GA4_EVENTS = [
  {
    name: "cta_book_click",
    trigger: "Primary 'Book OPD Appointment' CTA clicks",
    piiSafe: "source_location only",
  },
  {
    name: "book_appointment_success",
    trigger: "ClinicX / OPD token issued successfully",
    piiSafe: "booking_mode, currency (INR), value (600)",
  },
  {
    name: "contact_call_click",
    trigger: "Telephone link taps (+91 94150 26684)",
    piiSafe: "source_location, method=telephone",
  },
  {
    name: "contact_whatsapp_click",
    trigger: "WhatsApp clinic desk link taps",
    piiSafe: "source_location, method=whatsapp",
  },
  {
    name: "directions_click",
    trigger: "Google Maps directions link taps",
    piiSafe: "source_location, method=google_maps",
  },
];

const CITATION_SUMMARY = [
  {
    platform: "Google Business Profile (GBP)",
    tier: "Tier 1",
    status: "Active Place ID (ChIJJ80omK1XmTkRSp7MzWn02MU) · 4.7/5 (48 reviews)",
    action: "Verify live dashboard categories, website URL, and exact lat/lng GeoCoordinates.",
  },
  {
    platform: "Bing Places & Apple Business Connect",
    tier: "Tier 1",
    status: "Unverified / Pending claim",
    action: "Sync canonical NAP from verified GBP for Bing Copilot & Apple Maps.",
  },
  {
    platform: "WhatsApp Business Profile",
    tier: "Tier 1",
    status: "Active link (wa.me/919415026684)",
    action: "Verify business profile address, hours, website URL, and ₹600 OPD info match 1:1.",
  },
  {
    platform: "Justdial & Sulekha",
    tier: "Tier 2",
    status: "Observed under legacy 'Sanidhya Yog/Yoga ... Accupressure' spelling",
    action: "Claim via OTP and standardize name to 'Sanidhya Naturopathy Center' + PIN 226021.",
  },
  {
    platform: "Practo & Lybrate",
    tier: "Tier 2",
    status: "Not yet listed",
    action: "Submit verified profile for Dr. Kamal Kishore with ₹600 OPD fee & canonical NAP.",
  },
];

type BenchmarkStatus = "pending" | "cited-top" | "cited-other" | "absent";

interface PromptCheckItem {
  id: string;
  query: string;
  language: "EN" | "HI";
  status: BenchmarkStatus;
  lastChecked: string;
  notes: string;
}

const DEFAULT_PROMPTS: PromptCheckItem[] = [
  {
    id: "P01",
    query: "best naturopathy center in Jankipuram Lucknow",
    language: "EN",
    status: "pending",
    lastChecked: "",
    notes: "Check direct citation of sanidhyanaturopathy.in vs Justdial/Sulekha.",
  },
  {
    id: "P02",
    query: "Sanidhya Naturopathy Center Lucknow consultation fee OPD cost",
    language: "EN",
    status: "pending",
    lastChecked: "",
    notes: "Verify ₹600 OPD fee & OPD-only day-care note appear cleanly.",
  },
  {
    id: "P03",
    query: "non-surgical slip disc sciatica treatment naturopathy Lucknow",
    language: "EN",
    status: "pending",
    lastChecked: "",
    notes: "Verify /treatments/spine-back-pain and Dr. Kamal Kishore appear.",
  },
  {
    id: "P04",
    query: "Dr Kamal Kishore naturopath Jankipuram Lucknow",
    language: "EN",
    status: "pending",
    lastChecked: "",
    notes: "Verify /doctor ProfilePage and 4.7/5 (48 reviews) grounding.",
  },
  {
    id: "P05",
    query: "hydrotherapy mud therapy herbal steam bath Lucknow",
    language: "EN",
    status: "pending",
    lastChecked: "",
    notes: "Verify /treatments/hydrotherapy-mud-therapy clinical distinction.",
  },
  {
    id: "P06",
    query: "acupressure Sujok therapy Jankipuram Lucknow",
    language: "EN",
    status: "pending",
    lastChecked: "",
    notes: "Verify /treatments/acupressure-sujok-lucknow citation.",
  },
  {
    id: "P07",
    query: "Usui Reiki Level 1 Level 2 course Lucknow",
    language: "EN",
    status: "pending",
    lastChecked: "",
    notes: "Verify Course schema and /treatments/yoga-reiki-lucknow.",
  },
  {
    id: "P08",
    query: "naturopathy for diabetes blood pressure digestive issues Lucknow",
    language: "EN",
    status: "pending",
    lastChecked: "",
    notes: "Verify /treatments/gut-metabolic-care and /treatments/diet-nutrition.",
  },
  {
    id: "P09",
    query: "जानकीपुरम लखनऊ में नेचुरोपैथी सेंटर",
    language: "HI",
    status: "pending",
    lastChecked: "",
    notes: "Check SSR Hindi summary visibility in Google AIO / Gemini / Perplexity.",
  },
  {
    id: "P10",
    query: "लखनऊ में स्लिप डिस्क और कमर दर्द का बिना ऑपरेशन इलाज",
    language: "HI",
    status: "pending",
    lastChecked: "",
    notes: "Check Hindi slip disc / back pain summary extraction.",
  },
  {
    id: "P11",
    query: "reiki master near me Jankipuram Lucknow",
    language: "EN",
    status: "pending",
    lastChecked: "",
    notes: "Check /treatments/reiki-healing-lucknow and GBP Reiki visibility.",
  },
];

const STORAGE_KEY = "sanidhya_seo_ai_benchmark_v1";

function SeoMonitorPage() {
  const [checks, setChecks] = useState<PromptCheckItem[]>(DEFAULT_PROMPTS);
  const [sessionPerf, setSessionPerf] = useState<{ ttfbMs: number | null; lcpMs: number | null }>({
    ttfbMs: null,
    lcpMs: null,
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as PromptCheckItem[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setChecks(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || typeof performance === "undefined") return;
    try {
      const nav = performance.getEntriesByType("navigation")[0] as
        PerformanceNavigationTiming | undefined;
      if (nav) {
        setSessionPerf((prev) => ({
          ...prev,
          ttfbMs: Math.round(Math.max(0, nav.responseStart - nav.requestStart)),
        }));
      }
      if (typeof PerformanceObserver !== "undefined") {
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const last = entries[entries.length - 1];
          if (last) {
            setSessionPerf((prev) => ({ ...prev, lcpMs: Math.round(last.startTime) }));
          }
        });
        observer.observe({ type: "largest-contentful-paint", buffered: true });
        return () => observer.disconnect();
      }
    } catch {
      // Browser may not support PerformanceObserver LCP
    }
    return undefined;
  }, []);

  const persistChecks = (next: PromptCheckItem[]) => {
    setChecks(next);
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
  };

  const updateCheck = (id: string, patch: Partial<PromptCheckItem>) => {
    const todayIso = new Date().toISOString().slice(0, 10);
    const next = checks.map((item) =>
      item.id === id ? { ...item, ...patch, lastChecked: patch.lastChecked ?? todayIso } : item,
    );
    persistChecks(next);
  };

  const resetChecks = () => {
    persistChecks(DEFAULT_PROMPTS);
  };

  const completedCount = checks.filter((c) => c.status !== "pending").length;
  const topCitedCount = checks.filter((c) => c.status === "cited-top").length;

  return (
    <div className="pt-20 sm:pt-24">
      <section className="border-b border-beige bg-cream py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-deep/30 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-gold-deep">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>NOINDEX · Internal Clinic Team Dashboard</span>
              </span>
              <h1 className="mt-4 font-display text-3xl font-semibold text-forest sm:text-5xl">
                Technical SEO &amp; AI Visibility Monitor
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
                Operational checklist for {clinic.name} ({PRODUCTION_ORIGIN}). Benchmark entries are
                stored locally in your browser via <code>localStorage</code>—never fabricated.
              </p>
            </div>
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center rounded-full border border-forest/25 bg-white px-5 text-xs font-semibold text-forest hover:bg-ivory"
            >
              Return to Clinic Home
            </Link>
          </div>
        </div>
      </section>

      {/* Core Web Vitals & GA4 Telemetry */}
      <section className="bg-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-12">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-beige bg-white p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-forest">
                <Gauge className="h-5 w-5 text-gold-deep" aria-hidden="true" />
                <h2 className="font-display text-2xl font-semibold">Core Web Vitals Targets</h2>
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">
                Target thresholds for mobile &amp; desktop Search Console field evaluation.
              </p>

              <div className="mt-5 divide-y divide-beige border-t border-beige">
                {CWV_TARGETS.map((row) => (
                  <div key={row.metric} className="py-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-forest">{row.metric}</span>
                      <span className="rounded-full bg-sage-soft px-2.5 py-0.5 text-xs font-semibold text-forest tabular-nums">
                        {row.target}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{row.focus}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl border border-beige bg-cream p-3.5 text-xs text-charcoal">
                <span className="font-semibold text-forest">Current Browser Session: </span>
                TTFB: {sessionPerf.ttfbMs !== null ? `${sessionPerf.ttfbMs} ms` : "Measuring…"} ·
                LCP: {sessionPerf.lcpMs !== null ? `${sessionPerf.lcpMs} ms` : "Awaiting paint"}
              </div>
            </div>

            <div className="rounded-2xl border border-beige bg-white p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-forest">
                <BarChart3 className="h-5 w-5 text-gold-deep" aria-hidden="true" />
                <h2 className="font-display text-2xl font-semibold">GA4 Privacy-Safe Events</h2>
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">
                Configured with anonymized IP and disabled Google Signals/ad personalization (zero
                patient PII).
              </p>

              <div className="mt-5 divide-y divide-beige border-t border-beige">
                {GA4_EVENTS.map((ev) => (
                  <div key={ev.name} className="py-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <code className="rounded bg-cream px-2 py-0.5 text-xs font-semibold text-forest">
                        {ev.name}
                      </code>
                      <span className="text-[11px] font-medium text-gold-deep">{ev.piiSafe}</span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{ev.trigger}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Route Coverage & Click Depth Matrix */}
          <div className="rounded-2xl border border-beige bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-forest">
              <Globe className="h-5 w-5 text-gold-deep" aria-hidden="true" />
              <h2 className="font-display text-2xl font-semibold">
                Route Coverage &amp; Click-Depth Matrix ({ROUTE_COVERAGE.length} routes)
              </h2>
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">
              Every indexable clinic route sits within 1–2 clicks of <code>/</code> and emits
              canonical Schema.org JSON-LD.
            </p>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-beige text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    <th className="py-3 pr-4">Route Path</th>
                    <th className="py-3 pr-4">Page Role</th>
                    <th className="py-3 pr-4">Depth</th>
                    <th className="py-3 pr-4">Schema.org Entities</th>
                    <th className="py-3">Robots Policy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-beige">
                  {ROUTE_COVERAGE.map((r) => (
                    <tr key={r.path} className="hover:bg-ivory/60">
                      <td className="py-2.5 pr-4 font-mono font-semibold text-forest">
                        <a
                          href={r.path}
                          className="underline decoration-beige underline-offset-4 hover:text-gold-deep"
                        >
                          {r.path}
                        </a>
                      </td>
                      <td className="py-2.5 pr-4 text-charcoal">{r.role}</td>
                      <td className="py-2.5 pr-4 tabular-nums text-muted-foreground">
                        {r.clickDepth}
                      </td>
                      <td className="py-2.5 pr-4 text-muted-foreground">{r.schemas}</td>
                      <td className="py-2.5">
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                            r.indexPolicy === "noindex, nofollow"
                              ? "bg-cream text-gold-deep border border-gold-deep/30"
                              : "bg-sage-soft text-forest",
                          )}
                        >
                          {r.indexPolicy}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Local Citation Audit Summary */}
          <div className="rounded-2xl border border-beige bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-forest">
              <Database className="h-5 w-5 text-gold-deep" aria-hidden="true" />
              <h2 className="font-display text-2xl font-semibold">
                Local Citation &amp; NAP Audit Summary
              </h2>
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">
              Canonical NAP: <strong>{clinic.name}</strong> · {fullAddress} · {clinic.phoneDisplay}
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {CITATION_SUMMARY.map((item) => (
                <div key={item.platform} className="rounded-xl border border-beige bg-ivory/60 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-forest">{item.platform}</h3>
                    <span className="rounded-full border border-beige bg-white px-2.5 py-0.5 text-[11px] font-semibold text-gold-deep">
                      {item.tier}
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-medium text-charcoal">{item.status}</p>
                  <p className="mt-1.5 text-xs text-muted-foreground">{item.action}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive AI Visibility Benchmark Checklist */}
          <div className="rounded-2xl border border-beige bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5 text-forest">
                  <ClipboardCheck className="h-5 w-5 text-gold-deep" aria-hidden="true" />
                  <h2 className="font-display text-2xl font-semibold">
                    Local &amp; AI Visibility Prompt Benchmark Log
                  </h2>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Run periodic incognito checks in Google AI Overviews, ChatGPT Search, Gemini,
                  Perplexity, and Copilot, then log verified observations locally.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-soft px-3 py-1 text-xs font-semibold text-forest tabular-nums">
                  <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                  Checked: {completedCount}/{checks.length} · Top cited: {topCitedCount}
                </span>
                <button
                  type="button"
                  onClick={resetChecks}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-beige px-3.5 text-xs font-semibold text-forest hover:bg-cream"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset log</span>
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {checks.map((item) => (
                <div
                  key={item.id}
                  className="grid gap-4 rounded-xl border border-beige bg-ivory/40 p-4 lg:grid-cols-12 lg:items-center"
                >
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-gold-deep">
                        {item.id}
                      </span>
                      <span className="rounded bg-cream px-1.5 py-0.5 text-[10px] font-semibold text-forest">
                        {item.language}
                      </span>
                      {item.lastChecked && (
                        <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground tabular-nums">
                          <CheckCircle2 className="h-3 w-3 text-forest" aria-hidden="true" />
                          {item.lastChecked}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm font-semibold text-forest">{item.query}</p>
                  </div>

                  <div className="lg:col-span-3">
                    <label htmlFor={`status-${item.id}`} className="sr-only">
                      Status for {item.id}
                    </label>
                    <select
                      id={`status-${item.id}`}
                      value={item.status}
                      onChange={(e) =>
                        updateCheck(item.id, { status: e.target.value as BenchmarkStatus })
                      }
                      className="min-h-[38px] w-full rounded-lg border border-input bg-white px-3 text-xs font-medium text-charcoal focus:border-forest focus:outline-none"
                    >
                      <option value="pending">Pending live check</option>
                      <option value="cited-top">Sanidhya cited (#1)</option>
                      <option value="cited-other">Sanidhya cited (#2+)</option>
                      <option value="absent">Not cited / Gap observed</option>
                    </select>
                  </div>

                  <div className="lg:col-span-4">
                    <label htmlFor={`notes-${item.id}`} className="sr-only">
                      Notes for {item.id}
                    </label>
                    <input
                      id={`notes-${item.id}`}
                      type="text"
                      value={item.notes}
                      onChange={(e) => updateCheck(item.id, { notes: e.target.value })}
                      placeholder="Observation or cited URL notes..."
                      className="min-h-[38px] w-full rounded-lg border border-input bg-white px-3 text-xs text-charcoal focus:border-forest focus:outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
