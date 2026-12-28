import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    // Playwright owns tests-e2e/*.spec.ts
    include: ["**/*.test.{ts,tsx}"],
    exclude: [...configDefaults.exclude, "**/.claude/**"],
    setupFiles: ["./vitest.setup.ts"],
    projects: [
      {
        extends: true,
        test: { name: "logic", exclude: ["components/**"] },
      },
      {
        extends: true,
        test: {
          name: "dom",
          include: ["components/**/*.test.ts"],
          environment: "jsdom",
        },
      },
    ],
  },
});
