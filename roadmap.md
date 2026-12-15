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
- [ ] Finish clinic settings and opening-hours forms using existing protected actions.
- [ ] Add protected bilingual content/FAQ editing and connect public pages with safe fallbacks.
- [ ] Verify migration, validation, unauthorized access, public pages, lint, and available typecheck.
- [ ] Record outcomes and commit focused changes.
- [ ] Signed-in save/delete verification awaits the owner's admin invitation; do not change auth.
- Services/doctors CRUD deferred: existing static booking allowlists and database constraints must remain unchanged.
