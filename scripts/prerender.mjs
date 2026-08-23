/**
 * Renders the site to static HTML for GitHub Pages.
 *
 * Expects a prior `NITRO_PRESET=node-server vite build`, which produces
 * `.output/server/index.mjs` + `.output/public`. Boots that server, fetches the
 * routes below, and writes them as .html files into `.output/public`.
 */
import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const ROUTES = ["/"];
const PORT = Number(process.env.PRERENDER_PORT ?? 4173);
const PUBLIC_DIR = ".output/public";
const BASE_URL = `http://127.0.0.1:${PORT}`;

const server = spawn("node", [".output/server/index.mjs"], {
  env: { ...process.env, PORT: String(PORT), HOST: "127.0.0.1" },
  stdio: "inherit",
});

const shutdown = () => server.kill("SIGKILL");
process.on("exit", shutdown);

async function waitForServer() {
  for (let attempt = 0; attempt < 60; attempt++) {
    try {
      const res = await fetch(`${BASE_URL}/`);
      if (res.ok) return;
    } catch {
      // server not up yet
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error("Timed out waiting for the SSR server to start");
}

async function render(route) {
  const res = await fetch(BASE_URL + route);
  if (!res.ok) throw new Error(`Failed to render ${route}: HTTP ${res.status}`);
  return res.text();
}

try {
  await waitForServer();

  let fallback = "";
  for (const route of ROUTES) {
    const html = await render(route);
    if (route === "/") fallback = html;
    const file = join(PUBLIC_DIR, route === "/" ? "index.html" : `${route.replace(/^\/|\/$/g, "")}.html`);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html);
    console.log(`prerendered ${route} -> ${file} (${html.length} bytes)`);
  }

  // SPA fallback for deep links + disable Jekyll processing on Pages.
  await writeFile(join(PUBLIC_DIR, "404.html"), fallback);
  await writeFile(join(PUBLIC_DIR, ".nojekyll"), "");
} finally {
  shutdown();
}
