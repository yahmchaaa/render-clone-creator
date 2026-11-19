# neoviv roadmap

- [x] Information-first update: library-led Home, detailed profiles, searchable/filterable favorites; retain all peptides and infusions.
- [x] Optional My Tracker tab: retain only already-built infusion history; skip unbuilt tracking features.
- [x] All features free; remove paid messaging and all booking, website promotion and SMS actions; add educational Settings disclaimer; do not publish.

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
- [x] Peptides screen (/peptides): 40 cards from data.ts, search/category/favorites filters, educational disclaimer, full-profile links; no consultation actions
- [x] Payments canceled: every feature free, no plans or paywalls.
- [x] Real auth: welcome screen, email+password, reset, verify, Apple+Google, profile, delete account, guest prompts, tracker loading fix
- [ ] Droppy rate limiting before public launch
- Note: app is live on TestFlight, published changes reach the build directly
