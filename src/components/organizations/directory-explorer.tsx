"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";

import type { Organization } from "@/types";
import { ecosystem } from "@/lib/config/ecosystem";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { OrgCard } from "@/components/organizations/org-card";
import { cn } from "@/lib/utils";

/**
 * Client-side directory filtering. Operates over the already-fair-ordered list
 * passed in from the server — filtering never re-sorts by any metric.
 */
export function DirectoryExplorer({
  organizations,
}: {
  organizations: Organization[];
}) {
  const [query, setQuery] = useState("");
  const [issueAreas, setIssueAreas] = useState<string[]>([]);
  const [needs, setNeeds] = useState<string[]>([]);
  const [interests, setInterests] = useState<string[]>([]);
  const [country, setCountry] = useState("");
  const [refugeeLed, setRefugeeLed] = useState(false);

  const countries = useMemo(
    () => Array.from(new Set(organizations.map((o) => o.country))).sort(),
    [organizations],
  );

  const toggle = (
    value: string,
    list: string[],
    set: (v: string[]) => void,
  ) => set(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return organizations.filter((o) => {
      if (q && !`${o.name} ${o.mission} ${o.city} ${o.country}`.toLowerCase().includes(q))
        return false;
      if (country && o.country !== country) return false;
      if (refugeeLed && !o.refugeeLed) return false;
      if (issueAreas.length && !issueAreas.every((a) => o.issueAreas.includes(a)))
        return false;
      if (needs.length && !needs.every((n) => o.needs.includes(n))) return false;
      if (
        interests.length &&
        !interests.every((i) => o.partnershipInterests.includes(i))
      )
        return false;
      return true;
    });
  }, [organizations, query, country, refugeeLed, issueAreas, needs, interests]);

  const hasFilters =
    query || country || refugeeLed || issueAreas.length || needs.length || interests.length;

  const clear = () => {
    setQuery("");
    setIssueAreas([]);
    setNeeds([]);
    setInterests([]);
    setCountry("");
    setRefugeeLed(false);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
      <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search organizations…"
            className="pl-9"
            aria-label="Search organizations"
          />
        </div>

        <FilterGroup label="Country">
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm"
            aria-label="Filter by country"
          >
            <option value="">All countries</option>
            {countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </FilterGroup>

        <FilterGroup label="Issue area">
          <ChipRow
            items={ecosystem.issueAreas}
            active={issueAreas}
            onToggle={(v) => toggle(v, issueAreas, setIssueAreas)}
          />
        </FilterGroup>

        <FilterGroup label="Needs">
          <ChipRow
            items={ecosystem.needs}
            active={needs}
            onToggle={(v) => toggle(v, needs, setNeeds)}
          />
        </FilterGroup>

        <FilterGroup label="Partnership interests">
          <ChipRow
            items={ecosystem.partnershipInterests}
            active={interests}
            onToggle={(v) => toggle(v, interests, setInterests)}
          />
        </FilterGroup>

        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={refugeeLed}
            onChange={(e) => setRefugeeLed(e.target.checked)}
            className="size-4 accent-[color:hsl(var(--primary))]"
          />
          Refugee-led only
        </label>

        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={clear}>
            <X className="size-4" /> Clear filters
          </Button>
        )}
      </aside>

      <div>
        <p className="mb-5 text-sm text-muted-foreground">
          {results.length} organization{results.length === 1 ? "" : "s"}
          {hasFilters ? " match your filters" : ", in fair rotating order"}
        </p>
        {results.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-12 text-center text-muted-foreground">
            No organizations match these filters yet.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((org) => (
              <OrgCard key={org.id} org={org} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function FilterGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </h3>
      {children}
    </div>
  );
}

function ChipRow({
  items,
  active,
  onToggle,
}: {
  items: { slug: string; label: string }[];
  active: string[];
  onToggle: (slug: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((item) => {
        const on = active.includes(item.slug);
        return (
          <button
            key={item.slug}
            type="button"
            onClick={() => onToggle(item.slug)}
            aria-pressed={on}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
              on
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background hover:bg-muted",
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
