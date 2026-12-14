# Implementation Changelog — Sanidhya Naturopathy Center SEO, AEO & GEO Transformation

- **Date:** 2026-12-15
- **Project:** Sanidhya Naturopathy Center (`https://www.sanidhyanaturopathy.in`)
- **Location:** H-D/98, Sector I Main Road, Sector I, Janki Vihar Colony, Jankipuram, Lucknow, Uttar Pradesh 226021
- **Framework:** TanStack Start + React 19 + Vite 8 + Tailwind CSS v4 + Nitro (Cloudflare Workers target)

---

## 1. Before-and-After Summary

| Dimension | Baseline (Before) | Implemented (After) |
|---|---|---|
| **Indexable Public Routes** | 13 routes | **26 public routes** (+ 1 `noindex` `/seo-monitor` dashboard, `/robots.txt`, `/sitemap.xml`) |
| **301 Permanent Redirects** | None (TanStack Router returned `307` for trailing slashes; no alias redirects) | `301` permanent redirects in `src/server.ts` for apex (`sanidhyanaturopathy.in` → `www`), HTTP → HTTPS, trailing slashes, and 13 legacy/architecture alias paths |
| **Canonical Origin Pinning** | Trusted unvalidated `X-Forwarded-Host` / `window.location.origin` | Pinned to `VITE_SITE_URL` / `SITE_URL` / `PRODUCTION_ORIGIN` in production (`src/lib/seo.ts`) |
| **404 Status & Robots** | Returned HTTP 404, but `__root.tsx` emitted indexable homepage metadata | Emits `<meta name="robots" content="noindex, nofollow">` and 404 title when unmatched (`isNotFoundOnly` in `src/routes/__root.tsx`) |
| **XML Sitemap (`sitemap.xml`)** | Dynamic `new Date()` stamped all 13 URLs on every request | 26 verified public URLs with explicit per-route `lastmod` dates and XML-escaped `<loc>` (`src/routes/sitemap[.]xml.ts`) |
| **AI & Search Crawler Policy (`robots.txt`)** | Allowed search bots, implicitly allowed all training scrapers via `*` | Explicitly allows `Googlebot`, `Bingbot`, `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Applebot`; separates & disallows training crawlers (`GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`, `Bytespider`), `/_serverFn/`, and `/seo-monitor` |
| **Structured Data (`JSON-LD`)** | Orphan `MedicalClinic` / `Organization` nodes per route; invalid `MedicalTherapy.provider`/`areaServed`; string `location` on `Course`; 1-item `BreadcrumbList` on `/` | Connected `@id` graph (`#website`, `#clinic`, `#physician`, `#webpage`, `#breadcrumb`, `#article`); unified `clinicAddressSchema()`; fixed `["MedicalTherapy", "Service"]`; `CourseInstance` `Place` + `PostalAddress`; `buildFaqSchema` for machine-readable Q&A |
| **GEO / SSR Citability** | `FAQ.tsx` unmounted answers 2–7 (`{isOpen && ...}`); no Quick Answer boxes or comparison tables; English-only initial SSR | All 8 FAQ answers in SSR DOM (`hidden={!isOpen}`); 40–60 word Quick Answer boxes; semantic HTML `<Table>` comparisons; explicit **"OPD Day-Care Clinic Only"** clarification; `?lang=hi` SSR + inline `lang="hi"` summaries |
| **YMYL / Healthcare E-E-A-T** | Risky claims in `clinicalCases.ts` / `i18n.tsx` (`"चमत्कारिक सुधार"`, `"Fully corrected"`, `"100% natural — avoided laser / surgery"`); no visible review dates, author bylines, references, or standalone Disclaimer/Privacy pages | Softened to observational documentation with pediatric/ophthalmologic co-management notices; added `<MedicalEditorialMeta />` (author, reviewer, published/last-reviewed dates, CCRYN/ICMR-NIN/NCCIH references, contraindications) + dedicated `/medical-disclaimer` and `/privacy-policy` pages |
| **Core Web Vitals & Caching** | Hero Slides 1–3 mounted eagerly on hydration; eager Maps `<iframe>` on scroll; un-deduplicated `useClinicData()`; no `public/_headers` or SSR `Cache-Control`; main bundle `658 KB` | Hero Slide 0 `<link rel="preload">` + deferred Slides 1–3; click-to-load `ClinicMapFacade`; `LazyMotion` (`domAnimation`); lazy-loaded below-fold homepage sections (`Booking`, `ClinicalCases`, `LocationHours`); `fetchLiveClinicConfig` singleton + TTL cache; `public/_headers` + SSR `Cache-Control`; main client chunk reduced to `~650 KB` while adding 14 new routes & code-splitting interactive chunks |
| **Conversion & Privacy Analytics** | Mobile-only floating bar (`MutationObserver`); GA4 missing `allow_google_signals: false` and `cta_book_click` tracking | Added desktop sticky WhatsApp + Book OPD pill (`FloatingContactButtons.tsx`); removed `MutationObserver`; hardened GA4 config (`anonymize_ip`, `allow_google_signals: false`, `allow_ad_personalization_signals: false`); added zero-PII `trackBookCtaClick`, `trackModalEvent`, `trackPostBookingWhatsApp` |
| **Test Suite & Bug Fixes** | 1 test failing (`opd-appointment.test.ts` UTC date shift at 01:09 AM IST); `01:00 PM` Sunday validation bug in `appointment.ts` | Fixed IST date helper in `opd-appointment.test.ts` and Sunday slot minute check in `appointment.ts`; expanded `app-routing.test.tsx` (27 routes) and `analytics.test.ts`; **51/51 tests passing**, `0` TypeScript errors, `0` ESLint errors on modified/new files |

