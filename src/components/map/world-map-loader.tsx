"use client";

import dynamic from "next/dynamic";

import type { Organization } from "@/types";

/** Leaflet touches `window`, so the map is loaded client-side only. */
const WorldMap = dynamic(() => import("@/components/map/world-map"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full w-full place-items-center bg-muted text-sm text-muted-foreground">
      Loading map…
    </div>
  ),
});

export function WorldMapLoader({
  organizations,
  className,
}: {
  organizations: Organization[];
  className?: string;
}) {
  return <WorldMap organizations={organizations} className={className} />;
}
