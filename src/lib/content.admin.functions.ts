import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { assertAdmin } from "@/lib/admin-auth";
import {
  clinicSettingsSchema,
  openingHourSchema,
  weekdaySchema,
  contentEntrySchema,
  contentPageSchema,
  editableContentKeys,
  faqSchema,
  faqIdSchema,
} from "@/lib/content.schemas";
import {
  mapClinicSettings,
  mapOpeningHour,
  mapFaq,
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
      entries: [],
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

export const getAdminContent = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context);
    const { data, error } = await context.supabase.from("content_entries").select("*")
      .in("content_key", [...editableContentKeys]).limit(6);
    if (error) throw new Error("Could not load content");
    return (data ?? []).flatMap((row) => {
      const key = editableContentKeys.find((key) => key === row.content_key);
      return key ? [{ key, valueAr: row.value_ar, valueEn: row.value_en, updatedAt: row.updated_at }] : [];
    });
  });

export const saveContentEntry = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => contentEntrySchema.parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const { data: rows, error } = await context.supabase.from("content_entries")
      .update({ value_ar: data.valueAr, value_en: data.valueEn })
      .eq("content_key", data.key).select("content_key");
    if (error || rows?.length !== 1) throw new Error("Could not save content");
    return { ok: true as const };
  });

export const getAdminFaqs = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => contentPageSchema.parse(input ?? {}))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const { data: rows, count, error } = await context.supabase.from("faq_entries")
      .select("*", { count: "exact" }).order("sort_order").order("id")
      .range(data.page * 20, data.page * 20 + 19);
    if (error) throw new Error("Could not load FAQs");
    return { faqs: (rows ?? []).map(mapFaq), total: count ?? 0 };
  });

export const saveFaq = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => faqSchema.parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const value = { category_ar: data.categoryAr, category_en: data.categoryEn,
      question_ar: data.questionAr, question_en: data.questionEn,
      answer_ar: data.answerAr, answer_en: data.answerEn,
      is_active: data.isActive, sort_order: data.sortOrder };
    const result = data.id
      ? await context.supabase.from("faq_entries").update(value).eq("id", data.id).select("id")
      : await context.supabase.from("faq_entries").insert(value).select("id");
    if (result.error || result.data?.length !== 1) throw new Error("Could not save FAQ");
    return { ok: true as const };
  });

export const deleteFaq = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => faqIdSchema.parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const { data: rows, error } = await context.supabase.from("faq_entries").delete().eq("id", data.id).select("id");
    if (error || rows?.length !== 1) throw new Error("Could not delete FAQ");
    return { ok: true as const };
  });
