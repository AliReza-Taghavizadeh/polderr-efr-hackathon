import Link from "next/link";
import { ExternalLink, Pencil } from "lucide-react";

import { getApprovedOrganizations } from "@/lib/data/organizations";
import { issueAreaBySlug } from "@/lib/config/ecosystem";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = { title: "My organization" };

export default async function OrganizationManagerPage() {
  const org = (await getApprovedOrganizations())[0];

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight">
            My organization
          </h1>
          <p className="mt-2 text-muted-foreground">
            Manage how <strong>{org.name}</strong> appears across the ecosystem.
          </p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <Link href={`/organizations/${org.slug}`} target="_blank">
              View public profile <ExternalLink className="size-4" />
            </Link>
          </Button>
          <Button variant="sunrise">
            <Pencil className="size-4" /> Edit
          </Button>
        </div>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <Row label="Name" value={org.name} />
            <Row label="Location" value={`${org.city}, ${org.country}`} />
            <Row label="Refugee-led" value={org.refugeeLed ? "Yes" : "No"} />
            <Row label="Status" value="Approved" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Focus & needs</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {org.issueAreas.map((s) => {
                const a = issueAreaBySlug.get(s);
                return a ? <Badge key={s} tone={a.tone}>{a.label}</Badge> : null;
              })}
            </div>
            <p className="text-sm text-muted-foreground">{org.mission}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Completeness</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
            <div className="h-full w-[85%] bg-sunrise" />
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Your profile is 85% complete. Add a media gallery and a second
            project to reach 100%.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-border/60 py-1.5 last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
