import type { Organization, Project, ValidationStatus } from "@/types";
import { fairOrder } from "@/lib/fairness";
import { createPublicClient } from "@/lib/supabase/public";

/**
 * Seed organizations — used as a fallback when Supabase is not configured or
 * not yet seeded, so the public site never renders empty. When the DB has data,
 * the accessors below read from it. Components never sort by any popularity/
 * traffic metric, only via `fairOrder`.
 */
const seedOrganizations: Organization[] = [
  {
    id: "org-solar-sisters",
    slug: "solar-sisters-collective",
    name: "Solar Sisters Collective",
    mission: "Women-led solar installation training in refugee settlements.",
    story:
      "Founded by three engineers who arrived as refugees themselves, Solar Sisters trains women to install and maintain off-grid solar systems — turning energy access into livelihoods.",
    country: "Jordan",
    city: "Amman",
    latitude: 31.9539,
    longitude: 35.9106,
    refugeeLed: true,
    validationStatus: "approved",
    issueAreas: ["energy", "women-empowerment", "climate"],
    needs: ["funding", "equipment", "mentorship"],
    partnershipInterests: ["funding", "technical"],
    imageUrl:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=60",
    logoEmoji: "☀️",
    projects: [
      {
        id: "p1",
        title: "Solar Academy Cohort 4",
        summary: "Training 60 women as certified solar technicians.",
        status: "active",
      },
    ],
  },
  {
    id: "org-bright-futures",
    slug: "bright-futures-learning",
    name: "Bright Futures Learning",
    mission: "Mobile classrooms for displaced children across the Balkans.",
    story:
      "Bright Futures runs solar-powered mobile classrooms that follow families on the move, keeping education continuous when everything else is uncertain.",
    country: "Greece",
    city: "Thessaloniki",
    latitude: 40.6401,
    longitude: 22.9444,
    refugeeLed: false,
    validationStatus: "approved",
    issueAreas: ["education", "energy"],
    needs: ["volunteers", "funding"],
    partnershipInterests: ["volunteers", "collaboration"],
    imageUrl:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=60",
    logoEmoji: "📚",
    projects: [
      {
        id: "p2",
        title: "Classroom on Wheels",
        summary: "Two solar-powered mobile units serving 400 children.",
        status: "active",
      },
    ],
  },
  {
    id: "org-warm-meals",
    slug: "warm-meals-network",
    name: "Warm Meals Network",
    mission: "Community kitchens powered by clean cookstoves.",
    story:
      "A refugee-led network of community kitchens replacing smoky fires with efficient clean cookstoves — feeding thousands while cutting fuel costs and indoor pollution.",
    country: "Lebanon",
    city: "Beirut",
    latitude: 33.8938,
    longitude: 35.5018,
    refugeeLed: true,
    validationStatus: "approved",
    issueAreas: ["food-security", "energy", "healthcare"],
    needs: ["funding", "equipment"],
    partnershipInterests: ["funding", "collaboration"],
    imageUrl:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=60",
    logoEmoji: "🍲",
    projects: [
      {
        id: "p3",
        title: "100 Clean Kitchens",
        summary: "Rolling out efficient cookstoves to 100 community kitchens.",
        status: "active",
      },
    ],
  },
  {
    id: "org-care-caravan",
    slug: "care-caravan",
    name: "Care Caravan",
    mission: "Mobile solar-powered health clinics for remote camps.",
    story:
      "Care Caravan brings primary healthcare to camps the grid forgot, with refrigeration for vaccines running entirely on rooftop solar.",
    country: "Uganda",
    city: "Arua",
    latitude: 3.0201,
    longitude: 30.911,
    refugeeLed: false,
    validationStatus: "approved",
    issueAreas: ["healthcare", "energy"],
    needs: ["funding", "volunteers", "equipment"],
    partnershipInterests: ["funding", "technical", "volunteers"],
    imageUrl:
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=900&q=60",
    logoEmoji: "🚑",
    projects: [
      {
        id: "p4",
        title: "Cold Chain on Solar",
        summary: "Solar refrigeration keeping vaccines viable in 12 camps.",
        status: "active",
      },
    ],
  },
  {
    id: "org-rooted",
    slug: "rooted-community-gardens",
    name: "Rooted Community Gardens",
    mission: "Refugee-led urban gardens for food and belonging.",
    story:
      "Rooted turns unused city plots into thriving gardens run by newly arrived families — growing food, friendships, and a sense of home.",
    country: "Netherlands",
    city: "Utrecht",
    latitude: 52.0907,
    longitude: 5.1214,
    refugeeLed: true,
    validationStatus: "approved",
    issueAreas: ["food-security", "climate"],
    needs: ["volunteers", "visibility"],
    partnershipInterests: ["volunteers", "collaboration"],
    imageUrl:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=60",
    logoEmoji: "🌱",
    projects: [
      {
        id: "p5",
        title: "Ten Gardens, One City",
        summary: "Establishing ten community gardens across Utrecht.",
        status: "active",
      },
    ],
  },
  {
    id: "org-she-leads",
    slug: "she-leads-delft",
    name: "She Leads Delft",
    mission: "Tech mentorship for refugee women entering clean energy.",
    story:
      "She Leads pairs refugee women with engineers and founders in the Dutch clean-energy sector, opening doors to careers that build the future.",
    country: "Netherlands",
    city: "Delft",
    latitude: 52.0116,
    longitude: 4.3571,
    refugeeLed: false,
    validationStatus: "approved",
    issueAreas: ["women-empowerment", "education", "energy"],
    needs: ["mentorship", "funding"],
    partnershipInterests: ["collaboration", "technical"],
    imageUrl:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=900&q=60",
    logoEmoji: "💡",
    projects: [
      {
        id: "p6",
        title: "Mentor Match 2026",
        summary: "Matching 80 mentees with clean-energy mentors.",
        status: "active",
      },
    ],
  },
  {
    id: "org-energy-for-refugees",
    slug: "energy-for-refugees",
    name: "Energy for Refugees",
    mission:
      "A technical helping NGO building digital tools, websites, and data support for refugee-led organizations.",
    story:
      "Energy for Refugees supports grassroots and refugee-led organizations with practical technical help: lightweight websites, platform onboarding, data workflows, and mentoring from student engineers and technologists.",
    country: "Netherlands",
    city: "Delft",
    latitude: 52.0116,
    longitude: 4.3571,
    refugeeLed: false,
    validationStatus: "approved",
    issueAreas: ["technical-support", "education", "energy"],
    needs: ["volunteers", "mentorship", "visibility"],
    partnershipInterests: ["technical", "collaboration", "volunteers"],
    imageUrl:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=60",
    logoEmoji: "⚡",
    projects: [
      {
        id: "p7",
        title: "Technical Help Desk",
        summary:
          "Matching NGOs with student technologists for websites, data cleanup, and platform onboarding.",
        status: "active",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Database access (public, cookieless reads — SSG-friendly). Falls back to the
// seed list above when Supabase is unconfigured, unseeded, or errors.
// ---------------------------------------------------------------------------

const ORG_SELECT =
  "*, organization_categories(issue_area), organization_needs(need), organization_partnership_interests(interest), projects(id,title,summary,status)";

type OrgRow = {
  id: string;
  slug: string;
  name: string;
  mission: string;
  story: string | null;
  country: string;
  city: string | null;
  latitude: number | null;
  longitude: number | null;
  refugee_led: boolean;
  image_url: string | null;
  logo_emoji: string | null;
  validation_status: ValidationStatus;
  contact_email: string | null;
  contact_phone: string | null;
  document_name: string | null;
  document_url: string | null;
  organization_categories: { issue_area: string }[] | null;
  organization_needs: { need: string }[] | null;
  organization_partnership_interests: { interest: string }[] | null;
  projects: { id: string; title: string; summary: string | null; status: string }[] | null;
};

function mapRow(row: OrgRow): Organization {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    mission: row.mission,
    story: row.story ?? "",
    country: row.country,
    city: row.city ?? "",
    latitude: row.latitude ?? 0,
    longitude: row.longitude ?? 0,
    refugeeLed: row.refugee_led,
    validationStatus: row.validation_status,
    imageUrl:
      row.image_url ??
      "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?auto=format&fit=crop&w=900&q=60",
    logoEmoji: row.logo_emoji ?? "🌍",
    issueAreas: (row.organization_categories ?? []).map((c) => c.issue_area),
    needs: (row.organization_needs ?? []).map((n) => n.need),
    partnershipInterests: (row.organization_partnership_interests ?? []).map(
      (p) => p.interest,
    ),
    contactEmail: row.contact_email ?? undefined,
    contactPhone: row.contact_phone ?? undefined,
    documentName: row.document_name ?? undefined,
    documentUrl: row.document_url ?? undefined,
    projects: (row.projects ?? []).map((p) => ({
      id: p.id,
      title: p.title,
      summary: p.summary ?? "",
      status: (p.status as Project["status"]) ?? "active",
    })),
  };
}

/** Approved orgs only, in fair (non-ranked, rotating) order. */
export async function getApprovedOrganizations(
  salt?: string,
): Promise<Organization[]> {
  const supabase = createPublicClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("organizations")
      .select(ORG_SELECT)
      .eq("validation_status", "approved");
    if (!error && data && data.length > 0) {
      return fairOrder(data.map((r) => mapRow(r as OrgRow)), (o) => o.id, salt);
    }
  }
  const approved = seedOrganizations.filter(
    (o) => o.validationStatus === "approved",
  );
  return fairOrder(approved, (o) => o.id, salt);
}

export async function getOrganizationBySlug(
  slug: string,
): Promise<Organization | undefined> {
  const supabase = createPublicClient();
  if (supabase) {
    const { data } = await supabase
      .from("organizations")
      .select(ORG_SELECT)
      .eq("slug", slug)
      .maybeSingle();
    if (data) return mapRow(data as OrgRow);
  }
  return seedOrganizations.find((o) => o.slug === slug);
}

/** Slugs of all approved orgs — used for generateStaticParams (SSG). */
export async function getAllOrganizationSlugs(): Promise<string[]> {
  const supabase = createPublicClient();
  if (supabase) {
    const { data } = await supabase
      .from("organizations")
      .select("slug")
      .eq("validation_status", "approved");
    if (data && data.length > 0) return data.map((r) => r.slug as string);
  }
  return seedOrganizations
    .filter((o) => o.validationStatus === "approved")
    .map((o) => o.slug);
}

/** Aggregate stats for the landing page (counts only — never rankings). */
export async function getEcosystemStats() {
  const approved = await getApprovedOrganizations();
  const countries = new Set(approved.map((o) => o.country));
  const activeProjects = approved.reduce(
    (n, o) => n + o.projects.filter((p) => p.status === "active").length,
    0,
  );
  const refugeeLed = approved.filter((o) => o.refugeeLed).length;
  return {
    organizations: approved.length,
    countries: countries.size,
    activeProjects,
    refugeeLed,
  };
}
