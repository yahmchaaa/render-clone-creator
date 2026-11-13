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
