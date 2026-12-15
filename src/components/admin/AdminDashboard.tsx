import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CalendarDays, LayoutDashboard, LogOut, ShieldAlert, Settings, FileText } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/site/Container";
import { checkAdminAccess } from "@/lib/booking.functions";
import { useLang } from "@/lib/i18n";
import { adminCmsUi, adminUi } from "@/lib/site";

export function AdminDashboard() {
  const { t } = useLang();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const check = useServerFn(checkAdminAccess);
  const access = useQuery({ queryKey: ["admin", "access"], queryFn: () => check(), retry: false });

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/admin/login", replace: true });
  }

  if (access.isPending) {
    return <p className="py-24 text-center text-sm text-muted-foreground">{t(adminUi.checking)}</p>;
  }
  if (access.isError || !access.data.allowed) {
    return (
      <Container className="py-24">
        <div className="mx-auto max-w-md rounded-[2rem] border border-border bg-card p-8 text-center shadow-soft">
          <ShieldAlert className="mx-auto h-10 w-10 text-destructive" aria-hidden />
          <h1 className="mt-4 text-xl font-semibold text-foreground">{t(adminUi.forbiddenTitle)}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{t(adminUi.forbiddenDesc)}</p>
          <Button variant="outline" className="mt-6 rounded-full" onClick={signOut}>
            <LogOut className="h-4 w-4" aria-hidden />
            {t(adminUi.signOut)}
          </Button>
        </div>
      </Container>
    );
  }

  const links = [
    { to: "/admin", label: adminCmsUi.navOverview, icon: LayoutDashboard, exact: true },
    { to: "/admin/bookings", label: adminCmsUi.navBookings, icon: CalendarDays, exact: false },
    { to: "/admin/settings", label: adminCmsUi.navSettings, icon: Settings, exact: false },
    { to: "/admin/content", label: adminCmsUi.navContent, icon: FileText, exact: false },
  ] as const;

  return (
    <Container className="py-10 sm:py-14">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-primary">{t(adminCmsUi.areaTitle)}</p>
          <p className="mt-1 text-sm text-muted-foreground">{t(adminUi.dashboardDesc)}</p>
        </div>
        <Button variant="outline" className="rounded-full" onClick={signOut}>
          <LogOut className="h-4 w-4" aria-hidden />
          {t(adminUi.signOut)}
        </Button>
      </div>
      <nav className="mt-7 flex gap-2 overflow-x-auto pb-2" aria-label={t(adminCmsUi.areaTitle)}>
        {links.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            activeOptions={{ exact: item.exact }}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground data-[status=active]:border-primary data-[status=active]:bg-primary data-[status=active]:text-primary-foreground"
          >
            <item.icon className="h-4 w-4" aria-hidden />
            {t(item.label)}
          </Link>
        ))}
      </nav>
      <div className="mt-8">
        <Outlet />
      </div>
    </Container>
  );
}
