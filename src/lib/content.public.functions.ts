import { createServerFn } from "@tanstack/react-start";
import { createPublicContentClient } from "@/lib/content.server";
import { fallbackClinicSettings } from "@/lib/content.defaults";
import { contentPageSchema, editableContentKeys } from "@/lib/content.schemas";
import {
  mapClinicSettings,
  mapOpeningHour,
  mapFaq,
  type PublicClinicSettings,
} from "@/lib/content.types";

export const getPublicClinicSettings = createServerFn({ method: "GET" }).handler(
  async (): Promise<PublicClinicSettings> => {
    try {
    const supabase = createPublicContentClient();
    const [settingsResult, hoursResult, entriesResult] = await Promise.all([
      supabase.from("clinic_settings").select("*").eq("singleton", true).single(),
      supabase.from("opening_hours").select("*").order("weekday").limit(7),
      supabase.from("content_entries").select("*").in("content_key", [...editableContentKeys]).limit(6),
    ]);
    if (settingsResult.error || hoursResult.error || entriesResult.error) {
      console.error("[content] public load failed", settingsResult.error?.code, hoursResult.error?.code, entriesResult.error?.code);
    }
    return {
      settings: settingsResult.data ? mapClinicSettings(settingsResult.data) : fallbackClinicSettings,
      hours: (hoursResult.data ?? []).map(mapOpeningHour),
      entries: (entriesResult.data ?? []).flatMap((row) => {
        const key = editableContentKeys.find((key) => key === row.content_key);
        return key ? [{ key, valueAr: row.value_ar, valueEn: row.value_en, updatedAt: row.updated_at }] : [];
      }),
    };
    } catch {
      console.error("[content] public content unavailable; using demo fallback");
      return { settings: fallbackClinicSettings, hours: [], entries: [] };
    }
  },
);

export const getPublicFaqs = createServerFn({ method: "GET" })
  .inputValidator((input: unknown) => contentPageSchema.parse(input ?? {}))
  .handler(async ({ data }) => {
    try {
      const { data: rows, count, error } = await createPublicContentClient()
        .from("faq_entries").select("*", { count: "exact" }).eq("is_active", true)
        .order("sort_order").order("id").range(data.page * 20, data.page * 20 + 19);
      if (error) throw new Error("Could not load FAQs");
      return { faqs: (rows ?? []).map(mapFaq), total: count ?? 0 };
    } catch {
      console.error("[content] FAQs unavailable; using demo fallback");
      return { faqs: null, total: 0 };
    }
  });
