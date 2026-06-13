import type { Metadata } from "next";

import { getApprovedOrganizations } from "@/lib/data/organizations";
import { WorldMapLoader } from "@/components/map/world-map-loader";

export const metadata: Metadata = {
  title: "Global map",
  description:
    "Explore organizations and projects across the ecosystem on an interactive world map.",
};

export const dynamic = "force-static";
export const revalidate = 3600;

export default async function MapPage() {
  const orgs = await getApprovedOrganizations();

  return (
    <div className="container py-10">
      <header className="max-w-2xl">
        <h1 className="font-display text-4xl font-extrabold tracking-tight">
          Global map
        </h1>
        <p className="mt-3 text-muted-foreground">
          Every organization, one map. Country, region, and issue-area filtering
          arrive in the next phase.
        </p>
      </header>

      <div className="mt-8 h-[70vh] overflow-hidden rounded-3xl border border-border shadow-lg">
        <WorldMapLoader organizations={orgs} className="h-full w-full" />
      </div>
    </div>
  );
}
