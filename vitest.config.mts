import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const fromRoot = (file: string) => fileURLToPath(new URL(file, import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      // The real package throws outside a React server build.
      "server-only": fromRoot("./tests/stubs/server-only.ts"),
      "@": fromRoot("."),
    },
  },
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    setupFiles: ["tests/setup.ts"],
    // Starting the embedded database takes a few seconds on slow machines.
    testTimeout: 30_000,
    hookTimeout: 60_000,
  },
});
