import { copyFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages only knows real files, so opening /about directly would give its 404 page.
// Shipping a copy of index.html as 404.html lets the app load and show the right page anyway.
const spaFallback = {
  name: "spa-404-fallback",
  closeBundle() {
    copyFileSync("dist/index.html", "dist/404.html");
  },
};

export default defineConfig({
  plugins: [react(), spaFallback],
  server: { port: Number(process.env.PORT) || 5180 },
});
