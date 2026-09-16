# neoviv roadmap

- [x] App Store publish prep (icons, splash, privacy, account deletion) — re-verify before submit
- [x] Backend persistence from BACKEND_HANDOFF.md:
  - [x] `profiles` table, created on first sign-in
  - [x] `saved_peptides` table with owner-only read/insert/delete policies
  - [x] Cloud-synced bookmarks in `useSaved()` with localStorage fallback + one-time migration on login
  - [x] Membership record ensured per user on sign-in
- [ ] Stripe billing (checkout fn, webhook, portal) — blocked on Stripe credentials
- [ ] Droppy rate limiting before public launch
- [x] Daily facts newsletter: signup stored per account, 72-fact rotating library, Daily Drop card on Home + dashboard
- [ ] Daily facts EMAIL delivery: needs a verified sender domain for neoviv.app, then branded template + daily send job
- [x] Member dashboard on /membership: saved profiles, membership status, infusion history log
- [x] Real sign-in verified: email/password + Google enabled in Cloud auth
- Note: app is live on TestFlight, published changes reach the build directly
