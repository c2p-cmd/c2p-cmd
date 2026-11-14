# Portfolio

Source for <https://c2p-cmd.github.io/c2p-cmd/>, built with [Astro](https://astro.build).

The page is static HTML. The only client-side JavaScript is the 3D controller
(`src/components/controller/`), a React island that loads three.js on its own.

## Commands

Run these from this folder.

| Command        | What it does                                              |
| -------------- | --------------------------------------------------------- |
| `pnpm dev`     | Dev server at `http://localhost:4321/c2p-cmd/`            |
| `pnpm build`   | Type-checks, then builds the site into `../docs`          |
| `pnpm preview` | Serves the built site locally                             |
| `pnpm lint`    | ESLint over `.ts`, `.tsx` and `.astro` files              |

GitHub Pages serves the `../docs` folder, so commit it after `pnpm build`.

## Where things live

- `src/data/site.ts`: all the content (work, education, projects, research).
- `src/components/*.astro`: one component per page section.
- `src/layouts/Base.astro`: `<head>`, SEO tags and structured data.
- `src/styles/global.css`: design tokens and all styles.
- `src/components/Chatbot.tsx`: deprecated, not rendered.
