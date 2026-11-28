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

- Meet Droppy explainer (src/components/neoviv/MeetDroppy.tsx) is code-drawn SVG + browser speechSynthesis started from a tap; why: no video file, works on iPhone Safari.
- Catalog = 40 core entries in data.ts + EXTENDED_PEPTIDES in src/lib/peptides-extended.ts; statuses FDA-Approved / Clinical / RUO / Not Reviewed (cosmetic, supplement, ex-US). Why: keeps one catalog shape and core codes stable.
