import type { ClinicSettings } from "@/lib/content.types";
import { ui } from "@/lib/site";

// An unavailable CMS must not prevent access to the public demo or sign-in.
export const fallbackClinicSettings: ClinicSettings = {
  nameAr: ui.heroTitle.ar,
  nameEn: ui.heroTitle.en,
  taglineAr: null,
  taglineEn: null,
  descriptionAr: ui.heroDesc.ar,
  descriptionEn: ui.heroDesc.en,
  phone: null,
  whatsapp: null,
  email: null,
  addressAr: null,
  addressEn: null,
  mapUrl: null,
  instagramUrl: null,
  facebookUrl: null,
  xUrl: null,
  updatedAt: "",
};