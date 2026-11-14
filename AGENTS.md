<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Site content (nav links, services, pillars, process, values) lives in `src/content/site.ts`; pages read from it so copy changes happen in one place.
- Next.js App Router pages live in `src/app/`; keep route pages as Server Components and isolate browser interactions in small Client Components.
- Shared marketing sections live in `src/components/site/`; every marketing page starts with a dark hero because the floating header is fixed over it.
- Export page-specific metadata from each route. Use `next/link` for internal navigation and `next/image` for content images.
- Preserve semantic headings, visible keyboard focus, form labels, and reduced-motion preferences.
- The calligraphy texture is a CSS mask (`pattern-calligraphy` utility) colored via `text-*`, so it can be tinted with any token.
- Don't name custom utilities `text-*` (tailwind-merge drops them next to text-size classes); headings use `heading-display`.
