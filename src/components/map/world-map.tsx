"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  ZoomableGroup,
} from "react-simple-maps";

import type { Organization } from "@/types";
import { issueAreaBySlug } from "@/lib/config/ecosystem";

const GEO_URL = "/world-110m.json";

const toneColor: Record<string, string> = {
  orange: "#f97316",
  amber: "#f59e0b",
  green: "#1f9d63",
  lime: "#3fa34d",
  blue: "#2f9be0",
};

type Hovered = { name: string; x: number; y: number } | null;

export default function WorldMap({
  organizations,
  className,
}: {
  organizations: Organization[];
  className?: string;
}) {
  const router = useRouter();
  const [hovered, setHovered] = useState<Hovered>(null);

  return (
    <div className={`relative ${className ?? ""}`}>
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{ scale: 130, center: [10, 30] }}
        style={{ width: "100%", height: "100%" }}
      >
        <ZoomableGroup minZoom={1} maxZoom={6}>
          <Geographies geography={GEO_URL}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="hsl(150 18% 90%)"
                  stroke="hsl(0 0% 100%)"
                  strokeWidth={0.5}
                  style={{
                    default: { outline: "none" },
                    hover: { fill: "hsl(150 22% 84%)", outline: "none" },
                    pressed: { outline: "none" },
                  }}
                />
              ))
            }
          </Geographies>

          {organizations.map((org) => {
            const tone =
              issueAreaBySlug.get(org.issueAreas[0])?.tone ?? "orange";
            return (
              <Marker
                key={org.id}
                coordinates={[org.longitude, org.latitude]}
                onMouseEnter={(e) =>
                  setHovered({ name: org.name, x: e.clientX, y: e.clientY })
                }
                onMouseLeave={() => setHovered(null)}
                onClick={() => router.push(`/organizations/${org.slug}`)}
                style={{ default: { cursor: "pointer" } }}
              >
                <circle
                  r={5}
                  fill={toneColor[tone]}
                  stroke="#fff"
                  strokeWidth={2}
                  className="drop-shadow"
                />
                <circle r={5} fill={toneColor[tone]} opacity={0.35}>
                  <animate
                    attributeName="r"
                    from="5"
                    to="13"
                    dur="1.8s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    from="0.35"
                    to="0"
                    dur="1.8s"
                    repeatCount="indefinite"
                  />
                </circle>
              </Marker>
            );
          })}
        </ZoomableGroup>
      </ComposableMap>

      {hovered && (
        <div
          className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-full rounded-lg bg-foreground px-2.5 py-1 text-xs font-medium text-background shadow-lg"
          style={{ left: hovered.x, top: hovered.y - 8 }}
        >
          {hovered.name}
        </div>
      )}
    </div>
  );
}
