import { defineConfig } from "astro/config";
import react from "@astrojs/react";

// Deployed by GitHub Pages from the repo's /docs folder at
// https://c2p-cmd.github.io/c2p-cmd/
export default defineConfig({
  site: "https://c2p-cmd.github.io",
  base: "/c2p-cmd",
  outDir: "../docs",
  // GitHub Pages (Jekyll) skips folders that start with "_", so the default
  // "_astro" asset folder would 404.
  build: { assets: "assets" },
  // Hosts the project thumbnails come from; Astro downloads and resizes
  // them during the build, so the build needs network access.
  image: { domains: ["raw.githubusercontent.com", "is1-ssl.mzstatic.com"] },
  integrations: [react()],
  vite: {
    // three.js is ~950kB minified with react-three-fiber and only loads with the controller island.
    build: { chunkSizeWarningLimit: 1000 },
  },
});
