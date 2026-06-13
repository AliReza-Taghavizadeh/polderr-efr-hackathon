import Link from "next/link";

import { Button } from "@/components/ui/button";

/** Lightweight stub for surfaces whose full feature lands in a later phase. */
export function PagePlaceholder({
  eyebrow,
  title,
  description,
  phase,
}: {
  eyebrow: string;
  title: string;
  description: string;
  phase: string;
}) {
  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="rounded-full border border-border bg-muted px-4 py-1.5 text-xs font-medium text-muted-foreground">
        {eyebrow}
      </span>
      <h1 className="mt-6 max-w-2xl font-display text-4xl font-extrabold tracking-tight">
        {title}
      </h1>
      <p className="mt-4 max-w-lg text-muted-foreground">{description}</p>
      <p className="mt-3 text-sm text-muted-foreground">Planned in {phase}.</p>
      <div className="mt-8 flex gap-3">
        <Button asChild variant="sunrise">
          <Link href="/organizations">Explore organizations</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/">Back home</Link>
        </Button>
      </div>
    </div>
  );
}
