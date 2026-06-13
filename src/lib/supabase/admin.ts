import "server-only";

import { createClient } from "@supabase/supabase-js";

import { requireSupabaseEnv } from "./env";

/**
 * Service-role client — bypasses RLS. SERVER ONLY. Never import this into a
 * Client Component. Used for privileged operations like creating confirmed
 * users and writing the initial profile row during sign-up.
 */
export function createAdminClient() {
  const { url } = requireSupabaseEnv();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceKey) {
    throw new Error("SUPABASE_SERVICE_ROLE_KEY is not set.");
  }
  return createClient(url, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
