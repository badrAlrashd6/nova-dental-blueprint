# Phase 1 repair

- [x] Inspect recent edits, identity, contact placeholders, and runtime references.
- [x] Remove the unsupported contact test without adding a test framework.
- [x] Repair lint failures and verify the managed preview and local booking demonstration.
- [x] Record actual check outcomes and independent-build verification limitations.
- [ ] Independent TypeScript/standalone production verification — blocked by this environment's prohibition on manual application typechecks/builds.
- [x] Prepare the incremental repair for commit; stop before Phase 2 without publishing or changing settings.

## Phase 2 (in progress)

- [x] Lovable Cloud enabled (replaces plan to connect the external project; that project is not used)
- [x] Booking schema + strict RLS + single-admin allowlist (badralrashd6@gmail.com)
- [x] Booking form persistence via validated server function (Zod, idempotency key)
- [x] /admin/login (magic link, no signup) + protected /admin dashboard (counts, search/filter, detail, status, delete)
- [x] Verify anon insert-only, duplicates, validation, signed-out rejection
- [ ] Verify signed-in admin flows and non-admin rejection — blocked until the admin account exists
- [ ] Admin account invite — owner action: More → Users → Add user → Send invitation
- [x] Update README/AGENTS.md with what was implemented
- Phase 1 typecheck / standalone build remain deferred and unverified

## Phase 3A CMS

- [x] Finish clinic settings and opening-hours forms using existing protected actions.
- [x] Add protected bilingual content/FAQ editing and connect public pages with safe fallbacks.
- [x] Verify applied migrations, validation, unauthorized access, public pages, targeted lint, and managed preview builds.
- [x] Record outcomes and commit focused changes.
- [ ] Signed-in save/delete verification awaits the owner's admin invitation; do not change auth.
- Services/doctors CRUD deferred: existing static booking allowlists and database constraints must remain unchanged.

## Phase 4 — Owner-authorized Supabase migration

- [x] Inspect the complete source schema, security objects, storage, auth configuration, and data counts without modifying the source.
- [ ] Establish a secure owner-authorized connection to target project `zetedflpwzhwgiuzdlcj`; blocked because the supported external connector cannot attach to a project running Lovable Cloud.
- [ ] Reproduce the schema, RLS, grants, functions, triggers, and storage configuration on the empty target.
- [ ] Copy all clinic rows while preserving UUIDs and relationships; verify counts and representative public reads.
- [ ] Point the app at the target without changing publication, domains, or visibility, then verify authentication, RLS, and CRUD as far as securely possible.
- [x] Record the blocker and safe next step; no target changes, credentials, or admin accounts were created.
- Non-destructive next step: use a new Lovable project without Cloud, connect the owner's target through Settings → General → External Supabase, then migrate this code and data. Removing Cloud from this project is not an acceptable shortcut because the source must remain untouched.

## Production admin callback repair

- [x] Trace current SDK flow and production Auth redirect configuration.
- [x] Add public callback, safe fixed admin destination, and legacy callback forwarding.
- [ ] Exercise callback success/failure and signed-out route behavior; lint and inspect final diff.
- [ ] Commit the verified fix.
- [ ] Owner must allowlist the exact Vercel callback URL; no agent tool changes Redirect URLs.
- [ ] Verify Vercel deployment of the new commit; waits on an accessible Vercel connection.
