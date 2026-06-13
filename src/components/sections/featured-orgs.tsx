import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getApprovedOrganizations } from "@/lib/data/organizations";
import { Button } from "@/components/ui/button";
import { OrgCard } from "@/components/organizations/org-card";

export async function FeaturedOrgs() {
  // Fairness-ordered, never ranked. Show a rotating handful.
  const orgs = (await getApprovedOrganizations()).slice(0, 3);

  return (
    <section className="bg-muted/40 py-20">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Organizations to discover
            </h2>
            <p className="mt-3 text-muted-foreground">
              A rotating, fairness-based selection — so visibility is shared, not
              concentrated.
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href="/organizations">
              View all <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {orgs.map((org) => (
            <OrgCard key={org.id} org={org} />
          ))}
        </div>
      </div>
    </section>
  );
}
