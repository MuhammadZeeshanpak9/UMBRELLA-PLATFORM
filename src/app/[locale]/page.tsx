import type { Metadata } from "next";
import { Suspense } from "react";
import Loader from "@/components/layout/Loader";
import Hero from "@/components/sections/Hero";
import UniverseEcosystem from "@/components/sections/UniverseEcosystem";
import Vision from "@/components/sections/Vision";
import Contact from "@/components/sections/Contact";


export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "en") return {};

  return {
    title: { absolute: "ELEV8 INCORPORATION | Explore the 21 Creations" },
    description:
      "Explore the 21 MentalPhysical Mind Creations in the ELEV8 INCORPORATION ecosystem, organized around Soul, Mind, and Body.",
  };
}

export default function Home() {
  return (
    <>
      <Loader />
      <Hero />
      <Suspense fallback={<div className="py-32 text-center text-gray-500 tracking-widest uppercase text-xs">Loading Creations...</div>}>
        <UniverseEcosystem />
      </Suspense>
      <Vision />
      <Contact />
    </>
  );
}
