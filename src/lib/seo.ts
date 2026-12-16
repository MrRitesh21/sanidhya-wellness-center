import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";
import { clinic } from "@/lib/clinic";
import { DEFAULT_DOCTOR } from "@/lib/appointment";

export const SITE_NAME = clinic.name;
export const PRODUCTION_ORIGIN = "https://www.sanidhyanaturopathy.in";
export const OG_IMAGE_PATH = "/og-image.jpg";

function normalizeOrigin(raw?: string | null): string {
  if (!raw) return "";
  const trimmed = raw.trim().replace(/\/$/, "");
  if (!trimmed) return "";
  try {
    return new URL(trimmed).origin;
  } catch {
    return "";
  }
}

export const getRequestOrigin = createIsomorphicFn()
  .server(() => {
    const envOrigin = normalizeOrigin(
      process.env["VITE_SITE_URL"] || process.env["SITE_URL"] || "",
    );
    if (envOrigin) return envOrigin;
    if (process.env["NODE_ENV"] === "development") {
      try {
        return getRequestUrl({ xForwardedHost: true, xForwardedProto: true }).origin;
      } catch {
        return PRODUCTION_ORIGIN;
      }
    }
    return PRODUCTION_ORIGIN;
  })
  .client(() => {
    const envOrigin = normalizeOrigin(import.meta.env["VITE_SITE_URL"] || "");
    if (envOrigin) return envOrigin;
    if (import.meta.env.DEV && typeof window !== "undefined" && window.location?.origin) {
      return window.location.origin;
    }
    return PRODUCTION_ORIGIN;
  });

export function getOriginFromRequest(request: Request): string {
  const envOrigin = normalizeOrigin(
    (typeof process !== "undefined"
      ? process.env["VITE_SITE_URL"] || process.env["SITE_URL"]
      : "") || "",
  );
  if (envOrigin) return envOrigin;
  if (typeof process !== "undefined" && process.env["NODE_ENV"] === "development") {
    try {
      return new URL(request.url).origin;
    } catch {
      return PRODUCTION_ORIGIN;
    }
  }
  return PRODUCTION_ORIGIN;
}

export function resolveAbsoluteUrl(origin: string, path: string): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const effectiveOrigin = origin || PRODUCTION_ORIGIN;
  return `${effectiveOrigin.replace(/\/$/, "")}${cleanPath}`;
}

export function clinicRef(origin?: string): { "@id": string } {
  return { "@id": `${origin || PRODUCTION_ORIGIN}/#clinic` };
}

export function websiteRef(origin?: string): { "@id": string } {
  return { "@id": `${origin || PRODUCTION_ORIGIN}/#website` };
}

export function physicianRef(origin?: string): { "@id": string } {
  return { "@id": `${origin || PRODUCTION_ORIGIN}/doctor#physician` };
}

export function clinicAddressSchema(): Record<string, unknown> {
  return {
    "@type": "PostalAddress",
    streetAddress: `${clinic.address.line1}, ${clinic.address.line2}, ${clinic.address.area}`,
    addressLocality: clinic.address.city,
    addressRegion: clinic.address.state,
    postalCode: clinic.address.pin,
    addressCountry: "IN",
  };
}

export interface PageMetaOptions {
  origin?: string;
  pathname: string;
  title: string;
  description: string;
  keywords?: string;
  type?: "website" | "profile" | "article";
  imagePath?: string;
  imageAlt?: string;
  noindex?: boolean;
  datePublished?: string;
  dateModified?: string;
  schemas?: Record<string, unknown>[];
}

export function buildBreadcrumbSchema(
  origin: string,
  items: Array<{ name: string; path: string }>,
): Record<string, unknown> {
  const effectiveOrigin = origin || PRODUCTION_ORIGIN;
  const lastItem = items[items.length - 1];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    ...(lastItem
      ? { "@id": `${resolveAbsoluteUrl(effectiveOrigin, lastItem.path)}#breadcrumb` }
      : {}),
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: resolveAbsoluteUrl(effectiveOrigin, item.path),
    })),
  };
}

