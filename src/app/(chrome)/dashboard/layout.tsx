import Link from "next/link";
import {
  Building2,
  Globe2,
  Handshake,
  Heart,
  LayoutDashboard,
  MessagesSquare,
  ShieldCheck,
} from "lucide-react";

import { requireUser } from "@/lib/auth";
import type { UserRole } from "@/types";
import { signOut } from "@/app/auth/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type Section = {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  roles: UserRole[];
};

const allSections: Section[] = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard, roles: ["ngo", "donor", "admin"] },
  { href: "/dashboard/admin", label: "Validation queue", icon: ShieldCheck, roles: ["admin"] },
  { href: "/dashboard/organization", label: "My organization", icon: Building2, roles: ["ngo", "admin"] },
  { href: "/dashboard/sites", label: "Website builder", icon: Globe2, roles: ["ngo", "admin"] },
  { href: "/dashboard/partnerships/new", label: "Post a request", icon: Handshake, roles: ["ngo", "admin"] },
  { href: "/dashboard/messages", label: "Messages", icon: MessagesSquare, roles: ["ngo", "donor", "admin"] },
  { href: "/dashboard/donor", label: "Donor profile", icon: Heart, roles: ["donor", "admin"] },
];

const roleLabel: Record<UserRole, string> = {
  guest: "Guest",
  ngo: "Organization",
  donor: "Donor",
  admin: "GROOOT Admin",
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { role, name } = await requireUser();
  const sections = allSections.filter((s) => s.roles.includes(role));

  return (
    <div className="container grid gap-8 py-10 lg:grid-cols-[240px_1fr]">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="mb-4 rounded-2xl border border-border bg-card p-4">
          <p className="truncate text-sm font-semibold">{name}</p>
          <Badge tone={role === "admin" ? "orange" : "green"} className="mt-1.5">
            {roleLabel[role]}
          </Badge>
        </div>

        <nav className="flex flex-col gap-1" aria-label="Dashboard">
          {sections.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <s.icon className="size-4" />
              {s.label}
            </Link>
          ))}
        </nav>

        <form action={signOut} className="mt-4">
          <Button type="submit" variant="ghost" size="sm" className="w-full justify-start">
            Sign out
          </Button>
        </form>
      </aside>

      <div className="min-w-0">{children}</div>
    </div>
  );
}
