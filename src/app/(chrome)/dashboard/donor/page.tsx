import Link from "next/link";
import { Globe, Lock, Pencil } from "lucide-react";

import { issueAreaBySlug } from "@/lib/config/ecosystem";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = { title: "Donor profile" };

// Demo donor profile.
const donor = {
  name: "TerraFund",
  organization: "TerraFund Foundation",
  visibility: "public" as const,
  story:
    "We back grassroots climate and energy projects led by the communities closest to the problem.",
  causes: ["energy", "climate", "food-security"],
  regions: ["East Africa", "Middle East", "Global"],
};

export default function DonorProfilePage() {
  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight">
            Donor profile
          </h1>
          <p className="mt-2 text-muted-foreground">
            How you appear to organizations looking for partners.
          </p>
        </div>
        <Button asChild variant="sunrise">
          <Link href="/donors">
            <Pencil className="size-4" /> Edit profile
          </Link>
        </Button>
      </header>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>{donor.name}</CardTitle>
            <Badge tone={donor.visibility === "public" ? "green" : "neutral"}>
              {donor.visibility === "public" ? (
                <Globe className="size-3" />
              ) : (
                <Lock className="size-3" />
              )}
              {donor.visibility}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <p className="text-muted-foreground">{donor.story}</p>

          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Causes
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {donor.causes.map((c) => {
                const a = issueAreaBySlug.get(c);
                return a ? <Badge key={c} tone={a.tone}>{a.label}</Badge> : null;
              })}
            </div>
          </div>

          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Regions
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {donor.regions.map((r) => (
                <Badge key={r} tone="blue">
                  {r}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
