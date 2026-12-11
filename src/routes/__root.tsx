import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingContactButtons } from "@/components/site/FloatingContactButtons";
import { PageTransition, ScrollProgressBar } from "@/components/site/primitives";
import { LanguageProvider } from "@/lib/i18n";
import { CLINIC_LOGO_SRC } from "@/components/site/logoAsset";
import { trackDirectionsClick, trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";
import { OPEN_BOOKING_EVENT } from "@/lib/bookingModal";
import {
  buildClinicSchema,
  buildWebSiteSchema,
  getRequestOrigin,
  OG_IMAGE_PATH,
  resolveAbsoluteUrl,
} from "@/lib/seo";

const LeadCapturePopup = lazy(() =>
  import("@/components/site/LeadCapturePopup").then((m) => ({ default: m.LeadCapturePopup })),
);

const GOOGLE_FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=Manrope:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap";

const GA_MEASUREMENT_ID = import.meta.env["VITE_GA_MEASUREMENT_ID"]?.trim() || "";
const GSC_VERIFICATION = import.meta.env["VITE_GSC_VERIFICATION"]?.trim() || "";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-ivory px-4 py-24">
      <div className="max-w-md text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
          Error 404
        </p>
        <h1 className="mt-3 font-display text-5xl font-semibold text-forest">Page not found</h1>
        <p className="mt-3 text-base text-muted-foreground">
          This page has moved or is unavailable. View our services, clinic hours, or book an
          appointment below.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
          >
            Go to Home
          </Link>
          <Link
            to="/booking"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-forest/25 bg-white px-6 text-sm font-semibold text-forest transition-colors hover:bg-cream"
          >
            Book OPD Appointment
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-ivory px-4 py-24">
      <div className="max-w-md text-center">
        <h1 className="font-display text-3xl font-semibold text-forest">This page did not load</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          An unexpected error occurred. Try reloading the page or returning home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-forest/20 bg-white px-5 text-sm font-semibold text-forest transition-colors hover:bg-cream"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  loader: () => ({ origin: getRequestOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    const ogImage = resolveAbsoluteUrl(origin, OG_IMAGE_PATH);

    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
        { name: "theme-color", content: "#FAF8F1" },
        { title: "Sanidhya Naturopathy Center | Jankipuram, Lucknow" },
        {
          name: "description",
          content:
            "Sanidhya Naturopathy Center in Sector I, Jankipuram, Lucknow. Natural wellness consultations with Dr. Kamal Kishore, hydrotherapy, mud therapy, steam bath, acupressure, Sujok, yoga, and Reiki.",
        },
        ...(GSC_VERIFICATION
          ? [{ name: "google-site-verification", content: GSC_VERIFICATION }]
          : []),
        { property: "og:site_name", content: "Sanidhya Naturopathy Center" },
        { property: "og:title", content: "Sanidhya Naturopathy Center | Jankipuram, Lucknow" },
        {
          property: "og:description",
          content:
            "Natural wellness consultations with Dr. Kamal Kishore in Sector I, Jankipuram, Lucknow. View clinic hours, therapies, and OPD token booking.",
        },
        { property: "og:type", content: "website" },
        { property: "og:locale", content: "en_IN" },
        { property: "og:locale:alternate", content: "hi_IN" },
        { property: "og:image", content: ogImage },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: "Sanidhya Naturopathy Center | Jankipuram, Lucknow" },
        {
          name: "twitter:description",
          content:
            "Natural wellness consultations with Dr. Kamal Kishore in Sector I, Jankipuram, Lucknow.",
        },
        { name: "twitter:image", content: ogImage },
      ],
      links: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        { rel: "stylesheet", href: appCss },
        { rel: "icon", href: "/favicon.ico", sizes: "48x48 32x32 16x16" },
        { rel: "icon", href: "/favicon-48x48.png", type: "image/png", sizes: "48x48" },
        { rel: "icon", href: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
        { rel: "icon", href: "/favicon-192x192.png", type: "image/png", sizes: "192x192" },
        { rel: "shortcut icon", href: "/favicon.ico" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
        { rel: "manifest", href: "/site.webmanifest" },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(buildClinicSchema(origin)),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(buildWebSiteSchema(origin)),
        },
        ...(GA_MEASUREMENT_ID
          ? [
              {
                src: `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`,
                async: true,
              },
              {
                children: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(GA_MEASUREMENT_ID)});`,
              },
            ]
          : []),
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <HeadContent />
        <link rel="preload" as="style" href={GOOGLE_FONTS_HREF} />
        <script
          dangerouslySetInnerHTML={{
            __html: `var l=document.createElement('link');l.rel='stylesheet';l.href=${JSON.stringify(GOOGLE_FONTS_HREF)};document.head.appendChild(l);`,
          }}
        />
        <noscript>
          <link rel="stylesheet" href={GOOGLE_FONTS_HREF} />
        </noscript>
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function TopProgressBar() {
  const isNavigating = useRouterState({
    select: (s) => s.status === "pending",
  });

  if (!isNavigating) return null;

  return (
    <div
      role="progressbar"
      aria-label="Loading page"
      className="fixed left-0 top-0 z-[9999] h-0.5 w-full overflow-hidden bg-forest/15 pointer-events-none"
    >
      <div className="h-full w-full bg-forest animate-pulse" />
    </div>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [mountModal, setMountModal] = useState(false);

  // Lazy-mount quick-callback modal & track call/WhatsApp/directions conversions
  useEffect(() => {
    const onOpen = () => setMountModal(true);
    const onDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      const loc = window.location.pathname || "/";
      if (href.startsWith("tel:")) {
        trackPhoneClick(loc);
      } else if (href.includes("wa.me/") || href.includes("api.whatsapp.com")) {
        trackWhatsAppClick(loc);
      } else if (href.includes("google.com/maps")) {
        trackDirectionsClick(loc);
      }
    };
    window.addEventListener(OPEN_BOOKING_EVENT, onOpen);
    document.addEventListener("click", onDocumentClick, { capture: true });
    return () => {
      window.removeEventListener(OPEN_BOOKING_EVENT, onOpen);
      document.removeEventListener("click", onDocumentClick, { capture: true });
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <ScrollProgressBar />
        <TopProgressBar />
        <div className="flex min-h-screen flex-col bg-ivory font-sans text-charcoal antialiased selection:bg-sage-soft selection:text-forest pb-[calc(env(safe-area-inset-bottom,0px)+4.5rem)] sm:pb-0">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-forest focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ivory focus:shadow-md"
          >
            Skip to main content
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            <PageTransition routeKey={pathname}>
              <Outlet />
            </PageTransition>
          </main>
          <Footer />
          {mountModal && (
            <Suspense fallback={null}>
              <LeadCapturePopup />
            </Suspense>
          )}
          <FloatingContactButtons />
        </div>
      </LanguageProvider>
    </QueryClientProvider>
  );
}
