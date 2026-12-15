import type { Database } from "@/integrations/supabase/types";
import type { L } from "@/lib/i18n";

export type ClinicSettingsRow = Database["public"]["Tables"]["clinic_settings"]["Row"];
export type OpeningHourRow = Database["public"]["Tables"]["opening_hours"]["Row"];

export type ClinicSettings = {
  nameAr: string;
  nameEn: string;
  taglineAr: string | null;
  taglineEn: string | null;
  descriptionAr: string | null;
  descriptionEn: string | null;
  phone: string | null;
  whatsapp: string | null;
  email: string | null;
  addressAr: string | null;
  addressEn: string | null;
  mapUrl: string | null;
  instagramUrl: string | null;
  facebookUrl: string | null;
  xUrl: string | null;
  updatedAt: string;
};

export type OpeningHour = {
  id: string;
  weekday: number;
  opensAt: string | null;
  closesAt: string | null;
  isClosed: boolean;
  updatedAt: string;
};

export type PublicClinicSettings = {
  settings: ClinicSettings;
  hours: OpeningHour[];
  entries: ContentEntry[];
};

export function mapClinicSettings(row: ClinicSettingsRow): ClinicSettings {
  return {
    nameAr: row.name_ar,
    nameEn: row.name_en,
    taglineAr: row.tagline_ar,
    taglineEn: row.tagline_en,
    descriptionAr: row.description_ar,
    descriptionEn: row.description_en,
    phone: row.phone,
    whatsapp: row.whatsapp,
    email: row.email,
    addressAr: row.address_ar,
    addressEn: row.address_en,
    mapUrl: row.map_url,
    instagramUrl: row.instagram_url,
    facebookUrl: row.facebook_url,
    xUrl: row.x_url,
    updatedAt: row.updated_at,
  };
}

export function mapOpeningHour(row: OpeningHourRow): OpeningHour {
  return {
    id: row.id,
    weekday: row.weekday,
    opensAt: row.opens_at,
    closesAt: row.closes_at,
    isClosed: row.is_closed,
    updatedAt: row.updated_at,
  };
}

export const weekdayNames: L[] = [
  { ar: "الأحد", en: "Sunday" },
  { ar: "الاثنين", en: "Monday" },
  { ar: "الثلاثاء", en: "Tuesday" },
  { ar: "الأربعاء", en: "Wednesday" },
  { ar: "الخميس", en: "Thursday" },
  { ar: "الجمعة", en: "Friday" },
  { ar: "السبت", en: "Saturday" },
];

export type EditableContentKey =
  | "home_hero_title"
  | "home_hero_description"
  | "about_story_one"
  | "about_story_two"
  | "home_cta_title"
  | "home_cta_description";

export type ContentEntry = {
  key: EditableContentKey;
  valueAr: string;
  valueEn: string;
  updatedAt: string;
};

export type FaqEntry = {
  id: string;
  categoryAr: string;
  categoryEn: string;
  questionAr: string;
  questionEn: string;
  answerAr: string;
  answerEn: string;
  isActive: boolean;
  sortOrder: number;
  updatedAt: string;
};

export function mapFaq(row: Database["public"]["Tables"]["faq_entries"]["Row"]): FaqEntry {
  return {
    id: row.id, categoryAr: row.category_ar, categoryEn: row.category_en,
    questionAr: row.question_ar, questionEn: row.question_en,
    answerAr: row.answer_ar, answerEn: row.answer_en,
    isActive: row.is_active, sortOrder: row.sort_order, updatedAt: row.updated_at,
  };
}
