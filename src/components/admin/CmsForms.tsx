import { useId, useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { z } from "zod";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel } from "@/components/ui/alert-dialog";
import { useLang, type L } from "@/lib/i18n";
import { adminCmsUi as c, adminUi } from "@/lib/site";

export type CmsField = {
  name: string;
  label: L;
  type?: "text" | "textarea" | "email" | "url" | "time" | "checkbox" | "number";
  dir?: "rtl" | "ltr";
  max?: number;
  required?: boolean;
};

export function CmsEditor<T>({ title, fields, values, schema, hidden = {}, save, afterSave }: {
  title: string;
  fields: CmsField[];
  values: object;
  schema: z.ZodType<T, z.ZodTypeDef, unknown>;
  hidden?: Record<string, unknown>;
  save: (data: T) => Promise<unknown>;
  afterSave?: () => void;
}) {
  const { t } = useLang();
  const id = useId();
  const queryClient = useQueryClient();
  const [invalid, setInvalid] = useState<string[]>([]);
  const mutation = useMutation({
    mutationFn: save,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["admin", "settings"] }),
        queryClient.invalidateQueries({ queryKey: ["admin", "content"] }),
        queryClient.invalidateQueries({ queryKey: ["admin", "faqs"] }),
        queryClient.invalidateQueries({ queryKey: ["public"] }),
      ]);
      afterSave?.();
    },
  });
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;
    const form = new FormData(event.currentTarget);
    const input: Record<string, unknown> = { ...hidden };
    fields.forEach((field) => {
      const value = form.get(field.name);
      input[field.name] = field.type === "checkbox" ? value === "on" : field.type === "number" ? (value === "" ? NaN : Number(value)) : value;
    });
    const parsed = schema.safeParse(input);
    mutation.reset();
    if (!parsed.success) {
      setInvalid(parsed.error.issues.map((issue) => String(issue.path[0])));
      return;
    }
    setInvalid([]);
    mutation.mutate(parsed.data);
  }
  return (
    <form onSubmit={submit} noValidate aria-label={title} className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <h2 className="mb-5 text-xl font-semibold text-foreground">{title}</h2>
      <fieldset disabled={mutation.isPending} className="grid min-w-0 gap-4 sm:grid-cols-2">
        {fields.map((field) => {
          const value = (values as Record<string, unknown>)[field.name];
          const fieldId = `${id}-${field.name}`;
          const common = { id: fieldId, name: field.name, dir: field.dir, required: field.required,
            "aria-invalid": invalid.includes(field.name), "aria-describedby": invalid.includes(field.name) ? `${id}-error` : undefined };
          const style = "mt-2 w-full min-w-0 rounded-xl border border-input bg-background px-3 py-2 text-foreground focus:border-primary focus:outline-hidden focus:ring-2 focus:ring-primary/20";
          return <div key={field.name} className={field.type === "textarea" ? "min-w-0 sm:col-span-2" : "min-w-0"}>
            {field.type === "checkbox" ? <label className="flex items-center gap-2 text-sm font-medium text-foreground" htmlFor={fieldId}>
              <input {...common} type="checkbox" defaultChecked={value === true} />{t(field.label)}
            </label> : <>
              <label htmlFor={fieldId} className="text-sm font-medium text-foreground">{t(field.label)}</label>
              {field.type === "textarea" ? <textarea {...common} rows={3} maxLength={field.max} defaultValue={String(value ?? "")} className={style} /> :
                <input {...common} type={field.type ?? "text"} maxLength={field.type === "number" ? undefined : field.max} min={field.type === "number" ? 0 : undefined} max={field.type === "number" ? field.max : undefined} step={field.type === "number" ? 1 : undefined} defaultValue={String(value ?? "")} className={style} />}
              {(value === null || value === undefined || value === "") && !field.required && <p className="mt-1 text-xs text-muted-foreground">{t(c.notProvided)}</p>}
            </>}
          </div>;
        })}
      </fieldset>
      {invalid.length > 0 && <p id={`${id}-error`} role="alert" className="mt-4 text-sm text-destructive">{t(c.validationError)} {fields.filter((field) => invalid.includes(field.name)).map((field) => t(field.label)).join(" · ")}</p>}
      {mutation.isError && <p role="alert" className="mt-4 text-sm text-destructive">{t(c.saveError)}</p>}
      {mutation.isSuccess && <p role="status" className="mt-4 text-sm text-primary">{t(c.saved)}</p>}
      <Button type="submit" disabled={mutation.isPending} className="mt-5 rounded-full">{t(mutation.isPending ? c.saving : c.save)}</Button>
    </form>
  );
}

export function CmsDelete({ label, title, description, remove }: { label: L; title: L; description: L; remove: () => Promise<unknown> }) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();
  const mutation = useMutation({ mutationFn: remove, onSuccess: async () => {
    setOpen(false);
    await Promise.all([queryClient.invalidateQueries({ queryKey: ["admin"] }), queryClient.invalidateQueries({ queryKey: ["public"] })]);
  } });
  return <>
    <Button type="button" variant="outline" className="mt-3 rounded-full text-destructive" onClick={() => { mutation.reset(); setOpen(true); }}>{t(label)}</Button>
    <AlertDialog open={open} onOpenChange={(value) => { if (!mutation.isPending) setOpen(value); }}>
      <AlertDialogContent>
        <AlertDialogHeader><AlertDialogTitle>{t(title)}</AlertDialogTitle><AlertDialogDescription>{t(description)}</AlertDialogDescription></AlertDialogHeader>
        {mutation.isError && <p role="alert" className="text-sm text-destructive">{t(c.saveError)}</p>}
        <AlertDialogFooter><AlertDialogCancel disabled={mutation.isPending}>{t(c.cancel)}</AlertDialogCancel><Button variant="destructive" disabled={mutation.isPending} onClick={() => mutation.mutate()}>{t(mutation.isPending ? c.saving : label)}</Button></AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
    {mutation.isSuccess && <p role="status" className="mt-2 text-sm text-primary">{t(c.deleted)}</p>}
  </>;
}

export function CmsLoadState({ pending, retry }: { pending: boolean; retry: () => unknown }) {
  const { t } = useLang();
  return <div className="py-12 text-center"><p className={pending ? "text-muted-foreground" : "text-destructive"}>{t(pending ? adminUi.loading : adminUi.loadError)}</p>{!pending && <Button variant="outline" className="mt-4" onClick={() => retry()}>{t(adminUi.retry)}</Button>}</div>;
}