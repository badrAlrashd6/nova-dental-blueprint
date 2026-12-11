import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import {
  mapClinicSettings,
  mapOpeningHour,
  type PublicClinicSettings,
} from "@/lib/content.types";

export const getPublicClinicSettings = createServerFn({ method: "GET" }).handler(
  async (): Promise<PublicClinicSettings> => {
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    const url = process.env["SUPABASE_URL"];
    if (!key || !url) throw new Error("Public content is unavailable");

    const supabase = createClient<Database>(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input, init) => {
          const headers = new Headers(init?.headers);
          if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
            headers.delete("Authorization");
          }
          headers.set("apikey", key);
          return fetch(input, { ...init, headers });
        },
      },
    });

    const [settingsResult, hoursResult] = await Promise.all([
      supabase.from("clinic_settings").select("*").eq("singleton", true).single(),
      supabase.from("opening_hours").select("*").order("weekday").limit(7),
    ]);
    if (settingsResult.error || !settingsResult.data || hoursResult.error) {
      console.error("[content] settings load failed", settingsResult.error?.code, hoursResult.error?.code);
      throw new Error("Could not load clinic settings");
    }

    return {
      settings: mapClinicSettings(settingsResult.data),
      hours: (hoursResult.data ?? []).map(mapOpeningHour),
    };
  },
);
