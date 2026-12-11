import { createFileRoute } from "@tanstack/react-router";
import { getOriginFromRequest, resolveAbsoluteUrl } from "@/lib/seo";

const SITEMAP_ROUTES: Array<{ path: string; changefreq: string; priority: string }> = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/services", changefreq: "weekly", priority: "0.9" },
  { path: "/doctor", changefreq: "monthly", priority: "0.9" },
  { path: "/booking", changefreq: "weekly", priority: "0.9" },
  { path: "/treatments/spine-back-pain", changefreq: "monthly", priority: "0.9" },
  { path: "/treatments/gut-metabolic-care", changefreq: "monthly", priority: "0.9" },
  { path: "/treatments/yoga-reiki-lucknow", changefreq: "monthly", priority: "0.9" },
  { path: "/treatments/hydrotherapy-mud-therapy", changefreq: "monthly", priority: "0.9" },
  { path: "/treatments/acupressure-sujok-lucknow", changefreq: "monthly", priority: "0.9" },
  { path: "/lucknow", changefreq: "monthly", priority: "0.8" },
  { path: "/results", changefreq: "monthly", priority: "0.8" },
  { path: "/about", changefreq: "monthly", priority: "0.8" },
  { path: "/contact", changefreq: "monthly", priority: "0.8" },
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = getOriginFromRequest(request);
        const lastmod = new Date().toISOString().slice(0, 10);
        const urls = SITEMAP_ROUTES.map(
          (entry) => `  <url>
    <loc>${resolveAbsoluteUrl(origin, entry.path)}</loc>
    <lastmod>${lastmod}</lastmod>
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
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
