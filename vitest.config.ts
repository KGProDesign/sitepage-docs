// Unit tests for the docs scripts. They import no Astro code, so they run under the root's Node (D3).
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  root: fileURLToPath(new URL(".", import.meta.url)),
  test: {
    include: ["test/**/*.test.ts"],
    testTimeout: 120000,
  },
});
