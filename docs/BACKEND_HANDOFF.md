# neoviv — detailed build transcript + backend handoff

Audience: whoever builds/extends the backend. Everything below reflects the code as it
exists today (Aug 26, 2026), not aspirations.

---

## 0. App purpose, audience, identity

**neoviv** ("drops of life") is a mobile-first, dark-themed, plain-language **field guide to
research peptides and IV infusions**, and the educational front door to NeoViv's concierge IV
therapy service. Compliance-first: everything is educational/research framing, never medical
advice; safety banners are always visible and never gated.

- **Audience**: younger wellness/performance-curious users (recovery, energy/focus, skin/glow,
  reset/immunity) plus researchers scanning peptide basics.
- **Identity**: app name `neoviv`, iOS bundle ID `app.neoviv.guide`, marketing site
  https://neoviv.app, app published at https://render-clone-creator.lovable.app,
  support `support@neoviv.app`, privacy policy at `/privacy`, SMS lead line
  `+1 305 484 3007` (keyword `NEODROP30`).

**Core user flows**
1. Home → featured peptides / infusion pillars / "what's actually in the bag" photo card.
2. Library → 8 categories → peptide detail (`/peptide/$code`) → related glossary terms.
3. Glossary A–Z with paging; Saved (localStorage bookmarks).
4. `/infusions`: 16-drip menu with search, 2–3 drip compare sheet, 4 deep-dive guides,
   pillars, safety note, and the gated 30%-off first-drip offer.
5. `/whats-inside`: Olympia pharmacy reference — 8 IV kits + 16 ingredients with real vial
   photos, concentrations, plain-language "what it does".
6. Droppy (free AI assistant) reachable from every screen via a floating mascot FAB.
7. Auth (`/auth`) → `/membership` (early access = free today) → account deletion.

---

## 0b. Frontend stack

- **Framework**: TanStack Start v1 (React 19, Vite 7, Cloudflare Worker SSR).
- **Routing**: file-based TanStack Router (`src/routes`), per-route `head()` SEO metadata.
- **Styling**: Tailwind v4 via `src/styles.css` `@theme` tokens — dark-only warm-black
  (bg `#0D0B08`, surface `#1B1611`, ink `#F6F1E4`, teal `#0D9488`, coral `#E4572E`).
  Custom utilities: `pressable`, `animate-rise/bob/pop`. shadcn/ui + Radix primitives,
  lucide-react icons, sonner toasts.
- **State**: TanStack Query (subscription + async reads), React local state, localStorage for
  bookmarks; no Redux/Zustand.
- **Key libs**: `@ai-sdk/react` (Droppy streaming chat), `ai`/`@ai-sdk/openai` server-side,
  `react-hook-form` + `zod`, `react-markdown`, `@capacitor/core` + `@capacitor/ios`.
- **Hooks**: `src/hooks/use-paged.ts` (client-side paging), `use-mobile.tsx`.

---


## 1. Stack and runtime facts

| Thing | Reality |
| --- | --- |
| Framework | TanStack Start v1 (React 19, Vite 7), file routes in `src/routes` |
| Server code | `createServerFn` from `@tanstack/react-start`; HTTP routes under `src/routes/api/*` |
| Runtime | Cloudflare Worker (edge). No child_process, no sharp, no native addons. |
| Styling | Tailwind v4 via `src/styles.css` (`@theme`), dark-only warm-black theme |
| Backend | Lovable Cloud (Supabase): Postgres + Auth. No edge functions used. |
| AI | Lovable AI Gateway, `openai/gpt-5.6-sol`, via `src/routes/api/droppy.ts` |
| Native shell | Capacitor, appId `app.neoviv.guide`, `server.url` → published site |
| Published URL | https://render-clone-creator.lovable.app |

Client middleware: `src/start.ts` registers `attachSupabaseAuth` (functionMiddleware) plus
`errorMiddleware` and `createCsrfMiddleware` (requestMiddleware). Any protected server fn
requires that bearer attacher — do not remove it.

Server-side clients:
- browser: `supabase` from `@/integrations/supabase/client` (RLS applies)
- authed server fn: `.middleware([requireSupabaseAuth])` → `context.supabase`, `context.userId`
- privileged: `await import("@/integrations/supabase/client.server")` → `supabaseAdmin` (bypasses RLS; import inside handler only)

