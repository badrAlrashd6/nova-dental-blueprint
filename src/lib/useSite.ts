import { usePublicSettings } from "@/lib/content.queries";
import { weekdayNames } from "@/lib/content.types";
import { site as staticSite, ui } from "@/lib/site";
import type { L } from "@/lib/i18n";

const digits = (value: string) => value.replace(/[^\d+]/g, "");

function formatTime(value: string, lang: "ar" | "en"): string {
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-SY" : "en-GB", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "UTC",
  }).format(new Date(`1970-01-01T${value}Z`));
}

/** Saved public settings with the fixed academic identity and safe link targets. */
export function useSite() {
  const { settings, hours } = usePublicSettings();
  const hoursList: { day: L; time: L }[] | null = hours.length
    ? hours.map((hour) => ({
        day: weekdayNames[hour.weekday] ?? ui.workingHours,
        time: hour.isClosed
          ? ui.closed
          : {
              ar: `${formatTime(hour.opensAt ?? "00:00:00", "ar")} – ${formatTime(hour.closesAt ?? "00:00:00", "ar")}`,
              en: `${formatTime(hour.opensAt ?? "00:00:00", "en")} – ${formatTime(hour.closesAt ?? "00:00:00", "en")}`,
            },
      }))
    : null;

  return {
    name: { ar: settings.nameAr, en: settings.nameEn } as L,
    short: staticSite.short,
    city: staticSite.city,
    currency: staticSite.currency,
    tagline:
      settings.taglineAr || settings.taglineEn
        ? ({ ar: settings.taglineAr ?? settings.taglineEn ?? "", en: settings.taglineEn ?? settings.taglineAr ?? "" } as L)
        : null,
    description:
      settings.descriptionAr || settings.descriptionEn
        ? ({
            ar: settings.descriptionAr ?? settings.descriptionEn ?? "",
            en: settings.descriptionEn ?? settings.descriptionAr ?? "",
          } as L)
        : null,
    phone: settings.phone,
    phoneHref: settings.phone ? `tel:${digits(settings.phone)}` : null,
    whatsapp: settings.whatsapp,
    whatsappHref: settings.whatsapp
      ? `https://wa.me/${digits(settings.whatsapp).replace("+", "")}`
      : null,
    email: settings.email,
    emailHref: settings.email ? `mailto:${settings.email}` : null,
    mapsHref: settings.mapUrl,
    address:
      settings.addressAr || settings.addressEn
        ? ({
            ar: settings.addressAr ?? settings.addressEn ?? "",
            en: settings.addressEn ?? settings.addressAr ?? "",
          } as L)
        : null,
    hoursList,
    social: {
      instagram: settings.instagramUrl,
      facebook: settings.facebookUrl,
      x: settings.xUrl,
    },
    pending: staticSite.pending,
  };
}
