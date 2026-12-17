import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Section } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import {
  callbackSearch,
  completeAdminCallback,
  type AdminCallbackResult,
} from "@/lib/admin-callback";
import { useLang } from "@/lib/i18n";
import { adminUi } from "@/lib/site";

export const Route = createFileRoute("/admin_/callback")({
  ssr: false,
  validateSearch: callbackSearch,
  head: () => ({
    meta: [
      { title: "Admin sign-in callback | Nova Dental Clinic" },
      {
        name: "description",
        content: "Complete private administrator sign-in for the Nova academic demo.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { name: "referrer", content: "no-referrer" },
    ],
  }),
  component: AdminCallbackPage,
});

function AdminCallbackPage() {
  const { t } = useLang();
  const navigate = useNavigate();
  const [failed, setFailed] = useState(false);
  const completion = useRef<Promise<AdminCallbackResult> | null>(null);

  useEffect(() => {
    let active = true;
    // Reuse the promise across effect replays: a one-time token must not be consumed twice.
    completion.current ??= completeAdminCallback(supabase.auth, window.location.href);
    void completion.current.then((result) => {
      if (!active) return;
      // Remove credentials from the address and history on success AND failure.
      window.history.replaceState(window.history.state, "", "/admin/callback");
      if (result.ok) void navigate({ to: result.to, replace: true });
      else setFailed(true);
    });
    return () => {
      active = false;
    };
  }, [navigate]);

  return (
    <Section className="py-20">
      <div className="mx-auto max-w-md rounded-[2rem] border border-border bg-card p-8 shadow-elevated sm:p-10">
        <h1 className="text-2xl font-semibold text-foreground">{t(adminUi.loginTitle)}</h1>
        <p role={failed ? "alert" : "status"} className="mt-4 text-sm text-muted-foreground">
          {t(failed ? adminUi.callbackError : adminUi.completingSignIn)}
        </p>
        {failed && (
          <Button asChild variant="outline" className="mt-6 rounded-full">
            <Link to="/admin/login">{t(adminUi.requestNewLink)}</Link>
          </Button>
        )}
      </div>
    </Section>
  );
}