---

## 2. Chronological build transcript (what happened, and what it means for backend)

1. **Foundation.** Field-guide HTML mockup + build brief uploaded. Built design system,
   peptide catalog (`src/lib/data.ts`), localStorage bookmarks (`src/lib/saved.ts`), routes
   for Library / Glossary / Saved / peptide detail. Fixed a `library.$category` routing bug.
2. **"Add way more."** Library 12 → 40 peptides; glossary → 27 terms.
3. **NeoViv funnel + pagination.** Added `src/hooks/use-paged.ts` (client-side paging for
   library + glossary — no server pagination exists yet), and `/infusions` explainer.
4. **"Don't force the sell."** Promo cards removed from peptide detail pages permanently;
   Home promo moved to footer. Treat this as a product rule.
5. **Monetization pass.** $4.99/mo, 3-day trial. Enabled auth, created `public.subscriptions`
   with RLS, built `MemberGate`, `/membership`, and Droppy.
6. **Droppy.** Streaming chat at `POST /api/droppy`, system prompt built from the whole
   content catalog (`src/lib/droppy.server.ts`).
7. **Free-for-now.** `BILLING_LIVE = false` in `src/lib/membership.ts` → everyone treated
   as `active`. Gating scope narrowed permanently: membership gates ONLY the deals tier.
8. **30% first-drip offer.** `InfusionOffer.tsx` — pure outbound: `sms:+13054843007?&body=NEODROP30`
   and a link to https://neoviv.app. An `infusion_leads` table was created then **dropped**;
   lead capture deliberately lives on neoviv.app, not in this app.
9. **Fun pass.** `pressable`, `animate-rise/bob/pop` utilities.
10. **Drip menu expansion.** 16 US-market infusion types, search + compare (2–3 side by side).
11. **App Store prep.** `/privacy` route, in-app account deletion (`deleteAccount`), icon +
    splash set, PWA manifest, screenshots, `docs/APP_STORE_CONNECT.md`.
12. **Capacitor scaffold + publish.** `ios/` project generated; privacy URL live.
13. **Theme churn.** Light → Warm Sand + Coral → **dark warm-black (final)**.
14. **Olympia pharmacy vertical.** 54 product info sheets parsed into `src/lib/pharmacy.ts`
    (8 kits, 16 ingredients); `/whats-inside` screen; vial photos extracted from the PDFs,
    cut to transparency, mapped in `src/lib/vial-photos.ts`; photo card added to Home.

---

## 3. Current database state (authoritative)

Migrations applied, in order:

1. `20260824162039_*` — creates `public.subscriptions` (+ grants, RLS, `updated_at` trigger)
2. `20260824165217_*` — creates `public.infusion_leads`
3. `20260824165251_*` — `DROP TABLE public.infusion_leads`

So the **only** app table today is `public.subscriptions`:

```sql
CREATE TABLE public.subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'none',      -- none | trialing | active | past_due | canceled
  plan TEXT NOT NULL DEFAULT 'monthly',
  provider TEXT NOT NULL DEFAULT 'stripe',
  provider_customer_id TEXT,
  provider_subscription_id TEXT,
  trial_ends_at TIMESTAMPTZ,
  current_period_end TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id)
);
GRANT SELECT ON public.subscriptions TO authenticated;
GRANT ALL    ON public.subscriptions TO service_role;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read their own subscription"
  ON public.subscriptions FOR SELECT TO authenticated USING (auth.uid() = user_id);
-- trigger: update_subscriptions_updated_at → public.update_updated_at_column()
```

Notes for whoever writes the webhook: there is **no INSERT/UPDATE policy** — writes are
service-role only, by design. `UNIQUE (user_id)` makes
`upsert(..., { onConflict: 'user_id' })` the right write shape.

Since Sep 15, 2026 there are also `public.profiles` (id → auth.users, display_name,
timestamps, updated_at trigger; owner SELECT/INSERT/UPDATE policies) and
`public.saved_peptides` (PK `(user_id, code)`; owner SELECT/INSERT/DELETE policies).
`subscriptions` additionally allows an authenticated user to INSERT their own row so a
membership record exists before Stripe is wired; UPDATE remains service-role only.

