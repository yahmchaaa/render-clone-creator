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

## Tracker architecture
- Store personal tracker records as individually versioned rows in `tracker_entries`, scoped by authenticated owner with RLS; this avoids whole-account JSON overwrites.
- Use local-calendar schedule calculations with stable occurrence keys; inventory only subtracts compatible units and never converts IU or mL into mass.
- Keep progress photos in a private owner-folder storage bucket and display short-lived signed URLs; health records must never be public.
