import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { getPublicClinicSettings } from "@/lib/content.public.functions";

export const publicSettingsQueryOptions = queryOptions({
  queryKey: ["public", "clinic-settings"],
  queryFn: () => getPublicClinicSettings(),
  staleTime: 30_000,
});

export function usePublicSettings() {
  return useSuspenseQuery(publicSettingsQueryOptions).data;
}
