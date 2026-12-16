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

const HOMEPAGE_TITLE = "Sanidhya Naturopathy Center | Naturopathy Centre in Lucknow";

const HOMEPAGE_DESCRIPTION =
  "4.7★ (48 Google Reviews) · Sanidhya Naturopathy Center in Jankipuram, Lucknow. ₹600 OPD with Dr. Kamal Kishore: hydrotherapy, mud therapy, acupressure, yoga & Usui Reiki classes. Open Mon–Sat till 9:30 PM.";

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
