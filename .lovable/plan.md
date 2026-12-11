# Phase 3 — Bilingual admin CMS

## Verified starting point

- `/admin` is one protected route. `AdminDashboard.tsx` combines the admin check, booking counts, search/filter, details, status changes and confirmed deletion; there is no separate overview or CMS navigation.
- Public services, doctors, FAQs and other demo content come from static exports in `src/content/clinic.ts`. Navigation, footer, contact, booking and CTA components read static values from `src/lib/site.ts` and `src/config/contact.ts`.
- The Cloud database currently has only `public.appointment_requests`, with RLS enabled. Its policies allow only the confirmed, allowlisted admin to read, update or delete; visitors have no table grants. Service and doctor slugs are hard-coded in both Zod and database CHECK constraints.
- The existing `_authenticated` layout and `assertAdmin` pattern will be retained. No authentication, invitation, environment, publication or external-integration work is included.

## Delivery strategy

Implement **Slice 3A first and verify it before continuing**. It provides a useful settings release without risking booking compatibility. Slices 3B and 3C then complete the requested CMS incrementally.

### Slice 3A — Admin foundation, overview and clinic settings

- Turn `/admin` into a bilingual admin shell with accessible navigation and an `<Outlet />`; preserve the existing signed-in gate and server-side admin check.
- Add `/admin` overview: exact total/status counts, five recent requests, links to booking management, and loading/empty/error/retry states. Move the current booking list and detail tools to `/admin/bookings` without changing their security rules.
- Add `/admin/settings` for bilingual name, tagline and description; nullable phone, WhatsApp, email, bilingual address, map URL and social links; and optional opening hours.
- Normalize blank contact fields to `NULL`. Seed no contact values or hours, so every missing value continues to display the existing “to be announced” label and unsafe/empty links remain hidden.
- Load saved settings into the shared public shell and contact/booking/CTA surfaces through a public server function and TanStack Query. Keep the academic disclosure outside editable content so it cannot be removed accidentally.

### Slice 3B — Services and doctors/team

- Add `/admin/services` and `/admin/doctors` with create, edit, activate/deactivate and accessible up/down reordering. Include bilingual fields, existing demo benefit/certificate lists, feature flags and fixed asset keys for existing local images/icons.
- New entries start inactive. Active entries are public and available to booking; inactive entries disappear from public catalog/booking queries but remain visible to admin.
- Make slugs immutable after creation and offer no service/doctor deletion. Existing appointments therefore retain valid references and admin labels.
- Preserve prominent fictional/demo labels beside every public service, doctor, credential, duration and outcome-related field. Admin field help must state that entries remain fictional demonstrations, not verified claims.

### Slice 3C — Limited content controls and FAQs

- Add `/admin/content` for a fixed allowlist of existing copy only: homepage hero title/description, two About story paragraphs, and final CTA title/description.
- Manage bilingual FAQs with category, question, answer, activation and reordering. Seed the current eight FAQs unchanged.
- Do not build a generic page builder or make statistics, testimonials, medical disclosures, contact-pending labels or academic/authorship text editable.

## Technical design

### Proposed database objects

All tables use UUID IDs unless noted, `created_at`/`updated_at` timestamps where mutable, positive `sort_order`, text-length checks, and a shared `touch_updated_at()` trigger.

- `clinic_settings`: singleton boolean key; required `name_ar`/`name_en`; nullable bilingual tagline/description and address; nullable phone, WhatsApp, email, map URL and three social URLs.
- `opening_hours`: `weekday` (0–6, unique), nullable `opens_at`/`closes_at`, `is_closed`; constraints require either closed or a valid opening/closing pair. No rows initially means hours were not provided.
- `services`: unique immutable `slug`, required bilingual title/description, nullable bilingual duration/recovery/alt text, `image_key`, `icon_key`, `is_featured`, `is_active`, `sort_order`.
- `service_benefits`: `service_id` FK, bilingual text, `sort_order`; index `(service_id, sort_order)`.
- `doctors`: unique immutable `slug`, required bilingual name/specialty, nullable bilingual experience/education/languages/bio, `image_key`, `is_active`, `sort_order`.
- `doctor_certificates`: `doctor_id` FK, bilingual text, `sort_order`; index `(doctor_id, sort_order)`.
- `content_entries`: fixed text key as primary key, required bilingual value, timestamps. Only the allowlisted keys above are seeded/editable.
- `faq_entries`: bilingual category/question/answer, `is_active`, `sort_order`; index `(is_active, sort_order)`.
- Add catalog indexes on `(is_active, sort_order)`. Unique slug constraints supply the lookup indexes.

### Grants and RLS

