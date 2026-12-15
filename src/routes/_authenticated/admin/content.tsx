import { createFileRoute } from "@tanstack/react-router";
import { SiteContentEditor } from "@/components/admin/SiteContentEditor";

export const Route = createFileRoute("/_authenticated/admin/content")({
  head: () => ({ meta: [
    { title: "المحتوى والأسئلة | Nova — Content & FAQs" },
    { name: "description", content: "Private content editing for the Nova academic demonstration." },
    { name: "robots", content: "noindex, nofollow" },
    { property: "og:title", content: "Content & FAQs | Nova Dental Clinic" },
    { property: "og:description", content: "Private bilingual content editing for an academic demo." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: SiteContentEditor,
});