---

## 2. Files Added & Modified

### Core Libraries & Server
- `src/lib/clinic.ts` — Updated `category` to `"Naturopathy Clinic"`, added `careFormat`, `consultationFee`, `consultationDuration`, optional GBP `geo` slot, and cleaned up stale comments.
- `src/lib/seo.ts` — Pinned production origin, added `clinicRef`, `websiteRef`, `physicianRef`, `clinicAddressSchema`, `buildWebPageSchema`, `buildFaqSchema`, `buildArticleSchema`, `noindex` support, and unified `MedicalClinic` / `Physician` / `WebSite` / `BreadcrumbList` schemas.
- `src/lib/clinicalCases.ts` & `src/lib/i18n.tsx` — Remediated YMYL cure/absolute claims in EN & HI; added SSR `initialLang` support to `LanguageProvider`.
- `src/lib/appointment.ts` — Fixed Sunday afternoon slot check (`>= 14 * 60` instead of rejecting `"01:00 PM"`) and removed `any` casts.
- `src/lib/clinicSync.ts` — Added module-level request deduplication (`inFlightFetch`) and 5-minute memory cache; removed unverified `@sanidhyawellness.com` fallback emails.
- `src/lib/analytics.ts` — Added `trackBookCtaClick`, `trackModalEvent`, and `trackPostBookingWhatsApp` (strictly zero patient PII).
- `src/server.ts` — Added `301` permanent redirects (apex → `www`, HTTP → HTTPS, trailing slashes, 13 path aliases) and SSR HTML `Cache-Control` headers.
- `public/_headers` — Added long-lived caching headers for favicons, logo, OG image, manifest, and `llms.txt`.
- `public/llms.txt` — Updated to 21 canonical `https://www.sanidhyanaturopathy.in/...` URLs with OPD day-care clarity and `Last Updated: 2026-12-15`.
- `eslint.config.js` — Added `.wrangler`, `.tanstack`, and `seo-reports` to ESLint `ignores`.

### Components
- `src/styles.css` — Removed `text-rendering: optimizeLegibility` and deduplicated reduced-motion / `.no-scrollbar` rules.
- `src/components/site/MedicalEditorialMeta.tsx` *(new)* — Shared E-E-A-T attribution, dates, references, and contraindication notice.
- `src/components/site/ClinicMapFacade.tsx` *(new)* — Zero-JS click-to-load Google Maps facade pinned to Place ID `ChIJJ80omK1XmTkRSp7MzWn02MU`.
- `src/components/site/Hero.tsx` — Aligned primary H1 to `"Naturopathy Centre in Jankipuram, Lucknow"`, deferred Slides 1–3 post-LCP, removed hero scroll-parallax listeners.
- `src/components/site/About.tsx` & `src/components/site/DoctorSpotlight.tsx` — Added responsive `srcSet`/`sizes` for mobile WebP assets and OPD day-care entity clarity.
- `src/components/site/LocationHours.tsx` — Integrated `ClinicMapFacade` and fixed `status` badge container height (`min-h-[30px]`) to prevent CLS.
- `src/components/site/FAQ.tsx` — Kept all 8 FAQ answers mounted in SSR HTML (`hidden={!isOpen}`), added OPD-only and Jankipuram/Aliganj proximity Q&As, and exported `HOMEPAGE_FAQ_SCHEMA_ITEMS`.
- `src/components/site/FloatingContactButtons.tsx` — Removed `MutationObserver` and added desktop sticky WhatsApp + Book OPD bar (hidden on `/booking`).
- `src/components/site/Header.tsx`, `src/components/site/Footer.tsx`, `src/components/site/primitives.tsx`, `src/components/site/LeadCapturePopup.tsx` — Migrated to `m` under `LazyMotion` (`domAnimation`); updated footer links to all verified hubs, `/facilities`, `/consultation-fees`, `/faq`, `/health-guides`, `/privacy-policy`, `/medical-disclaimer`.
- `src/components/site/Services.tsx` & `src/components/site/ClinicalCases.tsx` — Linked `/treatments/naturopathy`, `/treatments/diet-nutrition`, and `/medical-disclaimer` with bilingual observational notice.

