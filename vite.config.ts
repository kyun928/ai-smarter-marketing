// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Set STATIC_PAGES=1 to produce a client-only SPA build for GitHub Pages
// (bypasses Nitro's SSR build, which is incompatible with a static export here).
const staticPages = process.env.STATIC_PAGES === "1";

export default defineConfig(
  staticPages
    ? {
        tanstackStart: {
          spa: { enabled: true },
        },
        nitro: false,
        // GitHub Pages serves this project site from /<repo>/.
        vite: {
          base: process.env.PAGES_BASE ?? "/ai-smarter-marketing/",
        },
      }
    : {
        tanstackStart: {
          // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
          // nitro/vite builds from this
          server: { entry: "server" },
        },
        // Build for Vercel instead of the default Cloudflare target.
        nitro: { preset: "vercel" },
      },
);
