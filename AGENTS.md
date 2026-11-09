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
- Keep the supplied TanStack Start and TanStack Router bootstrap; frontend behavior uses only browser-safe modules, with no new server functions or integrations. This preserves the supported platform while isolating future static deployment work.
- Store plant demonstration data in a shared in-memory provider and typed frontend service module; all pages read the same records so relationships and totals remain coherent.
- Keep content screens in focused feature modules and distinct file routes with page-specific head metadata; this supports navigation and future extraction.
- Use the separate API base URL and mock-mode environment settings in the service layer, never secrets or direct page-level backend URLs; real connected CRUD remains intentionally disabled until backend integration.
- Keep language selection in a browser-safe React context and translate interface copy at its display points; demo preferences remain session-only to preserve the frontend-only data boundary.
