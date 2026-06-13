import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createPublicClient } from "@/lib/supabase/public";
import { createClient } from "@/lib/supabase/server";

type DonationInput = {
  amount: number;
  email: string;
  organizationSlug?: string;
  toEfr: boolean;
  message?: string;
};

export async function createDonation(input: DonationInput): Promise<void> {
  if (!isSupabaseConfigured) return;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let organizationId: string | null = null;
  if (input.organizationSlug && !input.toEfr) {
    const publicClient = createPublicClient();
    if (publicClient) {
      const { data: org } = await publicClient
        .from("organizations")
        .select("id")
        .eq("slug", input.organizationSlug)
        .maybeSingle();
      organizationId = (org?.id as string | undefined) ?? null;
    }
  }

  const { error } = await supabase.from("donations").insert({
    donor_profile_id: user?.id ?? null,
    organization_id: input.toEfr ? null : organizationId,
    to_efr: input.toEfr,
    amount: input.amount,
    donor_email: input.email,
    message: input.message ?? null,
  });

  if (error) {
    throw new Error(error.message);
  }
}

