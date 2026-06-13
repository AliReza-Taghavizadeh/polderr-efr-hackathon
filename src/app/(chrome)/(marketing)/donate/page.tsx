import type { Metadata } from "next";

import { getApprovedOrganizations } from "@/lib/data/organizations";
import { DonateFlow } from "@/components/forms/donate-flow";

export const metadata: Metadata = {
  title: "Donate as a guest",
  description: "Support an organization directly — no account required.",
};

export const dynamic = "force-static";

export default async function DonatePage() {
  const organizations = await getApprovedOrganizations();

  return (
    <div className="container max-w-2xl py-14">
      <header className="mb-8 text-center">
        <span className="rounded-full border border-border bg-muted px-4 py-1.5 text-xs font-medium text-muted-foreground">
          No sign-up needed
        </span>
        <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight">
          Donate as a guest
        </h1>
        <p className="mt-3 text-muted-foreground">
          Give directly to an organization in the ecosystem. It takes a moment,
          and no account is required.
        </p>
      </header>

      <DonateFlow organizations={organizations} />
    </div>
  );
}
