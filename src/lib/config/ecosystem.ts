/**
 * Ecosystem configuration — the single place branding lives.
 *
 * Per the spec's replication model, the platform must be re-skinnable for any
 * NGO ecosystem (e.g. "Health for Refugees") by editing settings rather than
 * touching components. Never hardcode the org name, palette, or copy elsewhere —
 * read from here.
 */

export type IssueArea = {
  slug: string;
  label: string;
  /** Tailwind brand token name used for chips/markers. */
  tone: "orange" | "amber" | "green" | "lime" | "blue";
};

export type EcosystemConfig = {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  rootDomain: string;
  /** Cities where the ecosystem is active. */
  cities: string[];
  contactEmail: string;
  social: {
    instagram?: string;
    linkedin?: string;
  };
  issueAreas: IssueArea[];
  partnershipInterests: { slug: string; label: string }[];
  needs: { slug: string; label: string }[];
};

export const ecosystem: EcosystemConfig = {
  name: "GROOOT",
  shortName: "GROOOT",
  tagline: "Growing Refugee Organisations Overcome Obstacles Together.",
  description:
    "A tree-like platform connecting refugee-led organizations, academia, NGOs, and donors through research, expert knowledge, funding, and collective visibility.",
  rootDomain: "grooot.org",
  cities: ["Delft", "Leiden", "Amsterdam", "Utrecht"],
  contactEmail: "hello@grooot.org",
  social: {
    instagram: "https://instagram.com/grooot",
    linkedin: "https://linkedin.com/company/grooot",
  },
  issueAreas: [
    { slug: "energy", label: "Energy", tone: "amber" },
    { slug: "healthcare", label: "Healthcare", tone: "orange" },
    { slug: "education", label: "Education", tone: "blue" },
    { slug: "food-security", label: "Food security", tone: "green" },
    { slug: "women-empowerment", label: "Women empowerment", tone: "orange" },
    { slug: "climate", label: "Climate", tone: "lime" },
    { slug: "technical-support", label: "Technical support", tone: "blue" },
  ],
  partnershipInterests: [
    { slug: "funding", label: "Looking for funding" },
    { slug: "volunteers", label: "Looking for volunteers" },
    { slug: "technical", label: "Looking for technical support" },
    { slug: "collaboration", label: "Looking for collaboration" },
  ],
  needs: [
    { slug: "funding", label: "Funding" },
    { slug: "volunteers", label: "Volunteers" },
    { slug: "equipment", label: "Equipment" },
    { slug: "mentorship", label: "Mentorship" },
    { slug: "visibility", label: "Visibility" },
  ],
};

export const issueAreaBySlug = new Map(
  ecosystem.issueAreas.map((a) => [a.slug, a]),
);
