import adapter from "@sveltejs/adapter-static";
import { vitePreprocess } from "@sveltejs/kit/vite";

/** @type {import('@sveltejs/kit').Config} */
const config = {
  preprocess: vitePreprocess(),
  kit: {
    // The app is entirely client-side, so it ships as static files. This
    // also avoids adapter-vercel@3 (pulled in by adapter-auto), which fails
    // on Vercel's current Node versions.
    adapter: adapter(),
    // Set BASE_PATH when the site is served from a sub-path, e.g. GitHub
    // Pages at https://<user>.github.io/cv-builder (see .github/workflows/pages.yml).
    paths: {
      base: process.env.BASE_PATH ?? "",
    },
  },
};

export default config;
