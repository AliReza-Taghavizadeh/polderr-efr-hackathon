import Image from "next/image";
import Link from "next/link";
import { MapPin, Sparkles } from "lucide-react";

import type { Organization } from "@/types";
import { issueAreaBySlug } from "@/lib/config/ecosystem";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export function OrgCard({ org }: { org: Organization }) {
  return (
    <Card className="group relative flex h-full flex-col overflow-hidden p-0 hover:shadow-xl hover:shadow-primary/10">
      {/* Image background header with gradient scrim for legibility */}
      <div className="relative h-44 w-full overflow-hidden">
        <Image
          src={org.imageUrl}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 380px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
          <span
            aria-hidden
            className="grid size-11 place-items-center rounded-2xl bg-white/90 text-2xl shadow-md backdrop-blur"
          >
            {org.logoEmoji}
          </span>
          {org.refugeeLed && (
            <Badge tone="orange" className="bg-white/90 text-brand-orange backdrop-blur">
              <Sparkles className="size-3" /> Refugee-led
            </Badge>
          )}
        </div>

        <div className="absolute inset-x-0 bottom-0 p-4 text-white">
          <h3 className="font-display text-lg font-semibold leading-tight drop-shadow">
            <Link
              href={`/organizations/${org.slug}`}
              className="after:absolute after:inset-0"
            >
              {org.name}
            </Link>
          </h3>
          <p className="mt-1 flex items-center gap-1 text-sm text-white/90 drop-shadow">
            <MapPin className="size-3.5" />
            {org.city}, {org.country}
          </p>
        </div>
      </div>

      <CardContent className="flex flex-1 flex-col gap-4 p-5">
        <p className="text-sm text-muted-foreground">{org.mission}</p>
        <div className="mt-auto flex flex-wrap gap-1.5">
          {org.issueAreas.slice(0, 3).map((slug) => {
            const area = issueAreaBySlug.get(slug);
            if (!area) return null;
            return (
              <Badge key={slug} tone={area.tone}>
                {area.label}
              </Badge>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
