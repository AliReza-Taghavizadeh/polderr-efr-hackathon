import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getApprovedOrganizations } from "@/lib/data/organizations";
import { Button } from "@/components/ui/button";
import { WorldMapLoader } from "@/components/map/world-map-loader";

export async function MapPreview() {
  const orgs = await getApprovedOrganizations();

  return (
    <section className="container py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-xl">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            One map, every organization
          </h2>
          <p className="mt-3 text-muted-foreground">
            Explore organizations and projects around the world. Filter by
            country, issue area, and needs.
          </p>
        </div>
        <Button asChild variant="outline">
          <Link href="/map">
            Open the full map <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>

      <div className="mt-10 h-[420px] overflow-hidden rounded-3xl border border-border shadow-lg">
        <WorldMapLoader organizations={orgs} className="h-full w-full" />
      </div>
    </section>
  );
}
