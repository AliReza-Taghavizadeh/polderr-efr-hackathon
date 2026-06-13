"use client";

import { useState } from "react";
import { MessageSquareText } from "lucide-react";

import { useSession } from "@/components/auth/session";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function OrgContactPanel({ organizationSlug }: { organizationSlug: string }) {
  const { session, loading } = useSession();
  const [open, setOpen] = useState(false);
  const [subject, setSubject] = useState("Partnership and support discussion");
  const [message, setMessage] = useState("Hi, we would like to learn more about your work and discuss support options.");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  if (loading || !session) return null;

  return (
    <div className="space-y-3 rounded-xl border border-border p-4">
      <Button type="button" variant="outline" className="w-full" onClick={() => setOpen((v) => !v)}>
        <MessageSquareText className="size-4" /> Chat with this NGO
      </Button>

      {open && (
        <form
          className="space-y-2"
          onSubmit={async (e) => {
            e.preventDefault();
            setStatus("sending");

            try {
              const response = await fetch("/api/messages", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  organizationSlug,
                  subject,
                  body: message,
                }),
              });

              if (!response.ok) {
                throw new Error("Could not start conversation.");
              }

              setStatus("done");
            } catch {
              setStatus("error");
            }
          }}
        >
          <Input value={subject} onChange={(e) => setSubject(e.target.value)} aria-label="Subject" />
          <Input value={message} onChange={(e) => setMessage(e.target.value)} aria-label="Message" />
          <Button type="submit" size="sm" disabled={status === "sending"}>
            Send
          </Button>
          {status === "done" && <p className="text-xs text-green-600">Message sent.</p>}
          {status === "error" && <p className="text-xs text-destructive">Could not send message.</p>}
        </form>
      )}
    </div>
  );
}

