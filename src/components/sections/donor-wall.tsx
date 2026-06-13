import {
  Droplets,
  Globe,
  Leaf,
  Sparkles,
  Sun,
  Trees,
  Wind,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { partners, type Partner } from "@/lib/data/partners";

const icons: Record<Partner["icon"], LucideIcon> = {
  sun: Sun,
  leaf: Leaf,
  zap: Zap,
  globe: Globe,
  sparkles: Sparkles,
  trees: Trees,
  wind: Wind,
  droplets: Droplets,
};

export function DonorWall() {
  return (
    <section className="border-y border-border/60 bg-background py-16">
      <div className="container">
        <p className="text-center text-sm font-medium uppercase tracking-wider text-muted-foreground">
          Backed by partners & donor companies who believe in shared visibility
        </p>

        <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
          {partners.map((partner) => {
            const Icon = icons[partner.icon];
            return (
              <li
                key={partner.name}
                className="group flex flex-col items-center gap-2"
              >
                <div className="flex items-center gap-2 text-muted-foreground grayscale transition-all duration-300 group-hover:text-foreground group-hover:grayscale-0">
                  <span className="grid size-9 place-items-center rounded-xl bg-sunrise text-white shadow-sm transition-transform group-hover:scale-105">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-display text-lg font-bold tracking-tight">
                    {partner.name}
                  </span>
                </div>
                <span className="text-[11px] uppercase tracking-wide text-muted-foreground/70">
                  {partner.kind}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
