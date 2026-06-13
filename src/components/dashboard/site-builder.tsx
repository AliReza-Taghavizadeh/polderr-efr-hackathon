"use client";

import Link from "next/link";
import { useState } from "react";
import { ExternalLink, Globe2 } from "lucide-react";

import type { Organization } from "@/types";
import { ecosystem } from "@/lib/config/ecosystem";
import { templates } from "@/lib/data/templates";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const colorChoices = [
  { label: "Orange", value: "24 94% 53%" },
  { label: "Green", value: "152 55% 36%" },
  { label: "Blue", value: "205 82% 52%" },
  { label: "Amber", value: "36 95% 55%" },
];

export function SiteBuilder({ org }: { org: Organization }) {
  const [templateId, setTemplateId] = useState(templates[0].id);
  const [color, setColor] = useState(colorChoices[0].value);

  const template = templates.find((t) => t.id === templateId)!;
  const subdomain = `${org.slug}.${ecosystem.rootDomain}`;
  const previewHref = `/sites/${org.slug}?template=${templateId}&color=${encodeURIComponent(color)}`;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <div className="space-y-8">
        <section>
          <h2 className="font-display text-lg font-semibold">1 · Template</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {templates.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTemplateId(t.id)}
                aria-pressed={templateId === t.id}
                className={cn(
                  "overflow-hidden rounded-2xl border-2 text-left transition-all",
                  templateId === t.id
                    ? "border-primary shadow-md"
                    : "border-border hover:border-muted-foreground/40",
                )}
              >
                <div className={cn("h-20", t.heroClass)} />
                <div className="p-3">
                  <div className="font-display text-sm font-semibold">
                    {t.name}
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {t.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold">2 · Accent color</h2>
          <div className="mt-4 flex gap-3">
            {colorChoices.map((c) => (
              <button
                key={c.value}
                type="button"
                onClick={() => setColor(c.value)}
                aria-label={c.label}
                aria-pressed={color === c.value}
                className={cn(
                  "size-10 rounded-full border-2 transition-transform",
                  color === c.value
                    ? "scale-110 border-foreground"
                    : "border-transparent",
                )}
                style={{ background: `hsl(${c.value})` }}
              />
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold">3 · Domain</h2>
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-border bg-muted/40 p-3 text-sm">
            <Globe2 className="size-4 text-muted-foreground" />
            <code className="font-medium">{subdomain}</code>
            <span className="ml-auto text-xs text-muted-foreground">
              Custom domains supported after publishing
            </span>
          </div>
        </section>
      </div>

      {/* Live preview panel */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
          <div className="flex items-center gap-1.5 border-b border-border bg-muted/50 px-3 py-2">
            <span className="size-2.5 rounded-full bg-destructive/60" />
            <span className="size-2.5 rounded-full bg-brand-amber" />
            <span className="size-2.5 rounded-full bg-brand-green" />
            <span className="ml-2 truncate text-xs text-muted-foreground">
              {subdomain}
            </span>
          </div>
          <div
            className={cn("flex h-32 flex-col justify-end p-4 text-white", template.heroClass)}
          >
            <span className="text-2xl">{org.logoEmoji}</span>
            <span className="font-display text-lg font-bold drop-shadow">
              {org.name}
            </span>
          </div>
          <div className="space-y-2 p-4">
            <p className="text-xs text-muted-foreground">{org.mission}</p>
            <div
              className="h-2 w-2/3 rounded-full"
              style={{ background: `hsl(${color})` }}
            />
            <div className="h-2 w-1/2 rounded-full bg-muted" />
          </div>
        </div>

        <Button asChild variant="sunrise" className="mt-4 w-full">
          <Link href={previewHref} target="_blank">
            Open live preview <ExternalLink className="size-4" />
          </Link>
        </Button>
        <p className="mt-2 text-center text-xs text-muted-foreground">
          Generated automatically from your profile data.
        </p>
      </aside>
    </div>
  );
}
