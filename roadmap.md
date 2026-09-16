# neoviv roadmap

- [ ] App Store publish prep (icons, splash, privacy, account deletion) — done previously, re-verify before submit
- [ ] Backend persistence from BACKEND_HANDOFF.md:
  - [ ] `profiles` table (per-user record, created on first sign-in)
  - [ ] `saved_peptides` table with full owner CRUD policies
  - [ ] Cloud-synced bookmarks in `useSaved()` with localStorage fallback + one-time migration on login
  - [ ] Subscription row ensured per user (service-role write path)
- [ ] Stripe billing (checkout fn, webhook, portal) — blocked on Stripe credentials