Both rows are created client-side on sign-in by `useAccountBootstrap()` in `src/lib/account.ts`
(ignoreDuplicates upserts). Bookmarks: `useSaved()` in `src/lib/saved.ts` now treats
`saved_peptides` as the source of truth when signed in, keeps localStorage as an offline
mirror for signed-out users, and migrates local codes up on first sign-in.

There is no `user_roles` table and no content tables. All content is static TypeScript.

---

## 4. Entitlement logic (read this before touching billing)

`src/lib/membership.ts`:

- `BILLING_LIVE = false` → `useMembership()` short-circuits to
  `{ status: "active", isMember: true }` for everyone, signed in or not.
- When true: reads `subscriptions(status, trial_ends_at, current_period_end)` for
  `user_id = auth uid` via `maybeSingle()`, `staleTime: 60s`, queryKey `["subscription", userId]`.
- Entitled statuses: `trialing`, `active` (`ENTITLED` set).
- Status map: `loading | anonymous | free | trialing | active | past_due | canceled`.

Gating scope — **hard product rule**: membership gates only the deals tier (30% first-drip
offer, member drip pricing, the Drop newsletter). The library, full peptide profiles, drip
menu, drip deep-dives, glossary, saved, `/whats-inside`, and Droppy are always free. Safety
banners/callouts are never gated.

Pricing constants live in `src/lib/data.ts`: `MEMBERSHIP_PRICE = "$4.99"`,
`MEMBERSHIP_TRIAL_DAYS = 3`, `MEMBERSHIP_PERKS`.

---

## 5. Server surface that exists today

| File | Kind | Auth | Behavior |
| --- | --- | --- | --- |
| `src/lib/account.functions.ts` → `deleteAccount` | serverFn POST | `requireSupabaseAuth` | `supabaseAdmin.auth.admin.deleteUser(context.userId)`; subscriptions row cascades. Required by App Store 5.1.1(v). |
| `src/lib/billing.functions.ts` → `createCheckoutSession` | serverFn POST | none | **stub** — throws "Checkout isn't switched on yet". This is the Stripe seam. |
| `src/routes/api/droppy.ts` | HTTP POST route | none (public) | Streams `streamText` over Lovable AI Gateway, `openai/gpt-5.6-sol`, low reasoning effort, `sendReasoning: true`. Body `{ messages: UIMessage[] }`. Needs `LOVABLE_API_KEY`. |

Auth UI: `src/routes/auth.tsx` — email+password signup/signin plus
`lovable.auth.signInWithOAuth("google")`; `?next=/path` (same-origin only) post-login redirect.
`src/lib/auth.ts` exposes `useAuth()` (getSession + onAuthStateChange).

No `_authenticated/` route subtree exists; there is no route gate. `/membership` and
`/saved` render for anonymous users.

---

## 6. Content data model (what would move to Postgres if you ever do)

`src/lib/data.ts` (1428 lines) — the file header calls itself "the swappable seam":

- `PEPTIDES: Peptide[]` — **40** rows. `{ code, name, fullName, category, legalStatus: "RUO"|"FDA-Approved"|"Not Reviewed", whatItIs, commonlyResearchedFor: string[], researchSummary, safetyNotes: string[], relatedTerms: string[] }`. `code` is the route param (`/peptide/$code`).
- `GLOSSARY: GlossaryTerm[]` — **27** `{ term, definition }`; `relatedTerms` deep-links here.
- `CATEGORIES` — **8** strings, used by `/library/$category`.
- `FEATURED_CODES` — **8** peptide codes for Home.
- `INFUSION_TYPES: InfusionType[]` — **16** `{ slug, name, aka, category, session, inside: string[], tagline, whatItDoes, goodFor: string[] }`; categories: Recovery, Energy, Glow, Immunity, Clinical.
- `DRIP_GUIDES: DripGuide[]` — **4** `{ slug, title, minutes, teaser, sections: {heading, body}[] }`.
- Marketing constants: `NEOVIV_URL`, `SUPPORT_EMAIL = support@neoviv.app`, `INFUSION_INTRO`, `INFUSION_BENEFITS`, `INFUSION_STEPS`, `INFUSION_PILLARS` (Recovery, Energy/focus, Skin/glow, Reset/immunity), `INFUSION_SAFETY_NOTE`, `SAFETY_BANNER_TEXT`, `LAST_UPDATED`.

