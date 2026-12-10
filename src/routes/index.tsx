import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { DoctorSpotlight } from "@/components/site/DoctorSpotlight";
import { Services } from "@/components/site/Services";
import { ClinicalCases } from "@/components/site/ClinicalCases";
import { Approach } from "@/components/site/Approach";
import { Reviews } from "@/components/site/Reviews";
import { Booking } from "@/components/site/Booking";
import { LocationHours } from "@/components/site/LocationHours";
import { FAQ } from "@/components/site/FAQ";
import { buildBreadcrumbSchema, buildPageMeta, getRequestOrigin } from "@/lib/seo";

const HOMEPAGE_TITLE = "Naturopathy Centre in Jankipuram, Lucknow | Sanidhya Naturopathy Center";

const HOMEPAGE_DESCRIPTION =
  "Sanidhya Naturopathy Center in Sector I, Jankipuram, Lucknow. Consult Dr. Kamal Kishore (₹600 OPD) for hydrotherapy, mud therapy, steam bath, acupressure, Sujok, yoga, and Usui Reiki courses. Open Mon–Sat 10 AM–9:30 PM, Sun 10 AM–2 PM. Call +91 94150 26684.";

export const Route = createFileRoute("/")({
  loader: () => ({ origin: getRequestOrigin() }),
  component: Index,
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    return buildPageMeta({
      origin,
      pathname: "/",
      title: HOMEPAGE_TITLE,
      description: HOMEPAGE_DESCRIPTION,
      keywords:
        "Naturopathy centre in Jankipuram Lucknow, Naturopathy clinic Lucknow, Dr Kamal naturopath Lucknow, Hydrotherapy Lucknow, Mud therapy Jankipuram, Acupressure Lucknow, Sujok Lucknow, Yoga classes Jankipuram, Reiki course Lucknow",
      schemas: [buildBreadcrumbSchema(origin, [{ name: "Home", path: "/" }])],
    });
  },
});

function Index() {
  return (
    <>
      <Hero />
      <About />
      <DoctorSpotlight />
      <Services />
      <ClinicalCases compact />
      <Reviews />
      <Approach />
      <Booking />
      <LocationHours />
      <FAQ />
    </>
  );
}
