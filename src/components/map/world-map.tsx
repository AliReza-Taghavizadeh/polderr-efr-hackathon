"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import type { Organization } from "@/types";
import { issueAreaBySlug } from "@/lib/config/ecosystem";

const WIDTH = 960;
const HEIGHT = 520;

const toneColor: Record<string, string> = {
  orange: "#f8c954",
  amber: "#f8c954",
  green: "#1d7151",
  lime: "#3fa34d",
  blue: "#2f9be0",
};

const landShapes = [
  "M116 162c34-45 91-65 151-47 42 13 69 47 62 86-8 47-51 73-94 98-41 24-84 44-121 21-44-27-34-111 2-158Z",
  "M430 115c49-27 122-26 171 7 44 29 47 87 17 126-32 43-99 55-151 35-64-25-93-135-37-168Z",
  "M594 274c45-38 109-28 143 21 43 62 7 154-62 169-54 12-92-28-111-79-17-47-9-78 30-111Z",
  "M227 333c41-15 88 1 111 40 24 39 8 86-27 109-45 29-109 7-130-41-19-43 4-92 46-108Z",
  "M739 146c42-16 89-3 112 34 26 43 7 101-38 123-51 25-107-3-121-56-12-45 6-85 47-101Z",
  "M764 376c34-9 75 5 91 37 16 31 1 66-30 78-39 16-86-9-94-48-6-31 5-58 33-67Z",
];

type Hovered = { name: string; x: number; y: number } | null;

function project(longitude: number, latitude: number): [number, number] {
  const x = ((longitude + 180) / 360) * WIDTH;
  const lat = Math.max(-84, Math.min(84, latitude));
  const latRad = (lat * Math.PI) / 180;
  const mercator = Math.log(Math.tan(Math.PI / 4 + latRad / 2));
  const y = HEIGHT / 2 - (WIDTH * mercator) / (2 * Math.PI);
  return [x, Math.max(24, Math.min(HEIGHT - 24, y))];
}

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
    <div className={`relative overflow-hidden bg-[hsl(47_95%_96%)] ${className ?? ""}`}>
      <svg
        role="img"
        aria-label="Map of GROOOT organizations"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="mapWater" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#f8c954" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#1d7151" stopOpacity="0.18" />
          </linearGradient>
          <filter id="markerShadow" x="-40%" y="-40%" width="180%" height="180%">
            <feDropShadow dx="0" dy="4" stdDeviation="4" floodOpacity="0.22" />
          </filter>
        </defs>

        <rect width={WIDTH} height={HEIGHT} fill="url(#mapWater)" />
        <path
          d="M-30 380C98 302 146 452 278 360s208-92 316-16 218 44 396-54"
          fill="none"
          stroke="#1d7151"
          strokeLinecap="round"
          strokeOpacity="0.12"
          strokeWidth="18"
        />
        <path
          d="M40 92 222 58M330 434 472 398M690 98 904 62M76 252 210 228M704 304 888 276"
          fill="none"
          stroke="#1d7151"
          strokeOpacity="0.18"
          strokeWidth="1.4"
        />

        {landShapes.map((shape) => (
          <path
            key={shape}
            d={shape}
            fill="#d8e7d0"
            stroke="#ffffff"
            strokeOpacity="0.9"
            strokeWidth="1.5"
          />
        ))}

        {organizations.map((org) => {
          const [x, y] = project(org.longitude, org.latitude);
          const tone = issueAreaBySlug.get(org.issueAreas[0])?.tone ?? "green";
          const fill = toneColor[tone];

          return (
            <g
              key={org.id}
              className="cursor-pointer outline-none"
              filter="url(#markerShadow)"
              tabIndex={0}
              transform={`translate(${x} ${y})`}
              onMouseEnter={(e) =>
                setHovered({ name: org.name, x: e.clientX, y: e.clientY })
              }
              onMouseLeave={() => setHovered(null)}
              onFocus={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setHovered({
                  name: org.name,
                  x: rect.left + rect.width / 2,
                  y: rect.top,
                });
              }}
              onBlur={() => setHovered(null)}
              onClick={() => router.push(`/organizations/${org.slug}`)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  router.push(`/organizations/${org.slug}`);
                }
              }}
            >
              <circle r="13" fill={fill} opacity="0.18" />
              <circle r="7" fill={fill} stroke="#fff" strokeWidth="2.5" />
            </g>
          );
        })}
      </svg>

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