`src/lib/pharmacy.ts` (577 lines): `IV_KITS` (**8**, `{slug, name, tags, overview, contents[], why[{label, points[]}], yields?, precautions?}`) and `IV_INGREDIENTS` (**16**, `{slug, name, aka, group, concentration, route, what, points[], caution?}`), plus `PHARMACY_NOTE`. Slugs match `src/lib/vial-photos.ts` keys (15 photos).

Bookmarks: `src/lib/saved.ts` — localStorage key `neoviv.saved.v1`, array of peptide codes,
cross-component sync via `neoviv:saved-changed` event. Never uploaded to the server (this is
stated in `/privacy`).

---

## 7. Backend work still open, in the order it should be done

### 7.1 Stripe billing (the main one)
1. Enable Stripe (payments tool), store the secret key + webhook secret as secrets.
2. Implement `createCheckoutSession` in `src/lib/billing.functions.ts`:
   - add `.middleware([requireSupabaseAuth])`, create/reuse a customer keyed by
     `provider_customer_id`, create a subscription Checkout Session with
     `trial_period_days: 3`, price = $4.99/mo monthly-only, `success_url`/`cancel_url` on
     `window.location.origin`-derived absolute URLs, return `{ url }`.
   - keep the file a thin wrapper: helpers go in a `*.server.ts` module.
3. Webhook at `src/routes/api/public/stripe-webhook.ts` (the `/api/public/` prefix bypasses
   site auth — verify the Stripe signature with `crypto.createHmac` / the SDK before parsing):
   handle `checkout.session.completed`, `customer.subscription.{created,updated,deleted}`,
   `invoice.payment_failed`; upsert `subscriptions` on `user_id` (map Stripe status →
   `trialing|active|past_due|canceled`, set `trial_ends_at`, `current_period_end`) using
   `supabaseAdmin`. Carry `user_id` in Checkout `metadata` / `client_reference_id`.
4. Add a customer-portal server fn for cancel/update, surfaced on `/membership`.
5. Flip `BILLING_LIVE = true` only after the webhook is verified end to end. Re-check that
   flipping it does not gate library/infusion content (grep for `isMember`).

### 7.2 Migration hygiene
Every new public table needs, in this order: `CREATE TABLE` → `GRANT` → `ENABLE ROW LEVEL
SECURITY` → policies. Writes driven by webhooks stay service-role-only (no INSERT/UPDATE
policy for `authenticated`).

### 7.3 Optional / nice-to-have
- **Cloud-synced bookmarks**: `saved_peptides(user_id, code, created_at)`, PK `(user_id, code)`,
  full CRUD policies on `auth.uid() = user_id`, and make `useSaved()` fall back to
  localStorage when signed out (migrate local codes up on first login).
- **Droppy hardening**: it is currently an unauthenticated, uncapped AI endpoint on a public
  URL. Add per-IP/per-user rate limiting (a `droppy_usage` table or KV) and a max message
  count/length before public launch.
- **Lead capture** stays on neoviv.app by decision — do not re-add `infusion_leads` unless
  the owner asks.
- **Content in Postgres** only if non-engineers need to edit it; today static TS is faster
  and SSR-friendly. If you do it, mirror the interfaces in §6 one-to-one, keep `code`/`slug`
  as the public keys, and grant `SELECT` to `anon` for public reads.

### 7.4 Non-backend blockers still open
- `support@neoviv.app` must be a live monitored inbox.
- Verify Google sign-in on the production domain (Google blocks OAuth inside embedded
  webviews — magic-link/email is the fallback inside the Capacitor shell).

---

## 8. Landmines

- `BILLING_LIVE = false` masks every gating bug. Test billing with it flipped locally.
- `src/integrations/supabase/*` (`client.ts`, `client.server.ts`, `auth-middleware.ts`,
  `auth-attacher.ts`, `types.ts`, `previewAuthStorage.ts`), `.env`, and
  `supabase/config.toml` are generated — never hand-edit. Regenerate `types.ts` after
  migrations.
- Never call a `requireSupabaseAuth` server fn from a public route `loader` — prerender has
  no session and returns 401, failing the build.
- `supabaseAdmin` must be imported *inside* a handler; a top-level import in a route or
  `*.functions.ts` leaks into the client bundle.
- Files declaring `createServerFn` must contain only imports, types, and the exported
  declarations — runtime siblings get stripped by server-fn splitting and blow up at runtime.
