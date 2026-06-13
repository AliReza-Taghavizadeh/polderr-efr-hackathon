"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

import { ecosystem } from "@/lib/config/ecosystem";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/ui/field";
import { cn } from "@/lib/utils";

const regions = [
  "Netherlands",
  "Europe",
  "Middle East",
  "East Africa",
  "South Asia",
  "Global",
];

export function DonorSignupForm() {
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [story, setStory] = useState("");
  const [causes, setCauses] = useState<string[]>([]);
  const [chosenRegions, setRegions] = useState<string[]>([]);
  const [visibility, setVisibility] = useState<"public" | "private">("public");
  const [done, setDone] = useState(false);

  const toggle = (v: string, list: string[], set: (x: string[]) => void) =>
    set(list.includes(v) ? list.filter((i) => i !== v) : [...list, v]);

  if (done) {
    return (
      <div className="rounded-3xl border border-border bg-card p-10 text-center shadow-sm">
        <CheckCircle2 className="mx-auto size-14 text-secondary" />
        <h2 className="mt-5 font-display text-2xl font-bold">
          Welcome, {name || "partner"}!
        </h2>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          Your {visibility} donor profile is ready. Organizations whose causes
          match your interests will be able to reach you through platform
          messaging.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className="space-y-6 rounded-2xl border border-border bg-card p-6"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" htmlFor="d-name">
          <Input id="d-name" value={name} onChange={(e) => setName(e.target.value)} required />
        </Field>
        <Field label="Organization (optional)" htmlFor="d-org">
          <Input
            id="d-org"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
          />
        </Field>
      </div>

      <Field label="Your story" htmlFor="d-story" hint="Why do you give? (optional)">
        <Textarea id="d-story" value={story} onChange={(e) => setStory(e.target.value)} />
      </Field>

      <Field label="Causes you care about">
        <div className="flex flex-wrap gap-2">
          {ecosystem.issueAreas.map((a) => (
            <Chip
              key={a.slug}
              on={causes.includes(a.slug)}
              onClick={() => toggle(a.slug, causes, setCauses)}
            >
              {a.label}
            </Chip>
          ))}
        </div>
      </Field>

      <Field label="Regions of interest">
        <div className="flex flex-wrap gap-2">
          {regions.map((r) => (
            <Chip
              key={r}
              on={chosenRegions.includes(r)}
              onClick={() => toggle(r, chosenRegions, setRegions)}
            >
              {r}
            </Chip>
          ))}
        </div>
      </Field>

      <Field label="Profile visibility">
        <div className="flex gap-3">
          {(["public", "private"] as const).map((v) => (
            <label
              key={v}
              className={cn(
                "flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-sm capitalize",
                visibility === v ? "border-primary bg-primary/5" : "border-border",
              )}
            >
              <input
                type="radio"
                name="visibility"
                checked={visibility === v}
                onChange={() => setVisibility(v)}
                className="accent-[color:hsl(var(--primary))]"
              />
              {v}
            </label>
          ))}
        </div>
      </Field>

      <Button type="submit" variant="sunrise" size="lg">
        Create donor profile
      </Button>
    </form>
  );
}

function Chip({
  on,
  onClick,
  children,
}: {
  on: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={cn(
        "rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
        on
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border hover:bg-muted",
      )}
    >
      {children}
    </button>
  );
}
