"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

import { ecosystem } from "@/lib/config/ecosystem";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/ui/field";

export function PartnershipRequestForm() {
  const [title, setTitle] = useState("");
  const [interest, setInterest] = useState(ecosystem.partnershipInterests[0].slug);
  const [description, setDescription] = useState("");
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="rounded-3xl border border-border bg-card p-10 text-center shadow-sm">
        <CheckCircle2 className="mx-auto size-14 text-secondary" />
        <h2 className="mt-5 font-display text-2xl font-bold">Request posted</h2>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          “{title}” is now visible in the partnership hub. Interested partners
          can reach you through messaging.
        </p>
        <Button className="mt-6" variant="outline" onClick={() => setDone(false)}>
          Post another
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className="space-y-6 rounded-2xl border border-border bg-card p-6"
    >
      <Field label="Request title" htmlFor="title">
        <Input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Seeking solar engineering mentors"
          required
        />
      </Field>

      <Field label="What kind of partnership?" htmlFor="interest">
        <select
          id="interest"
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
          className="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm"
        >
          {ecosystem.partnershipInterests.map((i) => (
            <option key={i.slug} value={i.slug}>
              {i.label.replace("Looking for ", "")}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Description" htmlFor="desc">
        <Textarea
          id="desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe what you're looking for and how partners can help."
          required
        />
      </Field>

      <Button type="submit" variant="sunrise" size="lg">
        Post to partnership hub
      </Button>
    </form>
  );
}
