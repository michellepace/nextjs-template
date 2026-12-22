import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { tsconfigPaths: true }, // "@/..." imports, from tsconfig.json
  test: {
    // Playwright owns tests-e2e/*.spec.ts
    include: ["**/*.test.{ts,tsx}"],
    exclude: [...configDefaults.exclude, "**/.claude/**"],
    setupFiles: ["./vitest.setup.ts"],
  },
});
