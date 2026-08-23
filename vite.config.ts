// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// CI-only knobs (ignored inside Lovable, which pins its own preset):
//   NITRO_PRESET  – e.g. "node-server" for the GitHub Pages prerender job
//   BASE_PATH     – e.g. "/my-repo/" when deploying to GitHub project pages
const preset = process.env["NITRO_PRESET"];
const basePath = process.env["BASE_PATH"];

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  ...(preset ? { nitro: { preset } } : {}),
  ...(basePath ? { vite: { base: basePath } } : {}),
});
