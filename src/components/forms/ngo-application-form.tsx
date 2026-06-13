"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { z } from "zod";

import { ecosystem } from "@/lib/config/ecosystem";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/ui/field";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Please enter your organization's name"),
  country: z.string().min(2, "Country is required"),
  city: z.string().optional(),
  mission: z.string().min(20, "Tell us a little more (at least 20 characters)"),
  story: z.string().optional(),
  email: z.string().email("Enter a valid contact email"),
  issueAreas: z.array(z.string()).min(1, "Pick at least one issue area"),
});

type FormState = z.infer<typeof schema>;

export function NgoApplicationForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    country: "",
    city: "",
    mission: "",
    story: "",
    email: "",
    issueAreas: [],
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const toggleArea = (slug: string) =>
    set(
      "issueAreas",
      form.issueAreas.includes(slug)
        ? form.issueAreas.filter((s) => s !== slug)
        : [...form.issueAreas, slug],
    );

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        fieldErrors[issue.path[0] as string] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    // Demo: no backend yet. With Supabase wired, this becomes a Server Action
    // that inserts an organization with validation_status = 'submitted'.
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-border bg-card p-10 text-center shadow-sm">
        <CheckCircle2 className="mx-auto size-14 text-secondary" />
        <h2 className="mt-5 font-display text-2xl font-bold">
          Application submitted
        </h2>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          Thank you, {form.name}. Your application status is now{" "}
          <strong>Submitted</strong>. The GROOOT team will review it and move it
          through <em>Under review</em> to <em>Approved</em>. Validation keeps
          the ecosystem trustworthy - it is never a ranking.
        </p>
        <Button className="mt-6" variant="outline" onClick={() => setSubmitted(false)}>
          Submit another
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8" noValidate>
      <fieldset className="space-y-5 rounded-2xl border border-border bg-card p-6">
        <legend className="px-2 font-display text-lg font-semibold">
          Basic info
        </legend>
        <Field label="Organization name" htmlFor="name" error={errors.name}>
          <Input
            id="name"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
          />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Country" htmlFor="country" error={errors.country}>
            <Input
              id="country"
              value={form.country}
              onChange={(e) => set("country", e.target.value)}
            />
          </Field>
          <Field label="City" htmlFor="city">
            <Input
              id="city"
              value={form.city}
              onChange={(e) => set("city", e.target.value)}
            />
          </Field>
        </div>
        <Field label="Contact email" htmlFor="email" error={errors.email}>
          <Input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
          />
        </Field>
      </fieldset>

      <fieldset className="space-y-5 rounded-2xl border border-border bg-card p-6">
        <legend className="px-2 font-display text-lg font-semibold">
          Your work
        </legend>
        <Field
          label="Mission"
          htmlFor="mission"
          error={errors.mission}
          hint="One or two sentences on what you do."
        >
          <Textarea
            id="mission"
            value={form.mission}
            onChange={(e) => set("mission", e.target.value)}
          />
        </Field>
        <Field label="Story (optional)" htmlFor="story">
          <Textarea
            id="story"
            value={form.story}
            onChange={(e) => set("story", e.target.value)}
          />
        </Field>
        <Field label="Issue areas" error={errors.issueAreas}>
          <div className="flex flex-wrap gap-2">
            {ecosystem.issueAreas.map((area) => {
              const on = form.issueAreas.includes(area.slug);
              return (
                <button
                  type="button"
                  key={area.slug}
                  onClick={() => toggleArea(area.slug)}
                  aria-pressed={on}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
                    on
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border hover:bg-muted",
                  )}
                >
                  {area.label}
                </button>
              );
            })}
          </div>
        </Field>
      </fieldset>

      <div className="flex items-center gap-3">
        <Button type="submit" variant="sunrise" size="lg">
          Submit application
        </Button>
        <p className="text-sm text-muted-foreground">
          You can save progress and finish later once accounts are enabled.
        </p>
      </div>
    </form>
  );
}
