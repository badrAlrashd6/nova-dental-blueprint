import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getAdminOverview } from "@/lib/booking.functions";
import { bookingStatuses, type BookingStatus } from "@/lib/booking";
import { services } from "@/content/clinic";
import { useLang } from "@/lib/i18n";
import { adminCmsUi, adminUi } from "@/lib/site";

export function AdminOverview() {
  const { t, lang, isAr } = useLang();
  const load = useServerFn(getAdminOverview);
  const overview = useQuery({ queryKey: ["admin", "overview"], queryFn: () => load(), retry: false });
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  if (overview.isPending) {
    return <p className="py-16 text-center text-sm text-muted-foreground">{t(adminUi.loading)}</p>;
  }
  if (overview.isError) {
    return (
      <div className="py-16 text-center">
        <p className="text-sm text-destructive">{t(adminUi.loadError)}</p>
        <Button variant="outline" className="mt-4 rounded-full" onClick={() => overview.refetch()}>
          {t(adminUi.retry)}
        </Button>
      </div>
    );
  }

  const cards: { key: "total" | BookingStatus; label: string }[] = [
    { key: "total", label: t(adminUi.total) },
    ...bookingStatuses.map((status) => ({ key: status, label: t(adminUi.status[status]) })),
  ];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">{t(adminCmsUi.overviewTitle)}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{t(adminCmsUi.overviewDesc)}</p>
        </div>
        <Button asChild variant="outline" className="rounded-full">
          <Link to="/admin/bookings">
            {t(adminCmsUi.viewBookings)}
            <Arrow className="h-4 w-4" aria-hidden />
          </Link>
        </Button>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {cards.map((card) => (
          <div key={card.key} className="rounded-2xl border border-border bg-card p-4 shadow-soft">
            <p className="text-xs text-muted-foreground">{card.label}</p>
            <p className="mt-1 text-2xl font-semibold text-foreground">
              {overview.data.counts[card.key].toLocaleString(lang === "ar" ? "ar-SY" : "en-GB")}
            </p>
          </div>
        ))}
      </div>

      <section className="mt-10" aria-labelledby="recent-bookings">
        <h2 id="recent-bookings" className="text-xl font-semibold text-foreground">
          {t(adminCmsUi.recentTitle)}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">{t(adminCmsUi.recentDesc)}</p>
        {overview.data.recent.length === 0 ? (
          <p className="mt-5 rounded-2xl border border-dashed border-border py-12 text-center text-sm text-muted-foreground">
            {t(adminCmsUi.noRecent)}
          </p>
        ) : (
          <ul className="mt-5 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
            {overview.data.recent.map((booking) => (
              <li key={booking.id} className="grid gap-2 px-5 py-4 sm:grid-cols-[1.3fr_1fr_1fr_auto] sm:items-center">
                <span className="font-medium text-foreground">{booking.fullName}</span>
                <span className="text-sm text-muted-foreground">
                  {new Intl.DateTimeFormat(lang === "ar" ? "ar-SY" : "en-GB", { dateStyle: "medium" }).format(new Date(`${booking.date}T00:00:00`))}
                </span>
                <span className="text-sm text-muted-foreground">
                  {(() => {
                    const service = services.find((item) => item.slug === booking.service);
                    return service ? t(service.title) : booking.service;
                  })()}
                </span>
                <span className="text-xs font-medium text-primary">{t(adminUi.status[booking.status])}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
