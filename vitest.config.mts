import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    exclude: [...configDefaults.exclude, "**/.claude/**"],
    setupFiles: ["./vitest.setup.ts"],
    projects: [
      {
        extends: true,
        test: {
          name: "logic",
          // Playwright owns tests-e2e/*.spec.ts
          include: ["**/*.test.{ts,tsx}"],
          exclude: ["components/**"],
        },
      },
      {
        extends: true,
        test: {
          name: "dom",
          include: ["components/**/*.test.{ts,tsx}"],
          environment: "jsdom",
        },
      },
    ],
  },
});