export function buildClinicSchema(origin: string): Record<string, unknown> {
  const effectiveOrigin = origin || PRODUCTION_ORIGIN;
  return {
    "@context": "https://schema.org",
    "@type": ["MedicalClinic", "LocalBusiness", "Organization"],
    "@id": `${effectiveOrigin}/#clinic`,
    url: `${effectiveOrigin}/`,
    name: clinic.name,
    alternateName: [
      "Sanidhya",
      "Sanidhya Naturopathy Centre",
      "Sanidhya Naturopathy Center Jankipuram",
      "Sanidhya Yog Naturopathy and Accupressure Centre",
      "सानिध्य नैचुरोपैथी सेंटर",
    ],
    description:
      "OPD day-care naturopathy clinic in Sector I, Jankipuram, Lucknow led by Dr. Kamal Kishore offering 45–60 minute constitutional consultations (₹600 OPD), hydrotherapy, mud therapy, herbal steam bath, acupressure, Sujok, therapeutic yoga, and Usui Reiki courses.",
    logo: {
      "@type": "ImageObject",
      url: resolveAbsoluteUrl(effectiveOrigin, "/favicon-512x512.png"),
      width: 512,
      height: 512,
    },
    image: resolveAbsoluteUrl(effectiveOrigin, OG_IMAGE_PATH),
    telephone: "+919415026684",
    priceRange: "₹600 OPD consultation",
    medicalSpecialty: ["Naturopathy", "TraditionalMedicine"],
    knowsAbout: [
      "Naturopathy",
      "Usui Reiki Healing",
      "Usui Reiki Level I & II Certificate Training",
      "Acupressure",
      "Sujok Therapy",
      "Hydrotherapy",
      "Mud Therapy",
      "Therapeutic Yoga",
      "Yoga Nidra",
      "Satvik Diet & Nutrition Guidance",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Sanidhya Naturopathy & Usui Reiki OPD Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Naturopathy OPD Consultation (45–60 min)",
            url: resolveAbsoluteUrl(effectiveOrigin, "/consultation-fees"),
          },
          price: "600",
          priceCurrency: "INR",
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Usui Reiki Healing & Level I–II Attunement Workshops",
            url: resolveAbsoluteUrl(effectiveOrigin, "/treatments/reiki-healing-lucknow"),
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Acupressure & Sujok Correspondence Therapy",
            url: resolveAbsoluteUrl(effectiveOrigin, "/treatments/acupressure-sujok-lucknow"),
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Hydrotherapy, Mud Therapy & Herbal Steam Bath",
            url: resolveAbsoluteUrl(effectiveOrigin, "/treatments/hydrotherapy-mud-therapy"),
          },
        },
      ],
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+919415026684",
      contactType: "appointments",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
    address: clinicAddressSchema(),
    ...(clinic.geo
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: clinic.geo.latitude,
            longitude: clinic.geo.longitude,
          },
        }
      : {}),
    areaServed: [
      { "@type": "City", name: "Lucknow" },
      { "@type": "Place", name: "Jankipuram, Lucknow" },
      { "@type": "Place", name: "Jankipuram Extension, Lucknow" },
      { "@type": "Place", name: "Aliganj, Lucknow" },
      { "@type": "Place", name: "Vikas Nagar, Lucknow" },
      { "@type": "Place", name: "Sitapur Road, Lucknow" },
      { "@type": "Place", name: "Kursi Road, Lucknow" },
      { "@type": "Place", name: "Tedhi Pulia, Lucknow" },
      { "@type": "Place", name: "Indira Nagar, Lucknow" },
      { "@type": "Place", name: "Gomti Nagar, Lucknow" },
    ],
    hasMap: clinic.mapsUrl,
    sameAs: [clinic.mapsUrl, clinic.reviewsUrl],
    amenityFeature: [
      {
        "@type": "LocationFeatureSpecification",
        name: "Wheelchair-accessible entrance and parking",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Ground-floor step-free therapy suites",
        value: true,
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(clinic.rating),
      reviewCount: String(clinic.reviewCount),
      bestRating: "5",
      worstRating: "1",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "21:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday"],
        opens: "10:00",
        closes: "14:00",
      },
    ],
    potentialAction: {
      "@type": "ReserveAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: resolveAbsoluteUrl(effectiveOrigin, "/booking"),
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
      result: {
        "@type": "Reservation",
        name: "Digital OPD Consultation Token",
      },
    },
  };
}

export function buildWebSiteSchema(origin: string): Record<string, unknown> {
  const effectiveOrigin = origin || PRODUCTION_ORIGIN;
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${effectiveOrigin}/#website`,
    url: `${effectiveOrigin}/`,
    name: clinic.name,
    alternateName: [
      "Sanidhya",
      "Sanidhya Naturopathy",
      "Sanidhya Naturopathy Centre",
      "सानिध्य नैचुरोपैथी सेंटर",
    ],
    inLanguage: ["en-IN", "hi-IN"],
    publisher: clinicRef(effectiveOrigin),
  };
}

