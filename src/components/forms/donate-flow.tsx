"use client";

import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Heart, PartyPopper } from "lucide-react";

import type { Organization } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/field";
import { cn } from "@/lib/utils";
import { ecosystem } from "@/lib/config/ecosystem";

const amounts = [10, 25, 50, 100];
const LARGE_DONATION_THRESHOLD = 1000;

export function DonateFlow({
  organizations,
  defaultOrg,
}: {
  organizations: Organization[];
  defaultOrg?: string;
}) {
  const searchParams = useSearchParams();
  const orgFromUrl = searchParams.get("org") ?? undefined;
  const resolvedDefaultOrg = defaultOrg ?? orgFromUrl;

  const [amount, setAmount] = useState(25);
  const [custom, setCustom] = useState("");
  const [org, setOrg] = useState(resolvedDefaultOrg ?? organizations[0]?.slug ?? "");
  const [target, setTarget] = useState<"org" | "efr">(
    resolvedDefaultOrg ? "org" : "efr",
  );
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [contactBeforeDonate, setContactBeforeDonate] = useState(false);
  const [contactText, setContactText] = useState("I would like to discuss this large donation before completing it.");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const finalAmount = custom ? Number(custom) : amount;
  const orgName =
    target === "efr"
      ? ecosystem.name
      : organizations.find((o) => o.slug === org)?.name ?? "the ecosystem";

  if (done) {
    return (
      <div className="rounded-3xl border border-border bg-card p-10 text-center shadow-sm">
        <PartyPopper className="mx-auto size-14 text-secondary" />
        <h2 className="mt-5 font-display text-2xl font-bold">Thank you!</h2>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          Your €{finalAmount} gift to <strong>{orgName}</strong> means a lot —
          and you did it without signing up. Want to keep supporting causes you
          love?
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild variant="sunrise">
            <Link href="/donors">Become a returning donor</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/organizations">Discover more organizations</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setError(null);
        if (finalAmount <= 0) return;

        setSubmitting(true);
        try {
          if (
            contactBeforeDonate &&
            target === "org" &&
            org &&
            finalAmount >= LARGE_DONATION_THRESHOLD
          ) {
            const contactRes = await fetch("/api/messages", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                organizationSlug: org,
                subject: `Large donation intent (EUR ${finalAmount})`,
                body: contactText,
              }),
            });

            if (!contactRes.ok) {
              const body = await contactRes.json().catch(() => ({}));
              throw new Error(body.error ?? "Could not contact organization.");
            }
          }

          const donationRes = await fetch("/api/donations", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              amount: finalAmount,
              email,
              organizationSlug: target === "org" ? org : undefined,
              toEfr: target === "efr",
              message,
            }),
          });

          if (!donationRes.ok) {
            const body = await donationRes.json().catch(() => ({}));
            throw new Error(body.error ?? "Donation could not be recorded.");
          }

          setDone(true);
        } catch (err) {
          setError(err instanceof Error ? err.message : "Something went wrong.");
        } finally {
          setSubmitting(false);
        }
      }}
      className="space-y-6 rounded-2xl border border-border bg-card p-6"
    >
      <Field label="Donate to">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setTarget("efr")}
            aria-pressed={target === "efr"}
            className={cn(
              "rounded-xl border px-4 py-2 text-sm font-semibold transition-colors",
              target === "efr"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border hover:bg-muted",
            )}
          >
            {ecosystem.name}
          </button>
          <button
            type="button"
            onClick={() => setTarget("org")}
            aria-pressed={target === "org"}
            className={cn(
              "rounded-xl border px-4 py-2 text-sm font-semibold transition-colors",
              target === "org"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border hover:bg-muted",
            )}
          >
            A partner organization
          </button>
        </div>
      </Field>

      <Field label="Choose an amount">
        <div className="flex flex-wrap gap-2">
          {amounts.map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => {
                setAmount(a);
                setCustom("");
              }}
              aria-pressed={!custom && amount === a}
              className={cn(
                "rounded-xl border px-5 py-2.5 font-semibold transition-colors",
                !custom && amount === a
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border hover:bg-muted",
              )}
            >
              €{a}
            </button>
          ))}
          <Input
            type="number"
            min={1}
            placeholder="Other €"
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            className="w-28"
            aria-label="Custom amount in euros"
          />
        </div>
      </Field>

      {target === "org" && (
        <Field label="Support which organization?" htmlFor="org">
          <select
            id="org"
            value={org}
            onChange={(e) => setOrg(e.target.value)}
            className="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm"
          >
            {organizations.map((o) => (
              <option key={o.slug} value={o.slug}>
                {o.logoEmoji} {o.name}
              </option>
            ))}
          </select>
        </Field>
      )}

      <Field label="Email for your receipt" htmlFor="email" hint="No account required.">
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </Field>

      <Field label="Optional note" htmlFor="message">
        <Input
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Any note for GROOOT or the organization"
        />
      </Field>

      {target === "org" && finalAmount >= LARGE_DONATION_THRESHOLD && (
        <fieldset className="space-y-3 rounded-xl border border-border/70 bg-muted/30 p-4">
          <label className="flex items-start gap-2 text-sm">
            <input
              type="checkbox"
              checked={contactBeforeDonate}
              onChange={(e) => setContactBeforeDonate(e.target.checked)}
              className="mt-0.5 accent-[color:hsl(var(--primary))]"
            />
            Contact this NGO before completing a large donation
          </label>
          {contactBeforeDonate && (
            <Input
              value={contactText}
              onChange={(e) => setContactText(e.target.value)}
              aria-label="Pre-donation contact message"
            />
          )}
        </fieldset>
      )}

      {error && <p className="text-sm text-destructive">{error}</p>}

      <Button type="submit" variant="sunrise" size="lg" className="w-full" disabled={submitting}>
        <Heart className="size-4" /> Donate EUR {finalAmount > 0 ? finalAmount : "-"} as a guest
      </Button>
    </form>
  );
}
