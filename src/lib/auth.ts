import "server-only";

import { redirect } from "next/navigation";
import type { User } from "@supabase/supabase-js";

import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { UserRole } from "@/types";

export type SessionUser = {
  user: User;
  role: UserRole;
  name: string;
};

/** Roles that are allowed into the dashboard area. */
export const DASHBOARD_ROLES: UserRole[] = ["ngo", "donor", "admin"];

function roleFromMetadata(user: User): UserRole {
  const r = user.user_metadata?.role;
  if (r === "ngo" || r === "donor" || r === "admin") return r;
  return "guest";
}

/**
 * The current signed-in user with their resolved role, or null.
 * Role source of truth is the `profiles` table; falls back to user metadata
 * (so auth still works before/without the profiles row).
 */
export async function getSessionUser(): Promise<SessionUser | null> {
  if (!isSupabaseConfigured) return null;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  let role: UserRole = roleFromMetadata(user);
  let name: string = user.user_metadata?.full_name ?? user.email ?? "";

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, full_name")
    .eq("id", user.id)
    .maybeSingle();

  if (profile?.role) role = profile.role as UserRole;
  if (profile?.full_name) name = profile.full_name;

  return { user, role, name };
}

/** Require a signed-in user; redirect to /login otherwise. */
export async function requireUser(nextPath = "/dashboard"): Promise<SessionUser> {
  const session = await getSessionUser();
  if (!session) redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  return session;
}

/** Require one of the given roles; redirect home if not authorized. */
export async function requireRole(
  roles: UserRole[],
  nextPath = "/dashboard",
): Promise<SessionUser> {
  const session = await requireUser(nextPath);
  if (!roles.includes(session.role)) redirect("/dashboard?denied=1");
  return session;
}
