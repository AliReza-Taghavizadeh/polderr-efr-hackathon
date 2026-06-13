"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Loader2 } from "lucide-react";

import { signIn, signUp, type AuthResult } from "@/app/auth/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/field";
import { cn } from "@/lib/utils";

const initial: AuthResult = {};

export function AuthForm({
  mode,
  next,
}: {
  mode: "login" | "signup";
  next?: string;
}) {
  const action = mode === "login" ? signIn : signUp;
  const [state, formAction, pending] = useActionState(action, initial);
  const [role, setRole] = useState<"ngo" | "donor">("ngo");

  return (
    <form action={formAction} className="space-y-5">
      {next && <input type="hidden" name="next" value={next} />}

      {mode === "signup" && (
        <>
          <Field label="Your name" htmlFor="fullName">
            <Input id="fullName" name="fullName" autoComplete="name" required />
          </Field>

          <Field label="I am joining as">
            <input type="hidden" name="role" value={role} />
            <div className="grid grid-cols-2 gap-3">
              {(
                [
                  { v: "ngo", label: "An organization", hint: "NGO / refugee-led" },
                  { v: "donor", label: "A partner / donor", hint: "Support causes" },
                ] as const
              ).map((opt) => (
                <button
                  type="button"
                  key={opt.v}
                  onClick={() => setRole(opt.v)}
                  aria-pressed={role === opt.v}
                  className={cn(
                    "rounded-xl border p-3 text-left text-sm transition-colors",
                    role === opt.v
                      ? "border-primary bg-primary/5"
                      : "border-border hover:bg-muted",
                  )}
                >
                  <span className="block font-medium">{opt.label}</span>
                  <span className="text-xs text-muted-foreground">{opt.hint}</span>
                </button>
              ))}
            </div>
          </Field>
        </>
      )}

      <Field label="Email" htmlFor="email">
        <Input id="email" name="email" type="email" autoComplete="email" required />
      </Field>

      <Field label="Password" htmlFor="password">
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          required
        />
      </Field>

      {state.error && (
        <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {state.error}
        </p>
      )}

      <Button type="submit" variant="sunrise" size="lg" className="w-full" disabled={pending}>
        {pending && <Loader2 className="size-4 animate-spin" />}
        {mode === "login" ? "Log in" : "Create account"}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        {mode === "login" ? (
          <>
            New here?{" "}
            <Link href="/signup" className="font-medium text-primary hover:underline">
              Create an account
            </Link>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-primary hover:underline">
              Log in
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