- Worker runtime: no Node-only packages. Use the Stripe SDK's fetch-based client or raw
  `fetch` against the Stripe API.
- `process.env.*` reads belong inside handlers, not at module scope.

---

## 9. File structure (what each key file does)

```
src/
  routes/
    __root.tsx            root layout: dark shell, nav chrome, Droppy FAB, Toaster, head meta
    index.tsx             Home: featured peptides, infusion pillars, vial-photo card
    library.tsx           layout (<Outlet/>) for library subtree
    library.index.tsx     paged peptide grid + search
    library.$category.tsx category-filtered grid (8 categories)
    peptide.$code.tsx     full peptide profile, safety notes, glossary deep links
    glossary.tsx          A–Z terms, paged, anchor targets for relatedTerms
    saved.tsx             localStorage bookmarks list
    infusions.tsx         drip menu (16), search, compare sheet, deep dives, gated offer
    whats-inside.tsx      Olympia kits/ingredients reference w/ vial photos, tabs + search
    membership.tsx        pricing / early-access state / account deletion
    auth.tsx              email+password + Google OAuth, ?next= redirect
    privacy.tsx           App Store privacy policy
    api/droppy.ts         POST streaming AI chat endpoint
  lib/
    data.ts               ALL static content: 40 peptides, 27 glossary, 16 drips, 4 guides,
                          8 categories, marketing + pricing constants ("swappable seam")
    pharmacy.ts           8 IV kits + 16 ingredients from Olympia info sheets
    vial-photos.ts        slug → vial photo asset mapping (15 photos)
    membership.ts         BILLING_LIVE flag, useMembership(), ENTITLED statuses
    billing.functions.ts  createCheckoutSession — STUB, the Stripe seam
    account.functions.ts  deleteAccount (admin delete, App Store 5.1.1(v))
    auth.ts               useAuth(): getSession + onAuthStateChange
    droppy.server.ts      builds Droppy system prompt from the full catalog
    ai-gateway.server.ts  Lovable AI Gateway client (LOVABLE_API_KEY)
    saved.ts              localStorage bookmarks (neoviv.saved.v1) + change event
  components/neoviv/      DropIcon, Droppy, MemberGate, InfusionOffer, InfusionPromo,
                          PeptideRow, SafetyBanner, SafetyCallout, StatusPill, chrome
  integrations/supabase/  GENERATED — client, client.server, auth middleware/attacher, types
  start.ts                attachSupabaseAuth + error/CSRF middleware
capacitor.config.ts       iOS shell, appId app.neoviv.guide, server.url → published site
ios/                      generated Xcode project
supabase/migrations/      3 migrations (subscriptions; infusion_leads created then dropped)
docs/APP_STORE_CONNECT.md submission checklist, description, screenshots notes
```

## 10. Integrations summary

| Area | Status |
| --- | --- |
| Database + Auth | Lovable Cloud (Supabase) — Postgres, email/password + Google OAuth |
| AI/LLM | Lovable AI Gateway, `openai/gpt-5.6-sol`, streaming (`/api/droppy`) |
| Payments | Stripe **not enabled**; only a throwing stub + DB columns |
| Email | None (no transactional email, no newsletter backend — lives on neoviv.app) |
| SMS | Outbound `sms:` deep link only; no Twilio |
| Storage | None — all images are bundled repo assets |
| Analytics/monitoring | None beyond Lovable error reporting helpers |

## 11. Open items / known gaps (consolidated)

1. Stripe: checkout fn is a stub, no webhook, no portal, no INSERT/UPDATE policies exercised.
2. `BILLING_LIVE = false` masks all gating bugs — flip locally to test.
3. Droppy is public, unauthenticated, and unrate-limited (abuse/cost risk before launch).
4. Bookmarks are device-local only; no `saved_items` table or cross-device sync.
5. No route gate (`_authenticated/` subtree does not exist); `/membership` and `/saved`
   render for anonymous users.
6. No roles/profiles tables; no admin surface; content is code-only (requires a deploy to edit).
7. No server-side pagination or search — the whole catalog ships in the JS bundle.
8. `support@neoviv.app` inbox and production-domain Google OAuth verification still pending;
   Google blocks OAuth in embedded webviews, so email is the Capacitor fallback.
