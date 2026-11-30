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
- Landing page sections live in src/components/cybernex/ and are composed in src/routes/index.tsx; in-page nav uses hash anchors because it is a single landing page by design.
- Colors (cyan, violet, glass, gradients, glows) are tokens/utilities in src/styles.css; components never hard-code colors.
- Animations use framer-motion inside MotionConfig reducedMotion="user" plus a CSS reduced-motion override, so motion-sensitive visitors get a static page.
- Section navigation uses the landing page's shared click handler, document scroll offset, and focusable targets; explicit scrolling avoids router hash resets and maintains fixed-navbar clearance and keyboard focus.
- Serve responsive WebP renditions of the existing source photos, preloading only the hero; this reduces transfer size without replacing the artwork.
