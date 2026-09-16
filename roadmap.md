# neoviv roadmap

- [x] App Store publish prep (icons, splash, privacy, account deletion) — re-verify before submit
- [x] Backend persistence from BACKEND_HANDOFF.md:
  - [x] `profiles` table, created on first sign-in
  - [x] `saved_peptides` table with owner-only read/insert/delete policies
  - [x] Cloud-synced bookmarks in `useSaved()` with localStorage fallback + one-time migration on login
  - [x] Membership record ensured per user on sign-in
- [ ] Stripe billing (checkout fn, webhook, portal) — blocked on Stripe credentials
- [ ] Droppy rate limiting before public launch
- [ ] Daily facts newsletter: signup table, fact library, daily send job (blocked on verified email sender domain for neoviv.app)
- [ ] Member dashboard on /membership: saved profiles, membership status, past infusion history
- [x] Real sign-in verified: email/password + Google enabled in Cloud auth
- Note: app is live on TestFlight, published changes reach the build directly
