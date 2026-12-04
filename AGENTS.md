<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Reference architecture
- Keep the existing catalog as the single source of peptide identity; supplemental profile facts are keyed by catalog code and explicitly label unavailable evidence.
- Reuse the existing owner-scoped infusion history in one optional My Tracker tab; the unused tracker storage is reserved, not populated by the app.
- Auth state comes from the single shared store in src/lib/auth.ts (one listener, forced resolve after 1.5s); never call getSession per component, it stalled screens on "Loading account".
- Account deletion server fn must delete every per-user table before the auth user; add new user tables to it.
- Peptide art: one vial photo per peptide (src/assets/vials/<code lowercase>.webp) via peptideImage(); category tiles use group-<slug>.webp via categoryImage().

- Meet Droppy uses tap-start HTML audio from public assets; captions/scenes derive only from currentTime and supplied cue timings, without playback timers; why: reliable iOS playback and bounded rendering work.
- Peptide collection and category lists use bounded 12-profile pages with lazy, async images; why: previous cards are unmounted to limit mobile memory rather than accumulating the entire catalog.
- Library cards receive bookmark state/actions from one parent hook, never a per-card subscription; why: prevent duplicate cloud reads and listeners for each rendered profile.
- On mobile/coarse-pointer devices, glass surfaces use opaque tokens without backdrop filters or fixed backgrounds; why: avoid Safari's costly offscreen compositing while retaining the desktop design.
- Catalog = 40 core entries in data.ts + EXTENDED_PEPTIDES in src/lib/peptides-extended.ts; statuses FDA-Approved / Clinical / RUO / Not Reviewed (cosmetic, supplement, ex-US). Why: keeps one catalog shape and core codes stable.
- Sitewide share image is public/og-image.png (1200x630) set in __root head; public/sitemap.xml lists public routes + every peptide code, regenerate when the catalog changes. Why: one default preview for every shared link.
- Native integrations go through src/lib/native.ts and must check Capacitor.isNativePlatform(), with web sharing or no-op fallbacks; why: the same SSR site runs in browsers and the Capacitor shell.
