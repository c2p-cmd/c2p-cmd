# Portfolio

Source for <https://c2p-cmd.github.io/c2p-cmd/>, built with [Astro](https://astro.build).

The page is static HTML. The pixel-art desk in the side pane is an inline SVG
with CSS on top; its display boots once per page load, then works as the site
menu. The only client-side JavaScript is a small script in
`src/components/DeskPane.astro` for the theme toggle and for highlighting the
current section on the display as the page scrolls.

## Commands

Run these from this folder.

| Command        | What it does                                              |
| -------------- | --------------------------------------------------------- |
| `pnpm dev`     | Dev server at `http://localhost:4321/c2p-cmd/`            |
| `pnpm build`   | Type-checks, then builds the site into `../docs`          |
| `pnpm preview` | Serves the built site locally                             |
| `pnpm lint`    | ESLint over `.ts`, `.tsx` and `.astro` files              |

GitHub Pages serves the `../docs` folder, so commit it after `pnpm build`.
The build downloads the project thumbnails, so it needs network access.

## Where things live

- `src/data/site.ts`: all the content (menu, work, education, projects, research).
- `src/components/DeskPane.astro`: the pixel-art desk, boot screen and menu.
- `src/components/*.astro`: one component per page section.
- `src/layouts/Base.astro`: `<head>`, SEO tags and structured data.
- `src/styles/global.css`: design tokens and all styles.
- `src/components/Chatbot.tsx`: deprecated, not rendered. It is the only reason
  React is still installed.
