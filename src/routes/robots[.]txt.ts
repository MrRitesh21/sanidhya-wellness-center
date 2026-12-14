import { createFileRoute } from "@tanstack/react-router";
import { getOriginFromRequest, resolveAbsoluteUrl } from "@/lib/seo";

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = getOriginFromRequest(request);
        const sitemapUrl = resolveAbsoluteUrl(origin, "/sitemap.xml");

        const body = [
          "# Sanidhya Naturopathy Center — Crawler Policy",
          "# Search & AI Retrieval Crawlers (allowed for organic search and AI citations)",
          "User-agent: Googlebot",
          "Allow: /",
          "Disallow: /_serverFn/",
          "Disallow: /seo-monitor",
          "",
          "User-agent: Bingbot",
          "Allow: /",
          "Disallow: /_serverFn/",
          "Disallow: /seo-monitor",
          "",
          "User-agent: OAI-SearchBot",
          "Allow: /",
          "Disallow: /_serverFn/",
          "Disallow: /seo-monitor",
          "",
          "User-agent: Claude-SearchBot",
          "Allow: /",
          "Disallow: /_serverFn/",
          "Disallow: /seo-monitor",
          "",
          "User-agent: PerplexityBot",
          "Allow: /",
          "Disallow: /_serverFn/",
          "Disallow: /seo-monitor",
          "",
          "User-agent: Applebot",
          "Allow: /",
          "Disallow: /_serverFn/",
          "Disallow: /seo-monitor",
          "",
          "User-agent: Twitterbot",
          "Allow: /",
          "",
          "User-agent: facebookexternalhit",
          "Allow: /",
          "",
          "# AI Foundation-Model Training Crawlers (separated from search visibility)",
          "User-agent: GPTBot",
          "Disallow: /",
          "",
          "User-agent: ClaudeBot",
          "Disallow: /",
          "",
          "User-agent: Google-Extended",
          "Disallow: /",
          "",
          "User-agent: Applebot-Extended",
          "Disallow: /",
          "",
          "User-agent: CCBot",
          "Disallow: /",
          "",
          "User-agent: Bytespider",
          "Disallow: /",
          "",
          "User-agent: *",
          "Allow: /",
          "Disallow: /_serverFn/",
          "Disallow: /seo-monitor",
          "",
          `Sitemap: ${sitemapUrl}`,
          "",
        ].join("\n");

        return new Response(body, {
          status: 200,
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
          },
        });
      },
    },
  },
});
