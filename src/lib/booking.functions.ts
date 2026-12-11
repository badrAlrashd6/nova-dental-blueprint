import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { assertAdmin, type AdminContext } from "@/lib/admin-auth";
import {
  bookingSchema,
  bookingStatuses,
  invalidFields,
  type BookingStatus,
  type SubmitBookingResult,
} from "@/lib/booking";

/**
 * Public endpoint: the only way to create a booking. Visitors have no table
 * privileges, so the insert runs with the server-only client after strict
 * validation; the unique request key makes retries idempotent.
 */
export const submitBooking = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => input)
  .handler(async ({ data }): Promise<SubmitBookingResult> => {
    const parsed = bookingSchema.safeParse(data);
    if (!parsed.success)
      return { ok: false, reason: "validation", fields: invalidFields(parsed.error) };
    const v = parsed.data;

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("appointment_requests").insert({
      request_key: v.requestKey,
      full_name: v.fullName,
      phone: v.phone,
      email: v.email,
      service_slug: v.service,
      doctor_slug: v.doctor,
      preferred_date: v.date,
      preferred_time: v.time,
      note: v.note,
      locale: v.locale,
    });

    if (!error) return { ok: true, duplicate: false };
    // Same request key already stored: a double click or network retry.
    if (error.code === "23505") return { ok: true, duplicate: true };
    if (error.code === "23514" || error.code === "22023") {
      return { ok: false, reason: "validation", fields: [] };
    }
    console.error("[booking] insert failed", error.code, error.message);
    return { ok: false, reason: "server" };
  });

export type AdminBooking = {
  id: string;
  createdAt: string;
  updatedAt: string;
  date: string;
  time: string;
  service: string;
  doctor: string | null;
  fullName: string;
  phone: string;
  email: string | null;
  note: string | null;
  locale: string;
  status: BookingStatus;
};

export const checkAdminAccess = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    try {
      await assertAdmin(context);
      return { allowed: true as const };
    } catch {
      return { allowed: false as const };
    }
  });

const listSchema = z.object({
  status: z.enum(["all", ...bookingStatuses]).default("all"),
  // Only characters that cannot break the PostgREST filter syntax.
  q: z
    .string()
    .trim()
    .max(60)
    .transform((s) => s.replace(/[^\p{L}\p{N} +@.-]/gu, ""))
    .default(""),
});

export type BookingCounts = Record<BookingStatus | "total", number>;

async function readBookingCounts(sb: AdminContext["supabase"]): Promise<BookingCounts> {
  const results = await Promise.all([
    sb.from("appointment_requests").select("id", { count: "exact", head: true }),
    ...bookingStatuses.map((status) =>
      sb
        .from("appointment_requests")
        .select("id", { count: "exact", head: true })
        .eq("status", status),
    ),
  ]);
  if (results.some((result) => result.error)) throw new Error("Could not load booking counts");
  const counts: BookingCounts = { total: results[0]?.count ?? 0, pending: 0, confirmed: 0, cancelled: 0, completed: 0 };
  bookingStatuses.forEach((status, index) => {
    counts[status] = results[index + 1]?.count ?? 0;
  });
  return counts;
}

export const listBookings = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => listSchema.parse(input ?? {}))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const sb = context.supabase;

    let query = sb
      .from("appointment_requests")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(500);
    if (data.status !== "all") query = query.eq("status", data.status);
    if (data.q) {
      const like = `%${data.q}%`;
      query = query.or(`full_name.ilike.${like},phone.ilike.${like},email.ilike.${like}`);
    }
    const { data: rows, error } = await query;
    if (error) {
      console.error("[admin] list failed", error.code);
      throw new Error("Could not load bookings");
    }

    const counts = await readBookingCounts(sb);

    const bookings: AdminBooking[] = (rows ?? []).map((r) => ({
      id: r.id,
      createdAt: r.created_at,
      updatedAt: r.updated_at,
      date: r.preferred_date,
      time: r.preferred_time.slice(0, 5),
      service: r.service_slug,
      doctor: r.doctor_slug,
      fullName: r.full_name,
      phone: r.phone,
      email: r.email,
      note: r.note,
      locale: r.locale,
      status: r.status,
    }));
    return { bookings, counts };
  });

export type AdminRecentBooking = {
  id: string;
  fullName: string;
  date: string;
  time: string;
  service: string;
  status: BookingStatus;
  createdAt: string;
};

export const getAdminOverview = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context);
    const [counts, recentResult] = await Promise.all([
      readBookingCounts(context.supabase),
      context.supabase
        .from("appointment_requests")
        .select("id, full_name, preferred_date, preferred_time, service_slug, status, created_at")
        .order("created_at", { ascending: false })
        .limit(5),
    ]);
    if (recentResult.error) throw new Error("Could not load recent bookings");
    const recent: AdminRecentBooking[] = (recentResult.data ?? []).map((row) => ({
      id: row.id,
      fullName: row.full_name,
      date: row.preferred_date,
      time: row.preferred_time.slice(0, 5),
      service: row.service_slug,
      status: row.status,
      createdAt: row.created_at,
    }));
    return { counts, recent };
  });

export const updateBookingStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) =>
    z.object({ id: z.string().uuid(), status: z.enum(bookingStatuses) }).parse(input),
  )
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const { data: rows, error } = await context.supabase
      .from("appointment_requests")
      .update({ status: data.status })
      .eq("id", data.id)
      .select("id");
    if (error) throw new Error("Could not update booking");
    if (!rows || rows.length === 0) throw new Error("Booking not found");
    return { ok: true as const };
  });

export const deleteBooking = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const { data: rows, error } = await context.supabase
      .from("appointment_requests")
      .delete()
      .eq("id", data.id)
      .select("id");
    if (error) throw new Error("Could not delete booking");
    if (!rows || rows.length === 0) throw new Error("Booking not found");
    return { ok: true as const };
  });
