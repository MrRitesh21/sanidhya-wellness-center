import { createFileRoute } from "@tanstack/react-router";
import { getOriginFromRequest, resolveAbsoluteUrl } from "@/lib/seo";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const SITEMAP_ROUTES: Array<{
  path: string;
  lastmod: string;
  changefreq: string;
  priority: string;
}> = [
  { path: "/", lastmod: "2026-12-15", changefreq: "weekly", priority: "1.0" },
  {
    path: "/treatments/naturopathy",
    lastmod: "2026-12-15",
    changefreq: "monthly",
    priority: "0.95",
  },
  { path: "/services", lastmod: "2026-12-15", changefreq: "weekly", priority: "0.9" },
  { path: "/doctor", lastmod: "2026-12-15", changefreq: "monthly", priority: "0.9" },
  { path: "/booking", lastmod: "2026-12-15", changefreq: "weekly", priority: "0.9" },
  { path: "/consultation-fees", lastmod: "2026-12-15", changefreq: "monthly", priority: "0.9" },
  {
    path: "/treatments/spine-back-pain",
    lastmod: "2026-12-15",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    path: "/treatments/gut-metabolic-care",
    lastmod: "2026-12-15",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    path: "/treatments/yoga-reiki-lucknow",
    lastmod: "2026-12-16",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    path: "/treatments/reiki-healing-lucknow",
    lastmod: "2026-12-16",
    changefreq: "weekly",
    priority: "0.95",
  },
  {
    path: "/treatments/hydrotherapy-mud-therapy",
    lastmod: "2026-12-15",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    path: "/treatments/acupressure-sujok-lucknow",
    lastmod: "2026-12-15",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    path: "/treatments/diet-nutrition",
    lastmod: "2026-12-15",
    changefreq: "monthly",
    priority: "0.85",
  },
  { path: "/facilities", lastmod: "2026-12-15", changefreq: "monthly", priority: "0.85" },
  { path: "/lucknow", lastmod: "2026-12-15", changefreq: "monthly", priority: "0.85" },
  { path: "/faq", lastmod: "2026-12-15", changefreq: "monthly", priority: "0.85" },
  { path: "/results", lastmod: "2026-12-15", changefreq: "monthly", priority: "0.8" },
  { path: "/about", lastmod: "2026-12-15", changefreq: "monthly", priority: "0.8" },
  { path: "/contact", lastmod: "2026-12-15", changefreq: "monthly", priority: "0.8" },
  { path: "/health-guides", lastmod: "2026-12-15", changefreq: "weekly", priority: "0.85" },
  {
    path: "/health-guides/complete-guide-to-naturopathy-in-lucknow",
    lastmod: "2026-12-15",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/health-guides/what-to-expect-naturopathy-consultation",
    lastmod: "2026-12-15",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/health-guides/naturopathy-vs-ayurveda",
    lastmod: "2026-12-15",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/health-guides/acupressure-benefits-limitations-precautions",
    lastmod: "2026-12-15",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/health-guides/visiting-sanidhya-jankipuram-guide",
    lastmod: "2026-12-15",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/health-guides/usui-reiki-healing-guide-lucknow",
    lastmod: "2026-12-16",
    changefreq: "monthly",
    priority: "0.8",
  },
  { path: "/privacy-policy", lastmod: "2026-12-15", changefreq: "yearly", priority: "0.5" },
  { path: "/medical-disclaimer", lastmod: "2026-12-15", changefreq: "yearly", priority: "0.5" },
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = getOriginFromRequest(request);
        const urls = SITEMAP_ROUTES.map(
          (entry) => `  <url>
    <loc>${escapeXml(resolveAbsoluteUrl(origin, entry.path))}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`,
        ).join("\n");

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
        return new Response(xml, {
          status: 200,
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
          },
        });
      },
    },
  },
});
