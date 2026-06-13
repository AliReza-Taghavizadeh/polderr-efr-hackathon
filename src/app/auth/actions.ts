"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import type { UserRole } from "@/types";

export type AuthResult = { error?: string };

const credentials = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const signUpSchema = credentials.extend({
  fullName: z.string().min(1, "Name is required"),
  role: z.enum(["ngo", "donor"]),
});

function adminEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export async function signIn(
  _prev: AuthResult,
  formData: FormData,
): Promise<AuthResult> {
  const parsed = credentials.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { error: error.message };

  const next = (formData.get("next") as string) || "/dashboard";
  redirect(next);
}

export async function signUp(
  _prev: AuthResult,
  formData: FormData,
): Promise<AuthResult> {
  const parsed = signUpSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    fullName: formData.get("fullName"),
    role: formData.get("role"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const { email, password, fullName, role } = parsed.data;
  const finalRole: UserRole = adminEmails().includes(email.toLowerCase())
    ? "admin"
    : role;

  // Create an already-confirmed user via the service role (the project requires
  // email confirmation, so this keeps sign-up → signed-in instant for the demo).
  const admin = createAdminClient();
  const { data: created, error: createErr } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: fullName, role: finalRole },
  });

  if (createErr) {
    const msg = /already.*registered|exists/i.test(createErr.message)
      ? "An account with this email already exists. Try logging in."
      : createErr.message;
    return { error: msg };
  }

  // Ensure the profile row reflects the chosen role (idempotent; complements
  // the on_auth_user_created trigger).
  if (created.user) {
    await admin
      .from("profiles")
      .upsert(
        { id: created.user.id, email, role: finalRole, full_name: fullName },
        { onConflict: "id" },
      );
  }

  // Sign the new user in to set the session cookie.
  const supabase = await createClient();
  const { error: signInErr } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (signInErr) return { error: signInErr.message };

  redirect("/dashboard");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
