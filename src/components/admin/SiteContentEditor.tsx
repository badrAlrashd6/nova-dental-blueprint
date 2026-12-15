import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CmsEditor, CmsDelete, CmsLoadState, type CmsField } from "@/components/admin/CmsForms";
import { Button } from "@/components/ui/button";
import { getAdminContent, getAdminFaqs, saveContentEntry, saveFaq, deleteFaq } from "@/lib/content.admin.functions";
import { contentEntrySchema, editableContentKeys, faqSchema } from "@/lib/content.schemas";
import type { EditableContentKey, FaqEntry } from "@/lib/content.types";
import { useLang, type L } from "@/lib/i18n";
import { adminCmsUi as c } from "@/lib/site";

const labels: Record<EditableContentKey, L> = {
  home_hero_title: c.heroTitle, home_hero_description: c.heroDescription,
  about_story_one: c.storyOne, about_story_two: c.storyTwo,
  home_cta_title: c.ctaTitle, home_cta_description: c.ctaDescription,
};
const faqFields: CmsField[] = [
  { name: "categoryAr", label: c.categoryAr, dir: "rtl", required: true, max: 120 },
  { name: "categoryEn", label: c.categoryEn, dir: "ltr", required: true, max: 120 },
  { name: "questionAr", label: c.questionAr, dir: "rtl", required: true, max: 300 },
  { name: "questionEn", label: c.questionEn, dir: "ltr", required: true, max: 300 },
  { name: "answerAr", label: c.answerAr, type: "textarea", dir: "rtl", required: true, max: 2000 },
  { name: "answerEn", label: c.answerEn, type: "textarea", dir: "ltr", required: true, max: 2000 },
  { name: "sortOrder", label: c.sortOrder, type: "number", required: true, max: 9999 },
  { name: "isActive", label: c.published, type: "checkbox" },
];

function FaqEditor({ entry, afterSave }: { entry: FaqEntry | null; afterSave?: () => void }) {
  const { t, lang } = useLang();
  const save = useServerFn(saveFaq);
  const remove = useServerFn(deleteFaq);
  return <div>
    <CmsEditor title={entry ? (lang === "ar" ? entry.questionAr : entry.questionEn) : t(c.newFaq)} fields={faqFields} values={entry ?? { sortOrder: 0, isActive: false }} hidden={{ id: entry?.id ?? null }} schema={faqSchema} save={(data) => save({ data })} afterSave={afterSave} />
    {entry && <CmsDelete label={c.deleteFaq} title={c.deleteFaqTitle} description={c.deleteFaqDesc} remove={() => remove({ data: { id: entry.id } })} />}
  </div>;
}

export function SiteContentEditor() {
  const { t } = useLang();
  const [page, setPage] = useState(0);
  const [adding, setAdding] = useState(false);
  const loadContent = useServerFn(getAdminContent);
  const loadFaqs = useServerFn(getAdminFaqs);
  const saveContent = useServerFn(saveContentEntry);
  const content = useQuery({ queryKey: ["admin", "content"], queryFn: () => loadContent(), retry: false });
  const faqs = useQuery({ queryKey: ["admin", "faqs", page], queryFn: () => loadFaqs({ data: { page } }), retry: false });
  return <div className="space-y-6">
    <div><h1 className="text-3xl font-semibold text-foreground">{t(c.contentTitle)}</h1><p className="mt-2 text-sm text-muted-foreground">{t(c.contentDesc)}</p></div>
    {!content.data ? <CmsLoadState pending={content.isPending} retry={() => content.refetch()} /> : editableContentKeys.map((key) => {
      const entry = content.data.find((entry) => entry.key === key);
      return <CmsEditor key={key} title={t(labels[key])} fields={[
        { name: "valueAr", label: c.valueAr, type: "textarea", dir: "rtl", max: 2000, required: true },
        { name: "valueEn", label: c.valueEn, type: "textarea", dir: "ltr", max: 2000, required: true },
      ]} values={entry ?? {}} hidden={{ key }} schema={contentEntrySchema} save={(data) => saveContent({ data })} />;
    })}
    <section aria-label={t(c.faqsTitle)} className="space-y-5">
      <h2 className="text-2xl font-semibold text-foreground">{t(c.faqsTitle)}</h2>
      <Button onClick={() => setAdding(!adding)} variant="outline">{t(adding ? c.cancel : c.addFaq)}</Button>
      {adding && <FaqEditor entry={null} afterSave={() => { setAdding(false); setPage(0); }} />}
      {!faqs.data ? <CmsLoadState pending={faqs.isPending} retry={() => faqs.refetch()} /> : <>
        {faqs.data.faqs.length === 0 && <p className="text-muted-foreground">{t(c.noAdminFaqs)}</p>}
        {faqs.data.faqs.map((entry) => <FaqEditor key={entry.id} entry={entry} />)}
        {(page > 0 || faqs.data.total > 20) && <div className="flex gap-3"><Button variant="outline" disabled={page === 0} onClick={() => setPage(page - 1)}>{t(c.previous)}</Button><Button variant="outline" disabled={(page + 1) * 20 >= faqs.data.total} onClick={() => setPage(page + 1)}>{t(c.next)}</Button></div>}
      </>}
    </section>
  </div>;
}