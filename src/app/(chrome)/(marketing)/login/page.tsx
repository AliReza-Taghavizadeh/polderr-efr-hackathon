import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { ecosystem } from "@/lib/config/ecosystem";
import { getSessionUser } from "@/lib/auth";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = { title: "Log in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  if (await getSessionUser()) redirect(next || "/dashboard");

  return (
    <div className="container flex min-h-[70vh] max-w-md flex-col justify-center py-14">
      <div className="rounded-3xl border border-border bg-card p-8 shadow-sm">
        <h1 className="font-display text-2xl font-extrabold tracking-tight">
          Welcome back
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Log in to your {ecosystem.shortName} account.
        </p>
        <div className="mt-6">
          <AuthForm mode="login" next={next} />
        </div>
      </div>
    </div>
  );
}