- Enable RLS on every new table and place all `GRANT` statements in the same migration as each `CREATE TABLE`.
- Public content tables: `SELECT TO anon`; `service_role` receives `ALL`. Authenticated grants are limited to required admin actions: settings/content update only; hours and FAQs CRUD; services/doctors select/insert/update but no delete; benefit/certificate CRUD.
- Use a `FOR SELECT TO anon` policy containing only the public condition. Use one `FOR SELECT TO authenticated` policy combining `(select public.is_nova_admin()) OR <public condition>` so admins see inactive rows without duplicate permissive policies.
- Settings and selected content entries are wholly public; catalog/FAQ public conditions require `is_active = true`. Benefit/certificate reads additionally require an active parent.
- Every admin insert/update/delete policy is `TO authenticated` and checks `(select public.is_nova_admin())`. Booking grants and policies remain unchanged.
- Reordering uses transactional `reorder_services`, `reorder_doctors` and `reorder_faqs` database functions that internally require `is_nova_admin()`; revoke execution from public/anon and grant only to authenticated/service_role.

### Server functions and validation

- New `content.public.functions.ts`: publishable-key, server-only public reads for settings/hours/content, active services/doctors/FAQs and the active booking catalog. Use bounded, ordered queries and never import the privileged client.
- New `content.admin.functions.ts`: authenticated admin reads plus validated save/create/edit/activate/reorder/delete-hour/delete-FAQ/benefit/certificate actions. Every function uses `requireSupabaseAuth`, the shared `assertAdmin`, and the user-scoped client so RLS remains effective.
- Extract the existing admin assertion from `booking.functions.ts` into `admin-auth.ts` and reuse it unchanged in both admin modules.
- New `content.schemas.ts`: strict Zod schemas, blank-to-null normalization, bilingual length limits, immutable slug rules, HTTP(S)-only URL validation, email/phone validation, fixed content keys and image/icon allowlists.
- New `content.queries.ts`: shared query options. Public route loaders use `ensureQueryData`; components use `useSuspenseQuery`, with the root provider structure adjusted so navigation/footer also consume the same cached settings.

### Application files

- Refactor `src/components/admin/AdminDashboard.tsx` into focused shell, overview and booking components; add `ClinicSettingsForm.tsx`, `ServiceManager.tsx`, `DoctorManager.tsx` and `ContentEditor.tsx` under `components/admin`.
- Change `_authenticated/admin.tsx` into the admin layout; add `admin/index.tsx`, `admin/bookings.tsx`, `admin/settings.tsx`, `admin/services.tsx`, `admin/doctors.tsx` and `admin/content.tsx`, each with bilingual noindex metadata.
- Update `routes/__root.tsx`, `index.tsx`, `about.tsx`, `services.tsx`, `doctors.tsx`, `faq.tsx`, `contact.tsx` and `book.tsx` to consume saved content while preserving existing route metadata and disclosure.
- Update shared consumers: `Logo.tsx`, `SiteNav.tsx`, `SiteFooter.tsx`, `CTASection.tsx`, `ContactValue.tsx`, `ServicesPreview.tsx` and `DoctorsPreview.tsx`. Add `content-assets.ts` to map fixed database asset keys to bundled images/icons.
- Reduce `content/clinic.ts` to content that intentionally remains static; retire `config/contact.ts` only after all imports are migrated. Keep non-editable UI labels in `lib/site.ts` and add all new admin labels there.
- Update `README.md`, `AGENTS.md` and `roadmap.md` after implementation with actual behavior and checks; Phase 1 typecheck/standalone build remain deferred and unverified.

## Migration and booking compatibility

1. Slice 3A seeds the singleton identity/copy from existing Nova values, selected content from current UI copy, and leaves every contact field `NULL` and opening hours empty.
2. Slice 3B inserts every current fictional service/doctor, benefit and certificate with stable existing slugs and deterministic ordering. No replacement facts or credentials are introduced.
3. Backfill/verify the catalog before altering booking rules. Replace the two hard-coded appointment service/doctor CHECK constraints with foreign keys to unique catalog slugs, and extend the existing booking insert trigger to require active referenced entries for new requests.
4. Refactor `bookingSchema` to validate slug shape and all existing field/date/time rules statically, then validate the submitted service/doctor against active database rows inside `submitBooking`. The browser receives the same active catalog for its selects.
5. Deactivation affects only future bookings; old booking rows and admin displays remain readable. Existing request-key idempotency, date rules, time-slot allowlist and anonymous booking-table denial remain intact.
6. Apply each slice with the managed migration tool, verify the resulting database objects, then wire the UI. Never seed content from a browser or server function.

## Verification and limits

- Check managed preview output and run only checks permitted by the environment; do not claim manual typecheck or standalone production build success without an actual successful run.
- Exercise Arabic/English, RTL/LTR, mobile layouts, keyboard forms, validation, empty/loading/error/success states and destructive confirmations.
- Verify public reads expose only active/public rows; anonymous and non-admin mutations fail; every admin function rejects missing/non-admin identity; inactive services/doctors cannot be booked; existing bookings survive deactivation; duplicate booking keys still store once.
- Use only fictional test data and clean it up through permitted tooling. If no usable admin session is available, report signed-in browser checks as blocked rather than simulated.

**Assumptions:** no separate draft/version workflow in this release; edits to active content go live immediately, while new catalog/FAQ entries start inactive. No image uploads, service/doctor deletion, real contact details or owner decisions are required for Slice 3A.
