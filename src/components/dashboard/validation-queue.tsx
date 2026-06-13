"use client";

import { useState } from "react";
import { Check, Clock, Eye, X } from "lucide-react";

import type { Application } from "@/lib/data/applications";
import type { ValidationStatus } from "@/types";
import { issueAreaBySlug } from "@/lib/config/ecosystem";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const statusLabel: Record<ValidationStatus, string> = {
  draft: "Draft",
  submitted: "Submitted",
  under_review: "Under review",
  approved: "Approved",
  rejected: "Rejected",
};

const statusTone: Record<ValidationStatus, "neutral" | "amber" | "blue" | "green" | "orange"> = {
  draft: "neutral",
  submitted: "amber",
  under_review: "blue",
  approved: "green",
  rejected: "orange",
};

export function ValidationQueue({ initial }: { initial: Application[] }) {
  const [apps, setApps] = useState(initial);
  const [pendingId, setPendingId] = useState<string | null>(null);

  const setStatus = async (id: string, status: ValidationStatus) => {
    setPendingId(id);
    const prev = apps;
    setApps((list) => list.map((a) => (a.id === id ? { ...a, status } : a)));

    const response = await fetch(`/api/applications/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    if (!response.ok) {
      setApps(prev);
    }
    setPendingId(null);
  };

  return (
    <div className="space-y-4">
      {apps.map((app) => {
        const decided = app.status === "approved" || app.status === "rejected";
        return (
          <Card key={app.id}>
            <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
              <span aria-hidden className="text-3xl">
                {app.emoji}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-lg font-semibold">
                    {app.orgName}
                  </h3>
                  <Badge tone={statusTone[app.status]}>
                    {statusLabel[app.status]}
                  </Badge>
                  {app.refugeeLed && <Badge tone="orange">Refugee-led</Badge>}
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {app.mission}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <span className="text-xs text-muted-foreground">
                    {app.country} · submitted {app.submittedAt}
                  </span>
                  {app.issueAreas.map((s) => {
                    const area = issueAreaBySlug.get(s);
                    return area ? (
                      <Badge key={s} tone={area.tone}>
                        {area.label}
                      </Badge>
                    ) : null;
                  })}
                </div>
                <div className="mt-2 text-xs text-muted-foreground">
                  {app.contactEmail && <div>Email: {app.contactEmail}</div>}
                  {app.contactPhone && <div>Phone: {app.contactPhone}</div>}
                </div>
                {app.documentName && (
                  <a
                    href={app.documentUrl ?? "#mock-document"}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex text-xs font-medium text-primary underline underline-offset-4"
                  >
                    View document: {app.documentName}
                  </a>
                )}
              </div>

              <div className="flex shrink-0 gap-2">
                {!decided && app.status === "submitted" && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setStatus(app.id, "under_review")}
                    disabled={pendingId === app.id}
                  >
                    <Eye className="size-4" /> Review
                  </Button>
                )}
                {!decided && (
                  <>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setStatus(app.id, "approved")}
                      disabled={pendingId === app.id}
                    >
                      <Check className="size-4" /> Approve
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setStatus(app.id, "rejected")}
                      disabled={pendingId === app.id}
                    >
                      <X className="size-4" /> Reject
                    </Button>
                  </>
                )}
                {decided && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setStatus(app.id, "submitted")}
                    disabled={pendingId === app.id}
                  >
                    <Clock className="size-4" /> Reopen
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
