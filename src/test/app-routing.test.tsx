import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

const EXPECTED_ROUTES = [
  "/",
  "/about",
  "/doctor",
  "/services",
  "/facilities",
  "/consultation-fees",
  "/booking",
  "/contact",
  "/lucknow",
  "/results",
  "/faq",
  "/privacy-policy",
  "/medical-disclaimer",
  "/seo-monitor",
  "/treatments/naturopathy",
  "/treatments/diet-nutrition",
  "/treatments/spine-back-pain",
  "/treatments/gut-metabolic-care",
  "/treatments/yoga-reiki-lucknow",
  "/treatments/reiki-healing-lucknow",
  "/treatments/hydrotherapy-mud-therapy",
  "/treatments/acupressure-sujok-lucknow",
  "/health-guides",
  "/health-guides/complete-guide-to-naturopathy-in-lucknow",
  "/health-guides/what-to-expect-naturopathy-consultation",
  "/health-guides/naturopathy-vs-ayurveda",
  "/health-guides/acupressure-benefits-limitations-precautions",
  "/health-guides/visiting-sanidhya-jankipuram-guide",
  "/health-guides/usui-reiki-healing-guide-lucknow",
] as const;

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

  it.each(EXPECTED_ROUTES)(
    "matches a valid route for %s instead of falling back to not found",
    (path) => {
      const matches = router.matchRoutes(path);
      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    },
  );
});
