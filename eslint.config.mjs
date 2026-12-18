import { fileURLToPath } from "node:url";
import js from "@eslint/js";
import { defineConfig, includeIgnoreFile } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import tseslint from "typescript-eslint";

// eslint-config-next already registers jsx-a11y but enables only 6 of its
// rules. Reuse its copy: installing the plugin directly fails on ESLint 10
// peer deps. Remove once eslint-plugin-jsx-a11y supports ESLint 10.
const jsxA11y = nextVitals.find((c) => c.plugins?.["jsx-a11y"]).plugins[
  "jsx-a11y"
];

const gitignorePath = fileURLToPath(new URL(".gitignore", import.meta.url));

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

  // TS files only: type-aware rules fail on files outside tsconfig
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
      // Useful rules that are in no preset
      "@typescript-eslint/switch-exhaustiveness-check": "error",
      "@typescript-eslint/require-array-sort-compare": "error",
      "@typescript-eslint/no-unsafe-type-assertion": "error",
      "@typescript-eslint/consistent-type-imports": "error",
      // Allow numbers in template strings, e.g. `${count} items`. The rest
      // must be listed: unlisted options fall back to the lenient defaults.
      "@typescript-eslint/restrict-template-expressions": [
        "error",
        {
          allowNumber: true,
          allowAny: false,
          allowBoolean: false,
          allowNever: false,
          allowNullish: false,
          allowRegExp: false,
        },
      ],
      // Fires on common correct React code such as onClick={() => setX(1)}
      "@typescript-eslint/no-confusing-void-expression": "off",
    },
  },

  {
    // Only files where eslint-config-next loads these plugins (so not .cjs)
    files: ["**/*.{js,jsx,mjs,ts,tsx,mts,cts}"],
    rules: {
      ...jsxA11y.flatConfigs.recommended.rules,
      // Stable rules eslint-config-next leaves off
      eqeqeq: ["error", "always", { null: "ignore" }],
      "react/no-array-index-key": "error",
      "react/button-has-type": "error",
    },
  },

  prettier, // last: turns off rules that clash with Prettier
]);

export default eslintConfig;
