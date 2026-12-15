import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { getPublicClinicSettings, getPublicFaqs } from "@/lib/content.public.functions";
import type { EditableContentKey } from "@/lib/content.types";
import type { L } from "@/lib/i18n";

export const publicSettingsQueryOptions = queryOptions({
  queryKey: ["public", "clinic-settings"],
  queryFn: () => getPublicClinicSettings(),
  staleTime: 30_000,
});

export function usePublicSettings() {
  return useSuspenseQuery(publicSettingsQueryOptions).data;
}

export const publicFaqQueryOptions = (page: number) => queryOptions({
  queryKey: ["public", "faqs", page],
  queryFn: () => getPublicFaqs({ data: { page } }),
  staleTime: 30_000,
});

export function useSiteContent() {
  const { entries } = usePublicSettings();
  return (key: EditableContentKey, fallback: L): L => {
    const entry = entries.find((item) => item.key === key);
    return entry ? { ar: entry.valueAr, en: entry.valueEn } : fallback;
  };
}
