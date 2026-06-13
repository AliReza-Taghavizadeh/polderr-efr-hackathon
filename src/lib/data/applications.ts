import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import type { ValidationStatus } from "@/types";

export type Application = {
  id: string;
  orgName: string;
  orgSlug: string;
  emoji: string;
  country: string;
  mission: string;
  refugeeLed: boolean;
  issueAreas: string[];
  submittedAt: string;
  status: ValidationStatus;
  contactEmail?: string;
  contactPhone?: string;
  documentName?: string;
  documentUrl?: string;
};

type ApplicationInput = {
  name: string;
  country: string;
  city?: string;
  mission: string;
  story?: string;
  email: string;
  phone?: string;
  issueAreas: string[];
  documentName?: string;
  documentUrl?: string;
};

type OrgQueueRow = {
  id: string;
  name: string;
  slug: string;
  logo_emoji: string | null;
  country: string;
  mission: string;
  refugee_led: boolean;
  validation_status: ValidationStatus;
  created_at: string;
  contact_email: string | null;
  contact_phone: string | null;
  document_name: string | null;
  document_url: string | null;
  organization_categories: { issue_area: string }[] | null;
};

/** Seed fallback while Supabase is unavailable. */
const seedApplications: Application[] = [
  {
    id: "app1",
    orgName: "Lantern Workshops",
    emoji: "🏮",
    orgSlug: "lantern-workshops",
    country: "Turkey",
    mission: "Upcycling e-waste into solar lanterns with displaced youth.",
    refugeeLed: true,
    issueAreas: ["energy", "education"],
    submittedAt: "2026-06-10",
    status: "submitted",
  },
  {
    id: "app2",
    orgName: "Blue Nile Water",
    emoji: "💧",
    orgSlug: "blue-nile-water",
    country: "Sudan",
    mission: "Solar-pumped clean water points for transit communities.",
    refugeeLed: false,
    issueAreas: ["healthcare", "climate"],
    submittedAt: "2026-06-08",
    status: "under_review",
  },
  {
    id: "app3",
    orgName: "Hearth & Home Kitchens",
    emoji: "🔥",
    orgSlug: "hearth-home-kitchens",
    country: "Bangladesh",
    mission: "Fuel-efficient communal kitchens in refugee camps.",
    refugeeLed: true,
    issueAreas: ["food-security", "energy"],
    submittedAt: "2026-06-11",
    status: "submitted",
  },
  {
    id: "app4",
    orgName: "Steady Steps",
    emoji: "👣",
    orgSlug: "steady-steps",
    country: "Kenya",
    mission: "Vocational solar-tech training for young refugees.",
    refugeeLed: false,
    issueAreas: ["education", "energy"],
    submittedAt: "2026-06-05",
    status: "under_review",
  },
];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function mapRow(row: OrgQueueRow): Application {
  return {
    id: row.id,
    orgName: row.name,
    orgSlug: row.slug,
    emoji: row.logo_emoji ?? "🧩",
    country: row.country,
    mission: row.mission,
    refugeeLed: row.refugee_led,
    issueAreas: (row.organization_categories ?? []).map((c) => c.issue_area),
    submittedAt: row.created_at.slice(0, 10),
    status: row.validation_status,
    contactEmail: row.contact_email ?? undefined,
    contactPhone: row.contact_phone ?? undefined,
    documentName: row.document_name ?? undefined,
    documentUrl: row.document_url ?? undefined,
  };
}

export async function getValidationApplications(): Promise<Application[]> {
  if (isSupabaseConfigured) {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("organizations")
      .select(
        "id,name,slug,logo_emoji,country,mission,refugee_led,validation_status,created_at,contact_email,contact_phone,document_name,document_url,organization_categories(issue_area)",
      )
      .in("validation_status", ["submitted", "under_review", "approved", "rejected"])
      .order("created_at", { ascending: false });

    if (!error && data) {
      return data.map((row) => mapRow(row as OrgQueueRow));
    }
  }

  return seedApplications;
}

export async function submitNgoApplication(input: ApplicationInput): Promise<void> {
  if (!isSupabaseConfigured) return;

  const admin = createAdminClient();
  const baseSlug = slugify(input.name) || "organization";
  const slug = `${baseSlug}-${Math.random().toString(36).slice(2, 7)}`;

  const { data, error } = await admin
    .from("organizations")
    .insert({
      name: input.name,
      slug,
      mission: input.mission,
      story: input.story ?? "",
      country: input.country,
      city: input.city ?? null,
      logo_emoji: "🧩",
      validation_status: "submitted",
      contact_email: input.email,
      contact_phone: input.phone ?? null,
      document_name: input.documentName ?? "verification-document.pdf",
      document_url: input.documentUrl ?? "#mock-document",
    })
    .select("id")
    .single();

  if (error || !data) {
    throw new Error(error?.message ?? "Could not submit application.");
  }

  if (input.issueAreas.length > 0) {
    await admin.from("organization_categories").insert(
      input.issueAreas.map((issueArea) => ({
        organization_id: data.id,
        issue_area: issueArea,
      })),
    );
  }
}

export async function setApplicationStatus(
  id: string,
  status: ValidationStatus,
): Promise<void> {
  if (!isSupabaseConfigured) return;
  const supabase = await createClient();
  const { error } = await supabase
    .from("organizations")
    .update({ validation_status: status })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}

