import { createFileRoute } from "@tanstack/react-router";
import { AdminOverview } from "@/components/admin/AdminOverview";

export const Route = createFileRoute("/_authenticated/admin/")({
  head: () => ({
    meta: [
      { title: "نظرة عامة | إدارة نوفا — Admin overview" },
      { name: "description", content: "Private overview for the Nova academic demonstration." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Admin overview | Nova Dental Clinic" },
      { property: "og:description", content: "Private administrator overview for an academic demo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminOverview,
});
