import Link from "next/link";
import { ShieldCheck, Globe2, MessagesSquare, Heart } from "lucide-react";

import { getEcosystemStats } from "@/lib/data/organizations";
import { requireUser } from "@/lib/auth";
import { getValidationApplications } from "@/lib/data/applications";
import type { UserRole } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = { title: "Dashboard" };

export default async function DashboardOverview({
  searchParams,
}: {
  searchParams: Promise<{ denied?: string }>;
}) {
  const { denied } = await searchParams;
  const { role } = await requireUser();
  const stats = await getEcosystemStats();
  const pendingApplications = role === "admin" ? await getValidationApplications() : [];
  const pending = pendingApplications.filter(
    (a) => a.status === "submitted" || a.status === "under_review",
  ).length;

  const metrics = [
    { label: "Organizations onboarded", value: stats.organizations },
    { label: "Countries represented", value: stats.countries },
    { label: "Active partnerships", value: 6 },
    { label: "Pending applications", value: pending },
  ];

  const quickActions: {
    href: string;
    label: string;
    icon: typeof ShieldCheck;
    tone: string;
    roles: UserRole[];
  }[] = [
    { href: "/dashboard/admin", label: "Review applications", icon: ShieldCheck, tone: "text-brand-orange", roles: ["admin"] },
    { href: "/dashboard/sites", label: "Build a website", icon: Globe2, tone: "text-brand-green", roles: ["ngo", "admin"] },
    { href: "/dashboard/messages", label: "Open messages", icon: MessagesSquare, tone: "text-brand-blue", roles: ["ngo", "donor", "admin"] },
    { href: "/dashboard/donor", label: "Edit donor profile", icon: Heart, tone: "text-brand-orange", roles: ["donor", "admin"] },
  ];
  const quick = quickActions.filter((item) => item.roles.includes(role));

  return (
    <div className="space-y-8">
      {denied && (
        <p role="alert" className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
          You don&apos;t have access to that section with your current role.
        </p>
      )}
      <header>
        <h1 className="font-display text-3xl font-extrabold tracking-tight">
          Overview
        </h1>
        <p className="mt-2 text-muted-foreground">
          A snapshot of the ecosystem. Note: counts only — never rankings.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {metrics.map((m) => (
          <Card key={m.label}>
            <CardContent className="p-5">
              <div className="font-display text-3xl font-extrabold text-gradient">
                {m.value}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {m.label}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick actions</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2">
          {quick.map((q) => (
            <Link
              key={q.href}
              href={q.href}
              className="flex items-center gap-3 rounded-xl border border-border p-4 transition-colors hover:bg-muted"
            >
              <q.icon className={`size-5 ${q.tone}`} />
              <span className="font-medium">{q.label}</span>
            </Link>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
