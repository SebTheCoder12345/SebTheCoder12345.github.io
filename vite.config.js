import { copyFileSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import POSTS from "./src/posts.js";

// GitHub Pages only knows real files, so opening /about directly would give its 404 page.
// Shipping a copy of index.html as 404.html lets the app load and show the right page anyway.
// Each article also gets a real file with its own title, so shared links show a proper preview.
let outDir = "dist";
const spaFallback = {
  name: "spa-404-fallback",
  apply: "build",
  configResolved(config) {
    outDir = config.build.outDir;
  },
  closeBundle() {
    copyFileSync(join(outDir, "index.html"), join(outDir, "404.html"));
    const page = readFileSync(join(outDir, "index.html"), "utf8");
    const esc = (t) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
    for (const post of POSTS) {
      const html = page
        .replace(/<title>.*?<\/title>/, () => `<title>${esc(post.title)} – Sébastien</title>`)
        .replace(/(name="description" content=")[^"]*/, (_, a) => a + esc(post.description))
        .replace(/(property="og:type" content=")[^"]*/, (_, a) => a + "article")
        .replace(/(property="og:url" content="[^"]*)/, (_, a) => a + post.slug)
        .replace(/(property="og:title" content=")[^"]*/, (_, a) => a + esc(post.title))
        .replace(/(property="og:description" content=")[^"]*/, (_, a) => a + esc(post.description));
      writeFileSync(join(outDir, post.slug + ".html"), html);
    }
  },
};

export default defineConfig({
  plugins: [react(), spaFallback],
  server: { port: Number(process.env.PORT) || 5180 },
});
