import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const srcDir = path.join(rootDir, "src");
const appDir = path.join(rootDir, "app");

const CODE_EXTENSIONS = [".ts", ".tsx", ".js", ".jsx"];
const LAYER_RANK = {
  shared: 0,
  entities: 1,
  features: 2,
  _pages: 3,
  _app: 4,
};

const PUBLIC_INDEX_FILES = ["index.ts", "index.tsx", "index.server.ts"];

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) return files;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath, files);
    } else if (CODE_EXTENSIONS.includes(path.extname(entry.name))) {
      files.push(fullPath);
    }
  }

  return files;
}

function toPosix(filePath) {
  return filePath.split(path.sep).join("/");
}

function relativeToRoot(filePath) {
  return toPosix(path.relative(rootDir, filePath));
}

function hasPublicIndex(dir) {
  return PUBLIC_INDEX_FILES.some((file) => fs.existsSync(path.join(dir, file)));
}

function getModuleInfo(filePath) {
  const relSrc = toPosix(path.relative(srcDir, filePath));
  const parts = relSrc.split("/");
  const layer = parts[0];

  if (!(layer in LAYER_RANK)) return null;

  if (layer === "shared") {
    const segment = parts[1] ?? "";
    const sliceRoot = path.join(srcDir, "shared", segment);
    return {
      layer,
      rank: LAYER_RANK[layer],
      slice: segment,
      sliceRoot,
    };
  }

  if (layer === "_app") {
    return {
      layer,
      rank: LAYER_RANK[layer],
      slice: null,
      sliceRoot: path.join(srcDir, "_app"),
    };
  }

  const layerRoot = path.join(srcDir, layer);
  let current = path.dirname(filePath);

  while (current.startsWith(layerRoot)) {
    if (hasPublicIndex(current)) {
      const slice = toPosix(path.relative(layerRoot, current));
      return {
        layer,
        rank: LAYER_RANK[layer],
        slice,
        sliceRoot: current,
      };
    }

    if (path.resolve(current) === path.resolve(layerRoot)) break;
    current = path.dirname(current);
  }

  const fallbackSlice = parts[1] ?? "";
  return {
    layer,
    rank: LAYER_RANK[layer],
    slice: fallbackSlice,
    sliceRoot: path.join(layerRoot, fallbackSlice),
  };
}

function resolveModuleSpecifier(specifier, fromFile) {
  if (!specifier.startsWith("@/") && !specifier.startsWith(".")) return null;

  const basePath = specifier.startsWith("@/")
    ? path.join(srcDir, specifier.slice(2))
    : path.resolve(path.dirname(fromFile), specifier);

  const candidates = [
    basePath,
    ...CODE_EXTENSIONS.map((ext) => `${basePath}${ext}`),
  ];

  for (const indexFile of PUBLIC_INDEX_FILES) {
    candidates.push(path.join(basePath, indexFile));
  }

  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return path.resolve(candidate);
    }
  }

  return null;
}

function getModuleSpecifiers(sourceFile) {
  const specifiers = [];

  function add(node) {
    if (node && ts.isStringLiteralLike(node)) {
      specifiers.push(node.text);
    }
  }

  function visit(node) {
    if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) {
      add(node.moduleSpecifier);
    } else if (ts.isCallExpression(node)) {
      const isDynamicImport = node.expression.kind === ts.SyntaxKind.ImportKeyword;
      const isRequire =
        ts.isIdentifier(node.expression) && node.expression.text === "require";

      if (isDynamicImport || isRequire) {
        add(node.arguments[0]);
      }
    }

    ts.forEachChild(node, visit);
  }

  visit(sourceFile);
  return specifiers;
}

function isPublicApiFile(targetFile, targetInfo) {
  if (targetInfo.layer === "shared") {
    return PUBLIC_INDEX_FILES.some(
      (indexFile) =>
        path.resolve(targetInfo.sliceRoot, indexFile) === path.resolve(targetFile),
    );
  }

  if (["entities", "features", "_pages"].includes(targetInfo.layer)) {
    return PUBLIC_INDEX_FILES.some(
      (indexFile) =>
        path.resolve(targetInfo.sliceRoot, indexFile) === path.resolve(targetFile),
    );
  }

  return true;
}

function getXConsumer(targetFile) {
  const rel = toPosix(path.relative(srcDir, targetFile));
  const parts = rel.split("/");

  if (parts.length >= 4 && parts[2] === "@x") {
    return parts[3].replace(/\.(ts|tsx|js|jsx)$/, "");
  }

  return null;
}

