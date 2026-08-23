import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const preset = process.env["NITRO_PRESET"];

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  ...(preset ? { nitro: { preset } } : {}),
});
