import { createFileRoute } from "@tanstack/react-router";
import { ClinicSettingsEditor } from "@/components/admin/ClinicSettingsEditor";

export const Route = createFileRoute("/_authenticated/admin/settings")({
  head: () => ({ meta: [
    { title: "بيانات العيادة | Nova — Clinic settings" },
    { name: "description", content: "Private clinic settings for the Nova academic demonstration." },
    { name: "robots", content: "noindex, nofollow" },
    { property: "og:title", content: "Clinic settings | Nova Dental Clinic" },
    { property: "og:description", content: "Private bilingual settings for an academic demo." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: ClinicSettingsEditor,
});