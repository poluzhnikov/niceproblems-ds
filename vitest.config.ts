import { defineConfig } from "vitest/config";

export default defineConfig({
  test: { include: ["tokens/**/*.test.ts", "components/**/*.test.ts", "checks/**/*.test.ts"] },
  resolve: { alias: { "@": new URL(".", import.meta.url).pathname } },
});