function validateImport({ specifier, sourceFile, sourceInfo, targetFile, targetInfo }) {
  const issues = [];
  const sourceLabel = relativeToRoot(sourceFile);
  const targetLabel = relativeToRoot(targetFile);

  if (sourceFile.startsWith(appDir + path.sep)) {
    const allowedLayers = new Set(["_app", "_pages", "shared"]);
    if (!allowedLayers.has(targetInfo.layer)) {
      issues.push({
        file: sourceLabel,
        rule: "framework-boundary",
        message: `Framework route files must import only _app, _pages, or shared public APIs (found ${targetInfo.layer} via "${specifier}").`,
      });
    }
    return issues;
  }

  if (!sourceInfo) return issues;

  if (sourceInfo.rank < targetInfo.rank) {
    issues.push({
      file: sourceLabel,
      rule: "layer-inversion",
      message: `${sourceInfo.layer} cannot import higher layer ${targetInfo.layer} (${targetLabel} via "${specifier}").`,
    });
    return issues;
  }

  const xConsumer = getXConsumer(targetFile);
  if (xConsumer !== null) {
    const isValidXConsumer =
      sourceInfo.layer === "entities" &&
      sourceInfo.slice === xConsumer &&
      targetInfo.layer === "entities" &&
      targetInfo.slice !== sourceInfo.slice;

    if (!isValidXConsumer) {
      issues.push({
        file: sourceLabel,
        rule: "x-import-misuse",
        message: `@x import "${specifier}" may only be used by entities/${xConsumer} to reference another entity slice.`,
      });
    }
    return issues;
  }

  const isSameSlice =
    sourceInfo.layer === targetInfo.layer &&
    sourceInfo.slice !== null &&
    sourceInfo.slice === targetInfo.slice;

  if (sourceInfo.layer === targetInfo.layer && !isSameSlice) {
    if (sourceInfo.layer === "entities") {
      issues.push({
        file: sourceLabel,
        rule: "entity-cross-import",
        message: `Entity slice "${sourceInfo.slice}" cannot import entity slice "${targetInfo.slice}" through its public API; use an entity @x entry instead.`,
      });
      return issues;
    }

    if (sourceInfo.layer === "features") {
      issues.push({
        file: sourceLabel,
        rule: "feature-cross-import",
        message: `Feature slice "${sourceInfo.slice}" cannot import feature slice "${targetInfo.slice}" (${targetLabel}).`,
      });
      return issues;
    }

    if (sourceInfo.layer === "_pages") {
      issues.push({
        file: sourceLabel,
        rule: "page-cross-import",
        message: `Page slice "${sourceInfo.slice}" cannot import page slice "${targetInfo.slice}" (${targetLabel}).`,
      });
      return issues;
    }
  }

  if (!isSameSlice && !isPublicApiFile(targetFile, targetInfo)) {
    const allowedPath =
      targetInfo.layer === "shared"
        ? `@/shared/${targetInfo.slice}`
        : `the public API of ${targetInfo.layer}/${targetInfo.slice}`;

    issues.push({
      file: sourceLabel,
      rule: "public-api-bypass",
      message: `Import "${specifier}" bypasses the public API; import from ${allowedPath} instead.`,
    });
  }

  return issues;
}

function main() {
  const files = [...walk(srcDir), ...walk(appDir)];
  const issues = [];

  for (const file of files) {
    const sourceText = fs.readFileSync(file, "utf8");
    const sourceFile = ts.createSourceFile(
      file,
      sourceText,
      ts.ScriptTarget.Latest,
      true,
    );
    const specifiers = getModuleSpecifiers(sourceFile);
    const sourceInfo = file.startsWith(srcDir + path.sep)
      ? getModuleInfo(file)
      : null;

    for (const specifier of specifiers) {
      if (specifier === "@/shared") {
        issues.push({
          file: relativeToRoot(file),
          rule: "public-api-bypass",
          message:
            'Import from a shared segment public API (@/shared/ui, @/shared/lib, @/shared/api, @/shared/auth, or @/shared/config) instead of "@/shared".',
        });
        continue;
      }

      if (
        specifier.startsWith("@/shared/") &&
        !/^@\/shared\/(ui|lib|api|auth|config)(\/|$)/.test(specifier)
      ) {
        issues.push({
          file: relativeToRoot(file),
          rule: "public-api-bypass",
          message: `Import "${specifier}" bypasses the shared segment public API.`,
        });
        continue;
      }

      const targetFile = resolveModuleSpecifier(specifier, file);
      if (!targetFile) {
        if (specifier.startsWith("@/")) {
          issues.push({
            file: relativeToRoot(file),
            rule: "unresolved-internal-import",
            message: `Cannot resolve internal import "${specifier}".`,
          });
        }
        continue;
      }

      const targetInfo = getModuleInfo(targetFile);
      if (!targetInfo) continue;

      issues.push(
        ...validateImport({
          specifier,
          sourceFile: file,
          sourceInfo,
          targetFile,
          targetInfo,
        }),
      );
    }
  }

  if (issues.length > 0) {
    console.error(`FSD boundary violations found: ${issues.length}\n`);
    for (const issue of issues) {
      console.error(`[${issue.rule}] ${issue.file}\n  ${issue.message}\n`);
    }
    process.exitCode = 1;
    return;
  }

  console.log(
    `FSD boundary check passed (${files.length} files scanned, 0 violations).`,
  );
}

main();