export function buildPhysicianSchema(
  origin: string,
  options?: { includeContext?: boolean },
): Record<string, unknown> {
  const effectiveOrigin = origin || PRODUCTION_ORIGIN;
  const includeContext = options?.includeContext ?? true;
  return {
    ...(includeContext ? { "@context": "https://schema.org" } : {}),
    "@type": ["Physician", "Person"],
    "@id": `${effectiveOrigin}/doctor#physician`,
    url: `${effectiveOrigin}/doctor`,
    name: DEFAULT_DOCTOR.name,
    jobTitle: "Lead Practitioner — Naturopathy & Holistic Medicine",
    medicalSpecialty: "Naturopathy",
    description:
      "Lead practitioner at Sanidhya Naturopathy Center in Sector I, Jankipuram, Lucknow providing 45–60 minute constitutional OPD evaluations and non-surgical naturopathic guidance.",
    knowsAbout: [
      "Naturopathy",
      "Hydrotherapy",
      "Mud Therapy",
      "Acupressure",
      "Sujok Therapy",
      "Therapeutic Yoga",
      "Yoga Nidra",
      "Usui Reiki",
      "Satvik Nutrition Guidance",
    ],
    telephone: "+919415026684",
    worksFor: clinicRef(effectiveOrigin),
  };
}

export function buildWebPageSchema({
  origin,
  pathname,
  type = "WebPage",
  name,
  description,
  datePublished,
  lastReviewed,
  includeReviewer = false,
  extra = {},
}: {
  origin: string;
  pathname: string;
  type?: "WebPage" | "MedicalWebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "FAQPage";
  name: string;
  description: string;
  datePublished?: string;
  lastReviewed?: string;
  includeReviewer?: boolean;
  extra?: Record<string, unknown>;
}): Record<string, unknown> {
  const effectiveOrigin = origin || PRODUCTION_ORIGIN;
  const pageUrl = resolveAbsoluteUrl(effectiveOrigin, pathname);
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: websiteRef(effectiveOrigin),
    about: clinicRef(effectiveOrigin),
    ...(datePublished ? { datePublished } : {}),
    ...(lastReviewed ? { lastReviewed } : {}),
    ...(includeReviewer ? { reviewedBy: physicianRef(effectiveOrigin) } : {}),
    ...extra,
  };
}

export function buildFaqSchema(
  items: Array<{ question: string; answer: string }>,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildArticleSchema({
  origin,
  pathname,
  headline,
  description,
  datePublished,
  dateModified,
  lastReviewed,
  imagePath = OG_IMAGE_PATH,
  citations = [],
}: {
  origin: string;
  pathname: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
  lastReviewed: string;
  imagePath?: string;
  citations?: string[];
}): Record<string, unknown> {
  const effectiveOrigin = origin || PRODUCTION_ORIGIN;
  const pageUrl = resolveAbsoluteUrl(effectiveOrigin, pathname);
  return {
    "@context": "https://schema.org",
    "@type": ["MedicalWebPage", "Article"],
    "@id": `${pageUrl}#article`,
    mainEntityOfPage: pageUrl,
    headline,
    name: headline,
    description,
    image: resolveAbsoluteUrl(effectiveOrigin, imagePath),
    datePublished,
    dateModified,
    lastReviewed,
    inLanguage: "en-IN",
    author: physicianRef(effectiveOrigin),
    reviewedBy: physicianRef(effectiveOrigin),
    publisher: clinicRef(effectiveOrigin),
    isPartOf: websiteRef(effectiveOrigin),
    ...(citations.length > 0 ? { citation: citations } : {}),
  };
}

export function buildPageMeta({
  origin = "",
  pathname,
  title,
  description,
  keywords,
  type = "website",
  imagePath = OG_IMAGE_PATH,
  imageAlt = `${clinic.name} in Sector I, Jankipuram, Lucknow`,
  noindex = false,
  datePublished,
  dateModified,
  schemas = [],
}: PageMetaOptions) {
  const effectiveOrigin = origin || PRODUCTION_ORIGIN;
  const canonicalUrl = resolveAbsoluteUrl(effectiveOrigin, pathname);
  const imageUrl = resolveAbsoluteUrl(effectiveOrigin, imagePath);

  const meta: Array<Record<string, string>> = [
    { title },
    { name: "description", content: description },
    {
      name: "robots",
      content: noindex
        ? "noindex, nofollow"
        : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    ...(keywords ? [{ name: "keywords", content: keywords }] : []),
    ...(datePublished ? [{ property: "article:published_time", content: datePublished }] : []),
    ...(dateModified ? [{ property: "article:modified_time", content: dateModified }] : []),
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:locale", content: "en_IN" },
    { property: "og:locale:alternate", content: "hi_IN" },
    { property: "og:url", content: canonicalUrl },
    { property: "og:image", content: imageUrl },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: imageAlt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: imageUrl },
    { name: "twitter:image:alt", content: imageAlt },
  ];

  const links: Array<Record<string, string>> = noindex
    ? []
    : [{ rel: "canonical", href: canonicalUrl }];

  const scripts = schemas.map((schema) => ({
    type: "application/ld+json",
    children: JSON.stringify(schema),
  }));

  return { meta, links, ...(scripts.length > 0 ? { scripts } : {}) };
}
