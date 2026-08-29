# neoviv — App Store Connect kit

Canonical copy lives in the downloadable kit (`/mnt/documents/app-store-connect-kit.md`).
This in-repo copy keeps the essentials versioned with the code.

- **Privacy policy:** in-app route `/privacy` — live at
  `https://render-clone-creator.lovable.app/privacy` (verified 200)
- **Support email:** `support@neoviv.app` (must be monitored before submission)
- **Categories:** Health & Fitness (primary), Reference (secondary) · Age rating 12+
- **Account deletion (guideline 5.1.1(v)):** Membership screen → Account → Delete account,
  backed by `deleteAccount` in `src/lib/account.functions.ts`
- **Icons:** `public/icons/` (1024/512/192, apple-touch-icon 180, favicon-32) ·
  master at `src/assets/neoviv-icon-master.png`
- **Launch screens:** `public/splash/launch-{1290x2796,1179x2556,1170x2532}.png`,
  plus the SSR'd inline splash in `src/routes/__root.tsx`
- **PWA:** `public/manifest.webmanifest`, theme `#0D0B08`, background `#0D0B08`
  (Dark palette: bg `#0D0B08`, surface `#1B1611`, ink `#F6F1E4`, teal `#0D9488`, coral `#E4572E`)
- **Native shell:** Capacitor (`capacitor.config.ts`, appId `app.neoviv.guide`) loads the
  published URL via `server.url`; `capacitor-shell/` is the offline fallback. On a Mac:
  `bun run cap:sync` → `bun run ios:open` → set team/version → archive → TestFlight.
  Note: Google OAuth is hidden on native (Capacitor.isNativePlatform() guard in
  src/routes/auth.tsx). Email/password with confirmation-link flow is the sign-in path.
- **Billing:** `BILLING_LIVE=false` in `src/lib/membership.ts`. When live, membership
  gates ONLY the deals tier (first-drip discount, member pricing, Drop newsletter).
  Library, profiles, drip menu, deep-dives, glossary, Droppy stay free — always.
