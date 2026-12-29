# AGENTS.md

> **Next.js Notice:** Verify APIs, caching, and conventions against this repo—especially Next.js 15+ App Router, Server/Client boundaries, and Turbopack behavior.

## Token & Tool Economy (CRITICAL)

- **Never** read entire files over 150 lines. Use `grep` first, then `read` with `offset` and `limit`.
- **On-Demand Skills:** Load skill files only when a task explicitly matches their domain. Do not preload, scan, or read unrelated skills.
- **Never** read lockfiles (`package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`), `node_modules/`, `dist/`, `.next/`, `build/`, or generated/binary files.
- No speculative exploration. If the user names a file, edit only that file and its direct imports.
- Batch independent edits and tool calls. Think once, execute cleanly.
- Keep shell outputs quiet: prefer `git diff --stat` and targeted file checks over full logs.

## Structure & Architecture

- **FSD 2.1 Layers:** `_app`, `_pages`, `features`, `entities`, `shared`. No `widgets` layer. Strictly respect import boundaries between slices and layers.
- **Before Arch Changes:** Read `DESIGN.md`.
- **TypeScript:** Strict static typing. Avoid `any` and forced `as` assertions—use interfaces, generics, or narrowing.

## Scope & Style

- **Response Style:** Concise and direct (max 3 sentences of prose). Prioritize diffs, trade-offs, and next steps—no filler or restating the prompt.
- **Scope:** Change only what the task requires. No unrelated refactors, unused helpers, or unrequested dependencies.
- **Ambiguity:** Ask only when genuinely blocked before acting.
- **Errors:** Fix root causes. Never swallow errors or leave placeholder `TODO`s.
- **Planning:** When asked for a plan, override the 3-sentence limit and output an execution-ready blueprint (exact file paths, line ranges, interfaces/signatures, and numbered edit steps) with zero filler.

## Workflow & Verification

1. Locate exact lines (`grep` / targeted `read`).
2. Make minimal edits.
3. Run targeted checks first; run full verification only when the task is complete:

```bash
npm run typecheck
npm run lint
npm run build
```
