import { createClient as createSupabaseClient } from "@supabase/supabase-js";

import { SUPABASE_ANON_KEY, SUPABASE_URL, isSupabaseConfigured } from "./env";

/**
 * Anonymous, cookieless Supabase client for PUBLIC reads.
 *
 * Because it doesn't touch cookies, it can run during static generation (SSG),
 * letting public pages (landing, directory, profiles, map, microsites) be
 * pre-rendered. RLS still applies: it can only read approved/public rows.
 *
 * Returns null when Supabase isn't configured, so callers can fall back to
 * bundled seed data.
 */
export function createPublicClient() {
  if (!isSupabaseConfigured) return null;
  return createSupabaseClient(SUPABASE_URL!, SUPABASE_ANON_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
