import { z } from "zod";

const emptyToNull = (value: unknown) =>
  typeof value === "string" && value.trim() === "" ? null : value;

const nullableText = (max: number) =>
  z.preprocess(emptyToNull, z.string().trim().max(max).nullable());

const nullablePhone = z.preprocess(
  emptyToNull,
  z
    .string()
    .trim()
    .regex(/^\+?[0-9][0-9 ()-]{5,23}$/)
    .refine((value) => value.replace(/\D/g, "").length >= 8)
    .nullable(),
);

const nullableEmail = z.preprocess(
  emptyToNull,
  z.string().trim().max(254).email().nullable(),
);

const nullableUrl = z.preprocess(
  emptyToNull,
  z
    .string()
    .trim()
    .max(500)
    .url()
    .refine((value) => value.startsWith("https://") || value.startsWith("http://"))
    .nullable(),
);

export const clinicSettingsSchema = z.object({
  nameAr: z.string().trim().min(2).max(120),
  nameEn: z.string().trim().min(2).max(120),
  taglineAr: nullableText(240),
  taglineEn: nullableText(240),
  descriptionAr: nullableText(1200),
  descriptionEn: nullableText(1200),
  phone: nullablePhone,
  whatsapp: nullablePhone,
  email: nullableEmail,
  addressAr: nullableText(300),
  addressEn: nullableText(300),
  mapUrl: nullableUrl,
  instagramUrl: nullableUrl,
  facebookUrl: nullableUrl,
  xUrl: nullableUrl,
});

const nullableTime = z.preprocess(
  emptyToNull,
  z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/).nullable(),
);

export const openingHourSchema = z
  .object({
    weekday: z.number().int().min(0).max(6),
    opensAt: nullableTime,
    closesAt: nullableTime,
    isClosed: z.boolean(),
  })
  .superRefine((value, context) => {
    if (value.isClosed) return;
    if (!value.opensAt) {
      context.addIssue({ code: z.ZodIssueCode.custom, path: ["opensAt"], message: "required" });
    }
    if (!value.closesAt) {
      context.addIssue({ code: z.ZodIssueCode.custom, path: ["closesAt"], message: "required" });
    }
    if (value.opensAt && value.closesAt && value.opensAt === value.closesAt) {
      context.addIssue({ code: z.ZodIssueCode.custom, path: ["closesAt"], message: "same_time" });
    }
  });

export const weekdaySchema = z.object({ weekday: z.number().int().min(0).max(6) });

export type ClinicSettingsInput = z.infer<typeof clinicSettingsSchema>;
export type OpeningHourInput = z.infer<typeof openingHourSchema>;

export const editableContentKeys = [
  "home_hero_title", "home_hero_description", "about_story_one", "about_story_two",
  "home_cta_title", "home_cta_description",
] as const;
export const contentEntrySchema = z.object({
  key: z.enum(editableContentKeys),
  valueAr: z.string().trim().min(1).max(2000),
  valueEn: z.string().trim().min(1).max(2000),
});
export const faqSchema = z.object({
  id: z.string().uuid().nullable(),
  categoryAr: z.string().trim().min(1).max(120),
  categoryEn: z.string().trim().min(1).max(120),
  questionAr: z.string().trim().min(1).max(300),
  questionEn: z.string().trim().min(1).max(300),
  answerAr: z.string().trim().min(1).max(2000),
  answerEn: z.string().trim().min(1).max(2000),
  isActive: z.boolean(),
  sortOrder: z.number().int().min(0).max(9999),
});
export const faqIdSchema = z.object({ id: z.string().uuid() });
export const contentPageSchema = z.object({ page: z.number().int().min(0).max(10000).default(0) });
export type FaqInput = z.infer<typeof faqSchema>;
