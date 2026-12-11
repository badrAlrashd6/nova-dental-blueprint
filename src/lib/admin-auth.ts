import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

export type AdminContext = {
  supabase: SupabaseClient<Database>;
  claims: { email?: unknown };
};

const ADMIN_EMAIL = "badralrashd6@gmail.com";

/** Server-side gate run before every admin read or write. */
export async function assertAdmin(context: AdminContext): Promise<void> {
  const claimEmail =
    typeof context.claims.email === "string" ? context.claims.email.trim().toLowerCase() : "";
  if (claimEmail !== ADMIN_EMAIL) throw new Error("Forbidden");
  const { data, error } = await context.supabase.rpc("is_nova_admin");
  if (error || data !== true) throw new Error("Forbidden");
}
