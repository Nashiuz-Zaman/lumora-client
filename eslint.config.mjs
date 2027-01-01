import fs from "fs";
import { dirname, join, relative, sep } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const srcDir = join(__dirname, "src");
const PUBLIC_INDEX_FILES = ["index.ts", "index.tsx", "index.server.ts"];

function toPosix(value) {
  return value.split(sep).join("/");
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function findSlices(layer) {
  const layerDir = join(srcDir, layer);
  const slices = [];

  function walk(dir, depth) {
    if (depth === 0) return;

    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;

      const fullPath = join(dir, entry.name);
      if (PUBLIC_INDEX_FILES.some((file) => fs.existsSync(join(fullPath, file)))) {
        slices.push(toPosix(relative(layerDir, fullPath)));
      }

      walk(fullPath, depth - 1);
    }
  }

  walk(layerDir, 6);
  return slices.sort();
}

function publicApiRegex(prefix, slices) {
  const alternatives = slices
    .slice()
    .sort((a, b) => b.length - a.length)
    .map(escapeRegex)
    .join("|");

  return `^${prefix}/(?!(?:${alternatives})(?:/index\\.server)?$)`;
}

const entitySlices = findSlices("entities");
const featureSlices = findSlices("features");
const pageSlices = findSlices("_pages");

const SHARED_SEGMENTS = ["ui", "lib", "api", "auth", "config"];

const sharedPublicApiPatterns = [
  {
    regex: "^@/shared$",
    message:
      "Import from a shared segment public API (@/shared/ui, @/shared/lib, @/shared/api, @/shared/auth, or @/shared/config).",
  },
  {
    regex: `^@/shared/(?!(?:${SHARED_SEGMENTS.join("|")})$).*`,
    message:
      "Import from the shared segment public API (for example @/shared/ui or @/shared/lib) instead of a deep path.",
  },
];

const entityPublicApiPatterns = [
  {
    regex: "^@/entities/[^/]+/(?!@x/[^/]+$|index\\.server$).*",
    message:
      "Import from the entity public API (for example @/entities/product) instead of a deep path; use an @x entry only for entity-to-entity cross-imports.",
  },
];

const featurePublicApiPatterns = [
  {
    regex: publicApiRegex("@/features", featureSlices),
    message:
      "Import from the feature slice public API instead of a deep path.",
  },
];

const pagePublicApiPatterns = [
  {
    regex: publicApiRegex("@/_pages", pageSlices),
    message: "Import from the page slice public API instead of a deep path.",
  },
];

const entityCrossImportMisusePatterns = [
  {
    regex: "^@/entities/[^/]+/@x/",
    message:
      "Entity @x entries may only be imported by the consuming entity slice; other layers must use the entity public API.",
  },
];

const globalPatterns = [
  ...sharedPublicApiPatterns,
  ...entityPublicApiPatterns,
  ...featurePublicApiPatterns,
  ...pagePublicApiPatterns,
];

function layerConfig(files, patterns) {
  return {
    files,
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [...globalPatterns, ...patterns],
        },
      ],
    },
  };
}

function entitySlicePatterns(slice) {
  return [
    {
      regex: `^@/entities/(?!${escapeRegex(slice)}(?:/|$)|[^/]+/@x/${escapeRegex(slice)}$)`,
      message: `Entity slice "${slice}" cannot import another entity slice's public API; add/use an @x entry named after this entity.`,
    },
  ];
}

function featureSlicePatterns(slice) {
  return [
    {
      regex: `^@/features/(?!${escapeRegex(slice)}(?:/index\\.server)?$)`,
      message: `Feature slice "${slice}" cannot import another feature slice.`,
    },
  ];
}

function pageSlicePatterns(slice) {
  return [
    {
      regex: `^@/_pages/(?!${escapeRegex(slice)}(?:/index\\.server)?$)`,
      message: `Page slice "${slice}" cannot import another page slice.`,
    },
  ];
}

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      // Disable the rule so explicit `any` is allowed
      "@typescript-eslint/no-explicit-any": "off",
    },
  },
  layerConfig(["app/**/*.{ts,tsx}"], [
    ...entityCrossImportMisusePatterns,
    {
      regex: "^@/(?:entities|features)(?:/|$)",
      message:
        "Next.js route files must stay thin and import from _app, _pages, or shared public APIs instead of entities or features.",
    },
  ]),
  layerConfig(["src/_app/**/*.{ts,tsx}"], [
    ...entityCrossImportMisusePatterns,
  ]),
  layerConfig(["src/shared/**/*.{ts,tsx}"], [
    ...entityCrossImportMisusePatterns,
    {
      regex: "^@/(?:entities|features|_pages|_app)(?:/|$)",
      message: "The shared layer may not import higher FSD layers.",
    },
  ]),
  ...entitySlices.map((slice) =>
    layerConfig([`src/entities/${slice}/**/*.{ts,tsx}`], [
      {
        regex: "^@/(?:features|_pages|_app)(?:/|$)",
        message: "Entities may only import lower layers (shared).",
      },
      ...entitySlicePatterns(slice),
    ]),
  ),
  ...featureSlices.map((slice) =>
    layerConfig([`src/features/${slice}/**/*.{ts,tsx}`], [
      ...entityCrossImportMisusePatterns,
      {
        regex: "^@/(?:_pages|_app)(?:/|$)",
        message: "Features may only import lower layers (entities, shared).",
      },
      ...featureSlicePatterns(slice),
    ]),
  ),
  ...pageSlices.map((slice) =>
    layerConfig([`src/_pages/${slice}/**/*.{ts,tsx}`], [
      ...entityCrossImportMisusePatterns,
      {
        regex: "^@/_app(?:/|$)",
        message: "Pages may only import lower layers (features, entities, shared).",
      },
      ...pageSlicePatterns(slice),
    ]),
  ),
];

export default eslintConfig;
