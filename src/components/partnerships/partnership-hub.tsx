"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CircleDollarSign, Handshake } from "lucide-react";

import type { PartnershipPost } from "@/lib/data/partnerships";
import { ecosystem } from "@/lib/config/ecosystem";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const interestTone: Record<PartnershipPost["interest"], "orange" | "green" | "blue" | "amber"> = {
  funding: "green",
  volunteers: "blue",
  technical: "orange",
  collaboration: "amber",
};

export function PartnershipHub({ posts }: { posts: PartnershipPost[] }) {
  const [filter, setFilter] = useState<string>("");

  const filtered = useMemo(
    () => (filter ? posts.filter((p) => p.interest === filter) : posts),
    [posts, filter],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilter("")}
          aria-pressed={filter === ""}
          className={cn(
            "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
            filter === ""
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border hover:bg-muted",
          )}
        >
          All
        </button>
        {ecosystem.partnershipInterests.map((i) => (
          <button
            key={i.slug}
            type="button"
            onClick={() => setFilter(i.slug)}
            aria-pressed={filter === i.slug}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
              filter === i.slug
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border hover:bg-muted",
            )}
          >
            {i.label.replace("Looking for ", "")}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {filtered.map((post) => (
          <Card key={post.id} className="flex flex-col">
            <CardHeader className="gap-3">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm font-medium">
                  <span aria-hidden className="text-xl">
                    {post.orgEmoji}
                  </span>
                  {post.orgName}
                </span>
                <Badge tone={interestTone[post.interest]}>
                  {ecosystem.partnershipInterests
                    .find((i) => i.slug === post.interest)
                    ?.label.replace("Looking for ", "")}
                </Badge>
              </div>
              <h3 className="font-display text-lg font-semibold leading-tight">
                {post.title}
              </h3>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col gap-4">
              <p className="text-sm text-muted-foreground">{post.description}</p>

              {post.interest === "funding" && (
                <div className="rounded-xl border border-green-200/60 bg-green-50/40 p-3 text-sm dark:border-green-900/40 dark:bg-green-950/20">
                  <p className="font-medium text-green-800 dark:text-green-300">
                    Donation panel
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {post.donationCount ?? 0} gifts received · EUR {Math.round(post.donatedAmount ?? 0)} raised
                  </p>
                  <Button asChild variant="secondary" size="sm" className="mt-2">
                    <Link href={`/donate?org=${post.orgSlug}`}>
                      <CircleDollarSign className="size-4" /> Fund this organization
                    </Link>
                  </Button>
                </div>
              )}

              <div className="mt-auto flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  {post.country}
                </span>
                <Button asChild variant="outline" size="sm">
                  <Link href={`/organizations/${post.orgSlug}`}>
                    View organization <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border p-12 text-center text-muted-foreground">
          <Handshake className="size-8" />
          No open requests in this category right now.
        </div>
      )}
    </div>
  );
}
