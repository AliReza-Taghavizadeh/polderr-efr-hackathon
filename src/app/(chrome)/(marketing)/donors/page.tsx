import type { Metadata } from "next";

import { DonorSignupForm } from "@/components/forms/donor-signup-form";

export const metadata: Metadata = {
  title: "Become a partner",
  description:
    "Create a donor profile, choose the causes and regions you care about, and let organizations reach you.",
};

export default function DonorsPage() {
  return (
    <div className="container max-w-3xl py-14">
      <header className="mb-10">
        <span className="rounded-full border border-border bg-muted px-4 py-1.5 text-xs font-medium text-muted-foreground">
          For partners & donors
        </span>
        <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight">
          Become a partner
        </h1>
        <p className="mt-3 text-muted-foreground">
          Tell us what you care about. Organizations whose work matches your
          interests can reach out — you stay in control with a public or private
          profile.
        </p>
      </header>

      <DonorSignupForm />
    </div>
  );
}
