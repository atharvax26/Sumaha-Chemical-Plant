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

## Sumaha architecture
- Keep the supplied TanStack Start and TanStack Router bootstrap; use authenticated TanStack server functions for Lovable Cloud persistence and never expose private plant records through public endpoints.
- Keep the typed plant service as the app data boundary, with demo data isolated from Cloud records so preview/demo mode remains usable without persisting sample data.
- Keep content screens in focused feature modules and distinct file routes with page-specific head metadata; this supports navigation and future extraction.
- Keep Cloud schema access behind row-level security and explicit grants; only connect real CRUD after authentication is available, and never permit anonymous writes to plant records.
- Keep language selection in a browser-safe React context and translate interface copy at its display points; demo preferences remain session-only to preserve the frontend-only data boundary.
