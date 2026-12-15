import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CmsEditor, CmsDelete, CmsLoadState, type CmsField } from "@/components/admin/CmsForms";
import { getAdminClinicSettings, saveClinicSettings, saveOpeningHour, deleteOpeningHour } from "@/lib/content.admin.functions";
import { clinicSettingsSchema, openingHourSchema } from "@/lib/content.schemas";
import { weekdayNames } from "@/lib/content.types";
import { useLang } from "@/lib/i18n";
import { adminCmsUi as c } from "@/lib/site";

const settingsFields: CmsField[] = [
  { name: "nameAr", label: c.nameAr, dir: "rtl", required: true, max: 120 },
  { name: "nameEn", label: c.nameEn, dir: "ltr", required: true, max: 120 },
  { name: "taglineAr", label: c.taglineAr, dir: "rtl", max: 240 },
  { name: "taglineEn", label: c.taglineEn, dir: "ltr", max: 240 },
  { name: "descriptionAr", label: c.descriptionAr, type: "textarea", dir: "rtl", max: 1200 },
  { name: "descriptionEn", label: c.descriptionEn, type: "textarea", dir: "ltr", max: 1200 },
  { name: "phone", label: c.phone, dir: "ltr", max: 24 },
  { name: "whatsapp", label: c.whatsapp, dir: "ltr", max: 24 },
  { name: "email", label: c.email, type: "email", dir: "ltr", max: 254 },
  { name: "addressAr", label: c.addressAr, dir: "rtl", max: 300 },
  { name: "addressEn", label: c.addressEn, dir: "ltr", max: 300 },
  { name: "mapUrl", label: c.mapUrl, type: "url", dir: "ltr", max: 500 },
  { name: "instagramUrl", label: c.instagram, type: "url", dir: "ltr", max: 500 },
  { name: "facebookUrl", label: c.facebook, type: "url", dir: "ltr", max: 500 },
  { name: "xUrl", label: c.x, type: "url", dir: "ltr", max: 500 },
];

export function ClinicSettingsEditor() {
  const { t } = useLang();
  const load = useServerFn(getAdminClinicSettings);
  const save = useServerFn(saveClinicSettings);
  const saveDay = useServerFn(saveOpeningHour);
  const removeDay = useServerFn(deleteOpeningHour);
  const query = useQuery({ queryKey: ["admin", "settings"], queryFn: () => load(), retry: false });
  if (!query.data) return <CmsLoadState pending={query.isPending} retry={() => query.refetch()} />;
  return <div className="space-y-6">
    <div><h1 className="text-3xl font-semibold text-foreground">{t(c.settingsTitle)}</h1><p className="mt-2 text-sm text-muted-foreground">{t(c.settingsDesc)}</p><p className="mt-2 text-sm text-muted-foreground">{t(c.demoSettingsNote)}</p></div>
    <CmsEditor title={t(c.profileSection)} fields={settingsFields} values={query.data.settings} schema={clinicSettingsSchema} save={(data) => save({ data })} />
    <section aria-label={t(c.hoursSection)} className="space-y-4">
      <h2 className="text-2xl font-semibold text-foreground">{t(c.hoursSection)}</h2>
      {weekdayNames.map((day, weekday) => {
        const hour = query.data.hours.find((hour) => hour.weekday === weekday);
        return <div key={weekday}>
          <CmsEditor title={t(day)} fields={[
            { name: "isClosed", label: c.closed, type: "checkbox" },
            { name: "opensAt", label: c.opensAt, type: "time", dir: "ltr" },
            { name: "closesAt", label: c.closesAt, type: "time", dir: "ltr" },
          ]} values={{ isClosed: hour?.isClosed ?? false, opensAt: hour?.opensAt?.slice(0, 5) ?? "", closesAt: hour?.closesAt?.slice(0, 5) ?? "" }} hidden={{ weekday }} schema={openingHourSchema} save={(data) => saveDay({ data })} />
          {hour && <CmsDelete label={c.removeHours} title={c.removeHoursTitle} description={c.removeHoursDesc} remove={() => removeDay({ data: { weekday } })} />}
        </div>;
      })}
    </section>
  </div>;
}