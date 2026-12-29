import { fileURLToPath } from "node:url";
import js from "@eslint/js";
import { defineConfig, includeIgnoreFile } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import betterTailwindcss from "eslint-plugin-better-tailwindcss";
import tseslint from "typescript-eslint";
import noComments from "./eslint-rules/no-comments.mjs";

// Use eslint-config-next's copy until eslint-plugin-jsx-a11y supports ESLint 10
const jsxA11y = nextVitals.find((c) => c.plugins?.["jsx-a11y"]).plugins[
  "jsx-a11y"
];

const gitignorePath = fileURLToPath(new URL(".gitignore", import.meta.url));

const HARD_CODED_COLOUR = String.raw`\[[^\]]*(#[\da-fA-F]{3,8}(?![\da-zA-Z-])|(rgba?|hsla?|hwb|lab|lch|color)\()`;

const eslintConfig = defineConfig([
  includeIgnoreFile(gitignorePath, { gitignoreResolution: true }),

  {
    linterOptions: {
      reportUnusedDisableDirectives: "error",
      reportUnusedInlineConfigs: "error",
    },
  },

  js.configs.recommended, // eslint-config-next leaves ESLint's own rules off
  ...nextVitals,
  ...nextTs,

  {
    files: ["**/*.{ts,tsx,mts}"],
    extends: [
      tseslint.configs.strictTypeChecked,
      tseslint.configs.stylisticTypeChecked,
    ],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      "@typescript-eslint/switch-exhaustiveness-check": [
        "error",
        { requireDefaultForNonUnion: true },
      ],
      "@typescript-eslint/require-array-sort-compare": "error",
      "@typescript-eslint/no-unsafe-type-assertion": "error",
      "@typescript-eslint/consistent-type-imports": "error",
      // Allow onClick={() => setX(1)}
      "@typescript-eslint/no-confusing-void-expression": [
        "error",
        { ignoreArrowShorthand: true },
      ],
    },
  },

  {
    // Must match eslint-config-next's files
    files: ["**/*.{js,jsx,mjs,ts,tsx,mts,cts}"],
    rules: {
      ...jsxA11y.flatConfigs.recommended.rules,
      eqeqeq: ["error", "always", { null: "ignore" }],
      "react/no-array-index-key": "error",
      "react/button-has-type": "error",
      "no-restricted-imports": [
        "error",
        {
          name: "react",
          importNames: ["default", "useMemo", "useCallback", "memo"],
          message: "Use named imports. React Compiler handles memoization.",
        },
      ],
    },
  },

  {
    files: ["**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"],
    ignores: ["*.config.*", ".dependency-cruiser.js", "vitest.setup.ts"],
    linterOptions: {
      noInlineConfig: true, // otherwise eslint-disable can silence this rule
    },
    plugins: { local: { rules: { "no-comments": noComments } } },
    rules: { "local/no-comments": "error" },
  },

  {
    files: ["**/*.{ts,tsx}"],
    plugins: { "better-tailwindcss": betterTailwindcss },
    settings: { "better-tailwindcss": { entryPoint: "app/globals.css" } },
    rules: {
      "better-tailwindcss/no-unknown-classes": "error",
      "better-tailwindcss/no-restricted-classes": [
        "error",
        {
          restrict: [
            {
              pattern: HARD_CODED_COLOUR,
              message: "Use a colour token from app/globals.css.",
            },
          ],
        },
      ],
    },
  },

  prettier, // must be last
]);

export default eslintConfig;
