/** Shared domain types. Mirrors the Supabase schema in supabase/migrations. */

export type UserRole = "guest" | "ngo" | "donor" | "admin";

export type ValidationStatus =
  | "draft"
  | "submitted"
  | "under_review"
  | "approved"
  | "rejected";

export type Project = {
  id: string;
  title: string;
  summary: string;
  status: "active" | "completed" | "planned";
};

export type Organization = {
  id: string;
  slug: string;
  name: string;
  mission: string;
  story: string;
  country: string;
  city: string;
  latitude: number;
  longitude: number;
  refugeeLed: boolean;
  validationStatus: ValidationStatus;
  /** Cover image (used as the card / profile hero background). */
  imageUrl: string;
  /** Issue area slugs (see ecosystem.issueAreas). */
  issueAreas: string[];
  /** Need slugs (see ecosystem.needs). */
  needs: string[];
  /** Partnership interest slugs (see ecosystem.partnershipInterests). */
  partnershipInterests: string[];
  logoEmoji: string;
  projects: Project[];
  /** Contact + verification fields (used by the admin review flow). */
  contactEmail?: string;
  contactPhone?: string;
  documentName?: string;
  documentUrl?: string;
};
