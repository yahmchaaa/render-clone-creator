# neoviv roadmap

- [ ] Personal tracker: protocols, Today, dose calendar/site rotation, inventory, progress/photos, reminders and compliance settings; retain reference screens; no payments or publishing.
- [ ] Apply corrections: all tracker features free; no website restyling/logo import, IV booking, website promotion or SMS links.

- [x] App Store publish prep (icons, splash, privacy, account deletion) — re-verify before submit
- [x] Backend persistence from BACKEND_HANDOFF.md:
  - [x] `profiles` table, created on first sign-in
  - [x] `saved_peptides` table with owner-only read/insert/delete policies
  - [x] Cloud-synced bookmarks in `useSaved()` with localStorage fallback + one-time migration on login
  - [x] Membership record ensured per user on sign-in
- [x] Daily facts newsletter: signup stored per account, 72-fact rotating library, Daily Drop card on Home + dashboard
- [x] Daily facts email newsletter: SKIPPED per user (Sep 16). Daily Drop stays in-app only.
- [x] Member dashboard on /membership: saved profiles, membership status, infusion history log
- [x] Real sign-in verified: email/password + Google enabled in Cloud auth
- [x] Peptides screen (/peptides): 40 cards from data.ts, search + category filter, FDA disclaimer top and bottom, Book a consultation button, reachable from bottom nav and Home
- [ ] Stripe billing: SKIPPED per user (Nov 13), membership stays Early Access free. When resuming: seamless Stripe (US seller), $4.99/mo with 3-day trial + $99.99 lifetime products, checkout fn, webhook, flip BILLING_LIVE, gate Droppy server-side.
- [ ] Droppy rate limiting before public launch
- Note: app is live on TestFlight, published changes reach the build directly
