import { Hero } from "@/components/sections/hero";
import { Stats } from "@/components/sections/stats";
import { DonorWall } from "@/components/sections/donor-wall";
import { AcademiaNetwork } from "@/components/sections/academia-network";
import { HowItWorks } from "@/components/sections/how-it-works";
import { MapPreview } from "@/components/sections/map-preview";
import { FeaturedOrgs } from "@/components/sections/featured-orgs";
import { CtaBand } from "@/components/sections/cta-band";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <DonorWall />
      <AcademiaNetwork />
      <HowItWorks />
      <MapPreview />
      <FeaturedOrgs />
      <CtaBand />
    </>
  );
}
