import type { Metadata } from "next";

import { NgoApplicationForm } from "@/components/forms/ngo-application-form";

export const metadata: Metadata = {
  title: "Join as NGO",
  description:
    "Apply to join the ecosystem and receive a profile, map presence, generated website, and partnership access.",
};

export default function JoinPage() {
  return (
    <div className="container max-w-3xl py-14">
      <header className="mb-10">
        <span className="rounded-full border border-border bg-muted px-4 py-1.5 text-xs font-medium text-muted-foreground">
          For organizations
        </span>
        <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight">
          Join the ecosystem
        </h1>
        <p className="mt-3 text-muted-foreground">
          Apply for validation. Once approved you receive a profile, a place on
          the global map, an SEO-ready generated website, and access to the
          partnership hub — all part of shared, collective visibility.
        </p>
      </header>

      <NgoApplicationForm />
    </div>
  );
}
