import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { assertAdmin } from "@/lib/admin-auth";
import {
  clinicSettingsSchema,
  openingHourSchema,
  weekdaySchema,
} from "@/lib/content.schemas";
import {
  mapClinicSettings,
  mapOpeningHour,
  type PublicClinicSettings,
} from "@/lib/content.types";

export const getAdminClinicSettings = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<PublicClinicSettings> => {
    await assertAdmin(context);
    const [settingsResult, hoursResult] = await Promise.all([
      context.supabase.from("clinic_settings").select("*").eq("singleton", true).single(),
      context.supabase.from("opening_hours").select("*").order("weekday").limit(7),
    ]);
    if (settingsResult.error || !settingsResult.data || hoursResult.error) {
      throw new Error("Could not load clinic settings");
    }
    return {
      settings: mapClinicSettings(settingsResult.data),
      hours: (hoursResult.data ?? []).map(mapOpeningHour),
    };
  });

export const saveClinicSettings = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => clinicSettingsSchema.parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const { data: rows, error } = await context.supabase
      .from("clinic_settings")
      .update({
        name_ar: data.nameAr,
        name_en: data.nameEn,
        tagline_ar: data.taglineAr,
        tagline_en: data.taglineEn,
        description_ar: data.descriptionAr,
        description_en: data.descriptionEn,
        phone: data.phone,
        whatsapp: data.whatsapp,
        email: data.email,
        address_ar: data.addressAr,
        address_en: data.addressEn,
        map_url: data.mapUrl,
        instagram_url: data.instagramUrl,
        facebook_url: data.facebookUrl,
        x_url: data.xUrl,
      })
      .eq("singleton", true)
      .select("singleton");
    if (error) throw new Error("Could not save clinic settings");
    if (!rows || rows.length !== 1) throw new Error("Clinic settings not found");
    return { ok: true as const };
  });

export const saveOpeningHour = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => openingHourSchema.parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const { error } = await context.supabase.from("opening_hours").upsert(
      {
        weekday: data.weekday,
        opens_at: data.isClosed ? null : data.opensAt,
        closes_at: data.isClosed ? null : data.closesAt,
        is_closed: data.isClosed,
      },
      { onConflict: "weekday" },
    );
    if (error) throw new Error("Could not save opening hours");
    return { ok: true as const };
  });

export const deleteOpeningHour = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => weekdaySchema.parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const { data: rows, error } = await context.supabase
      .from("opening_hours")
      .delete()
      .eq("weekday", data.weekday)
      .select("id");
    if (error) throw new Error("Could not remove opening hours");
    if (!rows || rows.length !== 1) throw new Error("Opening hours not found");
    return { ok: true as const };
  });
