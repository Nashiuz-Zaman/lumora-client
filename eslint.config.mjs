import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      // Disable the rule so explicit `any` is allowed
      "@typescript-eslint/no-explicit-any": "off",
    },
  },
  {
    files: ["src/entities/returns/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/entities/*", "@/features/*", "@/_pages/*", "@/_app/*"],
              message:
                "entities/returns may not import its own layer or higher layers.",
            },
            {
              group: ["@/shared/ui/*", "@/shared/api/*", "@/shared/lib/*"],
              message: "Import through @/shared/<segment>.",
            },
          ],
        },
      ],
    },
  },
  {
    files: [
      "src/features/return/create-return-request/**/*.{ts,tsx}",
    ],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/features/*", "@/_pages/*", "@/_app/*"],
              message:
                "create-return-request may only import lower layers.",
            },
            {
              group: [
                "@/entities/returns/ui/*",
                "@/entities/returns/model/*",
                "@/entities/returns/config/*",
              ],
              message: "Import from @/entities/returns public API.",
            },
            {
              group: ["@/shared/ui/*", "@/shared/api/*", "@/shared/lib/*"],
              message: "Import through @/shared/<segment>.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/_pages/returns/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "@/entities/returns/ui/*",
                "@/entities/returns/model/*",
                "@/entities/returns/config/*",
              ],
              message: "Import from @/entities/returns public API.",
            },
            {
              group: ["@/features/return/create-return-request/*"],
              message:
                "Import from @/features/return/create-return-request public API.",
            },
            {
              group: ["@/shared/ui/*", "@/shared/api/*", "@/shared/lib/*"],
              message: "Import through @/shared/<segment>.",
            },
          ],
        },
      ],
    },
  },
];

export default eslintConfig;