### Routes (Modified & New)
- **Modified:** `src/routes/__root.tsx`, `src/routes/index.tsx`, `src/routes/about.tsx`, `src/routes/doctor.tsx`, `src/routes/services.tsx`, `src/routes/contact.tsx`, `src/routes/lucknow.tsx`, `src/routes/results.tsx`, `src/routes/booking.tsx`, `src/routes/robots[.]txt.ts`, `src/routes/sitemap[.]xml.ts`, and all 5 existing `/treatments/*` routes.
- **New Verified Public Routes:**
  - `src/routes/treatments/naturopathy.tsx` (`/treatments/naturopathy`)
  - `src/routes/treatments/diet-nutrition.tsx` (`/treatments/diet-nutrition`)
  - `src/routes/facilities.tsx` (`/facilities`)
  - `src/routes/consultation-fees.tsx` (`/consultation-fees`)
  - `src/routes/faq.tsx` (`/faq`)
  - `src/routes/privacy-policy.tsx` (`/privacy-policy`)
  - `src/routes/medical-disclaimer.tsx` (`/medical-disclaimer`)
  - `src/routes/health-guides/index.tsx` (`/health-guides`)
  - `src/routes/health-guides/complete-guide-to-naturopathy-in-lucknow.tsx`
  - `src/routes/health-guides/what-to-expect-naturopathy-consultation.tsx`
  - `src/routes/health-guides/naturopathy-vs-ayurveda.tsx`
  - `src/routes/health-guides/acupressure-benefits-limitations-precautions.tsx`
  - `src/routes/health-guides/visiting-sanidhya-jankipuram-guide.tsx`
- **New Internal Monitoring Route (`noindex, nofollow`):**
  - `src/routes/seo-monitor.tsx` (`/seo-monitor`)

### Excluded Unverified Items
- `/treatments/therapeutic-massage` was intentionally **not** created because therapeutic massage is not among the 23 verified clinic services in `src/lib/clinic.ts`.
- Multi-branch locality doorway pages (`/locations/aliganj`, `/locations/gomti-nagar`, etc.) were **not** created; all Lucknow access guidance remains consolidated on `/lucknow` and `/health-guides/visiting-sanidhya-jankipuram-guide`.

---

## 3. Verification Performed

- **TypeScript (`npx tsc --noEmit`):** Passed with 0 errors.
- **Unit & Routing Tests (`npm test`):** 6 test files passed, **51/51 tests passed** (covering all 27 routes, GA4 analytics zero-PII events, OPD validation & Sunday hours in IST, ClinicX payload, form validation, lead capture, and lead popup).
- **ESLint:** 0 errors across all modified and newly created files (`8` pre-existing `react-refresh/only-export-components` warnings in `primitives.tsx` and `i18n.tsx`; untouched legacy files in `src/components/ui/` and `src/components/site/Booking.tsx`/`Approach.tsx` retain pre-existing Prettier formatting warnings).
- **Production Build (`npm run build`):** Client + SSR + Cloudflare Nitro worker built cleanly.

---

## 4. Missing Access & Required Clinic Owner Approvals

1. **Doctor Qualifications & Registration (`src/lib/appointment.ts:9`):** Currently reads `"BNYS / BAMS, MD (Naturopathy & Holistic Medicine)"`. Clinic owner must confirm Dr. Kamal Kishore's exact verified degree(s), awarding university, and state/central AYUSH/Naturopathy registration number so `Physician` schema `hasCredential` can be published accurately.
2. **Exact GBP Coordinates (`src/lib/clinic.ts`):** `clinic.geo` is intentionally left `undefined` until the exact 5-decimal latitude/longitude pin is copied directly from the Google Business Profile (`place_id:ChIJJ80omK1XmTkRSp7MzWn02MU`).
3. **Google Business Profile & External Citations:** Owner OTP/account access is needed to standardize directory names (fixing `"Sanidhya Yog Naturopathy and Accupressure Centre"` on Justdial and `"Sanidhya Yoga Naturopathy & Accupressure Center"` on Sulekha), verify GBP primary category, sync Bing Places, claim Apple Business Connect, and create/verify Practo & Lybrate profiles.
4. **ClinicX CRM & Official Email Alignment:** Confirm whether an official `@sanidhyanaturopathy.in` email exists and verify that `clinicx.digiwil.com` live config matches canonical NAP (`Sanidhya Naturopathy Center`, `+91 94150 26684`, Sector I Jankipuram).
5. **Environment Variables & Cloudflare WAF:** Verify `VITE_SITE_URL`, `VITE_GA_MEASUREMENT_ID`, and `VITE_GSC_VERIFICATION` in production deployment settings, and confirm Cloudflare Bot Fight Mode / WAF does not challenge `OAI-SearchBot`, `Claude-SearchBot`, or `PerplexityBot`.
6. **Live Incognito AI Benchmark:** Run the 10 neutral queries in `seo-reports/ai-visibility-baseline.csv` manually/incognito from Lucknow across Google AI Overviews, ChatGPT Search, Gemini, Perplexity, and Copilot to replace the `"Not yet tested live"` rows with dated observations.
