# neoviv roadmap

- [x] Replace Droppy narration with tap-start recorded audio and supplied caption timings; clean up playback on navigation/backgrounding.
- [x] Bound peptide grids with pagination, keep images lazy/async, and remove mobile backdrop compositing overhead.
- [x] Verify audio, pagination, filters and layouts at 390px; report physical iPhone Safari verification limits.

- [x] Information-first update: library-led Home, detailed profiles, searchable/filterable favorites; retain all peptides and infusions.
- [x] Optional My Tracker tab: retain only already-built infusion history; skip unbuilt tracking features.
- [x] All features free; remove paid messaging and SMS actions; keep only the user-approved low-key booking card; add educational Settings disclaimer; do not publish.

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
- [x] Peptides screen (/peptides): 40 cards from data.ts, search/category/favorites filters, educational disclaimer and full-profile links
- [x] Payments canceled: every feature free, no plans or paywalls.
- [x] Real auth: welcome screen, email+password, reset, verify, Apple+Google, profile, delete account, guest prompts, tracker loading fix
- [ ] Droppy rate limiting before public launch
- [x] Premium navy/teal visual system: typography, glass surfaces, responsive shells, navigation, controls and motion
- [x] Premium landing hero and clear Start here flow without changing authentication behavior
- [x] Polish peptide library cards, search, filters and profiles; add the requested low-key Neoviv booking card
- [x] Polish infusion/drip views and replace stacked promotions with one low-key Neoviv booking card
- [x] Verify all routes at phone and desktop sizes, test existing rules, review build logs; do not publish
- Note: app is live on TestFlight, published changes reach the build directly

## Native iOS features

- [x] Add Capacitor 8 Local Notifications, Share, and Haptics dependencies and web-safe helpers.
- [x] Add native-only infusion reminder scheduling, pending-reminder list, and cancellation to My Tracker.
- [x] Add native/web sharing to peptide profiles and expanded IV drip details.
- [x] Add light haptics to bookmark toggles and bottom navigation.
- [x] Test helper behavior, signed-in tracker persistence, sharing, and mobile web fallbacks.
