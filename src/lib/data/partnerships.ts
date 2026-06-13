import { fairOrder } from "@/lib/fairness";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createPublicClient } from "@/lib/supabase/public";
import { createClient } from "@/lib/supabase/server";

export type PartnershipPost = {
  id: string;
  orgSlug: string;
  orgName: string;
  orgEmoji: string;
  title: string;
  description: string;
  /** matches ecosystem.partnershipInterests slugs */
  interest: "funding" | "volunteers" | "technical" | "collaboration";
  country: string;
  donationCount?: number;
  donatedAmount?: number;
};

const seedPartnershipPosts: PartnershipPost[] = [
  {
    id: "pp1",
    orgSlug: "solar-sisters-collective",
    orgName: "Solar Sisters Collective",
    orgEmoji: "☀️",
    title: "Seeking solar engineering mentors",
    description:
      "We need experienced solar engineers to mentor our cohort of women technicians — remote or in Amman.",
    interest: "technical",
    country: "Jordan",
  },
  {
    id: "pp2",
    orgSlug: "warm-meals-network",
    orgName: "Warm Meals Network",
    orgEmoji: "🍲",
    title: "Funding partners for 100 clean kitchens",
    description:
      "Looking for funding partners to co-finance efficient cookstoves across community kitchens in Beirut.",
    interest: "funding",
    country: "Lebanon",
  },
  {
    id: "pp3",
    orgSlug: "bright-futures-learning",
    orgName: "Bright Futures Learning",
    orgEmoji: "📚",
    title: "Volunteer teachers (STEM)",
    description:
      "We are seeking volunteer STEM teachers for our solar-powered mobile classrooms in northern Greece.",
    interest: "volunteers",
    country: "Greece",
  },
  {
    id: "pp4",
    orgSlug: "care-caravan",
    orgName: "Care Caravan",
    orgEmoji: "🚑",
    title: "Local implementation partners in East Africa",
    description:
      "Seeking local health organizations to co-run mobile solar clinics and share logistics.",
    interest: "collaboration",
    country: "Uganda",
  },
  {
    id: "pp5",
    orgSlug: "she-leads-delft",
    orgName: "She Leads Delft",
    orgEmoji: "💡",
    title: "Clean-energy companies for mentorship",
    description:
      "We invite Dutch clean-energy companies to provide mentors and internship placements for refugee women.",
    interest: "collaboration",
    country: "Netherlands",
  },
  {
    id: "pp6",
    orgSlug: "rooted-community-gardens",
    orgName: "Rooted Community Gardens",
    orgEmoji: "🌱",
    title: "Tools & seed funding for new plots",
    description:
      "We need gardening equipment and modest seed funding to open four new community gardens in Utrecht.",
    interest: "funding",
    country: "Netherlands",
  },
  {
    id: "pp7",
    orgSlug: "energy-for-refugees",
    orgName: "Energy for Refugees",
    orgEmoji: "⚡",
    title: "Technical support for NGO websites and data",
    description:
      "We help refugee-led NGOs with lightweight websites, data workflows, platform onboarding, and student technical volunteers.",
    interest: "technical",
    country: "Netherlands",
  },
];

type PartnershipRow = {
  id: string;
  title: string;
  description: string;
  interest: PartnershipPost["interest"];
  organizations: PartnershipOrganization | PartnershipOrganization[] | null;
};

type PartnershipOrganization = {
  slug: string;
  name: string;
  logo_emoji: string | null;
  country: string;
};

function firstOrganization(
  organizations: PartnershipRow["organizations"],
): PartnershipOrganization | undefined {
  if (!organizations) return undefined;
  return Array.isArray(organizations) ? organizations[0] : organizations;
}

export async function getPartnershipPosts(salt?: string): Promise<PartnershipPost[]> {
  const supabase = createPublicClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("partnerships")
      .select("id,title,description,interest,organizations(slug,name,logo_emoji,country)")
      .eq("open", true)
      .order("created_at", { ascending: false });

    if (!error && data) {
      const posts = (data as PartnershipRow[])
        .map((row) => ({ ...row, organization: firstOrganization(row.organizations) }))
        .filter((row) => row.organization)
        .map((row) => ({
          id: row.id,
          orgSlug: row.organization!.slug,
          orgName: row.organization!.name,
          orgEmoji: row.organization!.logo_emoji ?? "🤝",
          title: row.title,
          description: row.description,
          interest: row.interest,
          country: row.organization!.country,
          donationCount: 0,
          donatedAmount: 0,
        }));

      const { data: donations } = await supabase
        .from("donations")
        .select("organization_id, amount")
        .eq("to_efr", false);

      if (donations?.length) {
        const { data: orgRows } = await supabase
          .from("organizations")
          .select("id, slug");
        const slugById = new Map((orgRows ?? []).map((o) => [o.id as string, o.slug as string]));
        const totals = new Map<string, { count: number; amount: number }>();

        for (const d of donations) {
          const slug = slugById.get(d.organization_id as string);
          if (!slug) continue;
          const prev = totals.get(slug) ?? { count: 0, amount: 0 };
          totals.set(slug, {
            count: prev.count + 1,
            amount: prev.amount + Number(d.amount ?? 0),
          });
        }

        for (const post of posts) {
          const t = totals.get(post.orgSlug);
          if (!t) continue;
          post.donationCount = t.count;
          post.donatedAmount = t.amount;
        }
      }

      return fairOrder(posts, (p) => p.id, salt);
    }
  }

  return fairOrder(seedPartnershipPosts, (p) => p.id, salt);
}

export async function createPartnershipPost(input: {
  title: string;
  description: string;
  interest: PartnershipPost["interest"];
}): Promise<void> {
  if (!isSupabaseConfigured) return;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Please log in first.");

  const { data: org } = await supabase
    .from("organizations")
    .select("id")
    .eq("owner_id", user.id)
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();

  if (!org?.id) {
    throw new Error("No organization profile found for this account.");
  }

  const { error } = await supabase.from("partnerships").insert({
    organization_id: org.id,
    title: input.title,
    description: input.description,
    interest: input.interest,
    open: true,
  });

  if (error) {
    throw new Error(error.message);
  }
}
