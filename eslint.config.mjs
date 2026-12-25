import { fileURLToPath } from "node:url";
import js from "@eslint/js";
import { defineConfig, globalIgnores, includeIgnoreFile } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import tseslint from "typescript-eslint";

// eslint-config-next already registers jsx-a11y but enables only 6 of its
// rules. Reuse its copy: installing the plugin directly fails on ESLint 10
// peer deps. Import it directly once eslint-plugin-jsx-a11y supports ESLint 10.
const jsxA11y = nextVitals.find((c) => c.plugins?.["jsx-a11y"]).plugins[
  "jsx-a11y"
];

const gitignorePath = fileURLToPath(new URL(".gitignore", import.meta.url));

const eslintConfig = defineConfig([
  includeIgnoreFile(gitignorePath, { gitignoreResolution: true }),
  globalIgnores([".claude/skills/**"]), // vendored agent skills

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
      "@typescript-eslint/switch-exhaustiveness-check": [
        "error",
        { requireDefaultForNonUnion: true },
      ],
      "@typescript-eslint/require-array-sort-compare": "error",
      "@typescript-eslint/no-unsafe-type-assertion": "error",
      "@typescript-eslint/consistent-type-imports": "error",
      // Allow common correct React code such as onClick={() => setX(1)}
      "@typescript-eslint/no-confusing-void-expression": [
        "error",
        { ignoreArrowShorthand: true },
      ],
    },
  },

  {
    // Only files where eslint-config-next loads these plugins (so not .cjs)
    files: ["**/*.{js,jsx,mjs,ts,tsx,mts,cts}"],
    rules: {
      ...jsxA11y.flatConfigs.recommended.rules,
      eqeqeq: ["error", "always", { null: "ignore" }],
      "react/no-array-index-key": "error",
      "react/button-has-type": "error",
    },
  },

  {
    files: ["**/*.{js,jsx,mjs,ts,tsx,mts,cts}"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "ImportDeclaration[source.value='react'] ImportSpecifier[imported.name=/^(useMemo|useCallback|memo)$/]",
          message: "React Compiler is on: no manual memoisation.",
        },
        {
          selector:
            "MemberExpression[object.name='React'][property.name=/^(useMemo|useCallback|memo)$/]",
          message: "React Compiler is on: no manual memoisation.",
        },
      ],
    },
  },

  prettier, // last: turns off rules that clash with Prettier
]);

export default eslintConfig;
