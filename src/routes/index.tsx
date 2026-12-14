import { lazy, Suspense } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Hero, HERO_PRIMARY_IMAGE, HERO_PRIMARY_MOBILE_IMAGE } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { DoctorSpotlight } from "@/components/site/DoctorSpotlight";
import { Services } from "@/components/site/Services";
import { Approach } from "@/components/site/Approach";
import { Reviews } from "@/components/site/Reviews";
import { FAQ, HOMEPAGE_FAQ_SCHEMA_ITEMS } from "@/components/site/FAQ";
import { buildFaqSchema, buildPageMeta, buildWebPageSchema, getRequestOrigin } from "@/lib/seo";

const ClinicalCases = lazy(() =>
  import("@/components/site/ClinicalCases").then((m) => ({ default: m.ClinicalCases })),
);
const Booking = lazy(() =>
  import("@/components/site/Booking").then((m) => ({ default: m.Booking })),
);
const LocationHours = lazy(() =>
  import("@/components/site/LocationHours").then((m) => ({ default: m.LocationHours })),
);

const HOMEPAGE_TITLE = "Naturopathy Centre in Lucknow | Sanidhya Jankipuram";

const HOMEPAGE_DESCRIPTION =
  "Explore naturopathy and wellness services at Sanidhya Naturopathy Center in Jankipuram, Lucknow. ₹600 OPD consultations with Dr. Kamal Kishore, hydrotherapy, mud therapy, acupressure, yoga & Reiki.";

export const Route = createFileRoute("/")({
  loader: () => ({ origin: getRequestOrigin() }),
  component: Index,
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    const pageMeta = buildPageMeta({
      origin,
      pathname: "/",
      title: HOMEPAGE_TITLE,
      description: HOMEPAGE_DESCRIPTION,
      keywords:
        "Naturopathy centre in Jankipuram Lucknow, Naturopathy clinic Lucknow, Dr Kamal naturopath Lucknow, Hydrotherapy Lucknow, Mud therapy Jankipuram, Acupressure Lucknow, Sujok Lucknow, Yoga classes Jankipuram, Reiki course Lucknow",
      schemas: [
        buildWebPageSchema({
          origin,
          pathname: "/",
          name: HOMEPAGE_TITLE,
          description: HOMEPAGE_DESCRIPTION,
        }),
        buildFaqSchema(HOMEPAGE_FAQ_SCHEMA_ITEMS),
      ],
    });

    return {
      ...pageMeta,
      links: [
        ...pageMeta.links,
        {
          rel: "preload",
          as: "image",
          href: HERO_PRIMARY_IMAGE,
          imageSrcSet: `${HERO_PRIMARY_MOBILE_IMAGE} 760w, ${HERO_PRIMARY_IMAGE} 1280w`,
          imageSizes: "100vw",
          fetchPriority: "high",
        },
      ],
    };
  },
});

function Index() {
  return (
    <>
      <Hero />
      <About />
      <DoctorSpotlight />
      <Services />
      <Suspense
        fallback={
          <div className="min-h-[520px] border-t border-beige bg-ivory" aria-hidden="true" />
        }
      >
        <ClinicalCases compact />
      </Suspense>
      <Reviews />
      <Approach />
      <Suspense
        fallback={
          <div className="min-h-[520px] border-t border-beige bg-cream" aria-hidden="true" />
        }
      >
        <Booking />
      </Suspense>
      <Suspense
        fallback={
          <div className="min-h-[520px] border-t border-beige bg-ivory" aria-hidden="true" />
        }
      >
        <LocationHours />
      </Suspense>
      <FAQ />
    </>
  );
}
