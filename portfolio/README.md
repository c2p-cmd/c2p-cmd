# Portfolio

Source for <https://c2p-cmd.github.io/c2p-cmd/>, built with [Astro](https://astro.build).

The page content is static HTML. The pixel-art desk in the side pane is a
[Remotion](https://www.remotion.dev/) scene (`src/components/desk/`) played at
12 frames a second by a React island: its display boots once per page load,
then works as the site menu and highlights the section being read. Until the
island loads, and without JavaScript, the same drawing is served as static
HTML with the menu on it.

Remotion is free for individuals and small teams; larger companies need a
licence. See <https://www.remotion.dev/license>.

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
- `src/components/DeskPane.astro`: the side pane and theme toggle.
- `src/components/desk/`: the desk drawing (`art.ts`), the 12 fps scene
  (`DeskScene.tsx`) and the player with the scroll highlight (`DeskPlayer.tsx`).
- `src/components/*.astro`: one component per page section.
- `src/layouts/Base.astro`: `<head>`, SEO tags and structured data.
- `src/styles/global.css`: design tokens and all styles.
- `src/components/Chatbot.tsx`: deprecated, not rendered.
