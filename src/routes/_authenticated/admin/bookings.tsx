import { createFileRoute } from "@tanstack/react-router";
import { BookingManager } from "@/components/admin/BookingManager";

export const Route = createFileRoute("/_authenticated/admin/bookings")({
  head: () => ({
    meta: [
      { title: "طلبات المواعيد | إدارة نوفا — Booking requests" },
      { name: "description", content: "Private demo appointment request management." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Booking requests | Nova Dental Clinic" },
      { property: "og:description", content: "Private appointment request management for an academic demo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: BookingManager,
});
