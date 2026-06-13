import type { Metadata } from "next";

import { getApprovedOrganizations } from "@/lib/data/organizations";
import { DirectoryExplorer } from "@/components/organizations/directory-explorer";

export const metadata: Metadata = {
  title: "Organizations",
  description:
    "Discover refugee-led and small organizations across the ecosystem. Ordered fairly — never by popularity.",
};

export const dynamic = "force-static";

export default async function OrganizationsPage() {
  const orgs = await getApprovedOrganizations();

  return (
    <div className="container py-14">
      <header className="max-w-2xl">
        <h1 className="font-display text-4xl font-extrabold tracking-tight">
          Organization directory
        </h1>
        <p className="mt-3 text-muted-foreground">
          Filter and search across the ecosystem. The default order is a
          rotating, fairness-based shuffle — visibility is shared, never ranked.
        </p>
      </header>

      <div className="mt-10">
        <DirectoryExplorer organizations={orgs} />
      </div>
    </div>
  );
}
