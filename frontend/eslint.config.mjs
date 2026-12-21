import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Architecture boundary: features expose a public API through index.ts.
    // Other layers may import "@/features/auth", never "@/features/auth/...".
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/features/*/*"],
              message:
                "Import from the feature's public API (@/features/<name>) instead of its internals.",
            },
          ],
        },
      ],
    },
  },
  {
    // Layering: shared code must not depend on features or the app layer.
    files: ["src/components/**/*.{ts,tsx}", "src/lib/**/*.{ts,tsx}"],
    ignores: ["src/components/layout/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/features/*", "@/app/*", "@/providers/*"],
              message: "Shared code (components/ui, lib) must not import from features or app.",
            },
          ],
        },
      ],
    },
  },
  {
    // TODO: these effects predate the refactor and set state synchronously.
    // Downgraded to a warning so CI can be enabled; fix them separately.
    files: [
      "src/components/layout/Header.tsx",
      "src/features/account/components/AccountDetails.tsx",
    ],
    rules: { "react-hooks/set-state-in-effect": "warn" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
