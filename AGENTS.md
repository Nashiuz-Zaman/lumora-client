# AGENTS.md

> **Next.js Notice:** Verify APIs, caching behavior, and conventions against the actual versions used in this repository. Pay particular attention to Next.js App Router, Server/Client Component boundaries, and Turbopack behavior.

## Token & Tool Economy (CRITICAL)

- When uncertain about coding patterns, architectural decisions, conventions, best practices, or implementation techniques related to the project's technology stack, consult relevant skill files in `./agents/skills`.
- Identify and read only skill files directly relevant to the current task, including the specific framework, library, package, or technology involved.
- Do not preload, scan, or read unrelated skills. Avoid reading entire skill directories when only a specific skill is needed.
- Follow relevant skill guidance when applicable, prioritizing explicit project requirements and established project conventions.
- **Never** read lockfiles (`package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`), `node_modules/`, `dist/`, `.next/`, `build/`, or generated/binary files.
- Avoid unnecessary exploration. Investigate only files, dependencies, and configurations relevant to understanding or completing the task.
- When the user specifies a file, treat it as the primary scope. Inspect and modify additional files only when necessary to implement the requested change correctly.
- Batch independent edits and tool calls where practical. Avoid redundant reads and repeated tool calls.
- Keep shell outputs concise. Prefer `git diff --stat` and targeted file checks over full logs.
- Do not install, remove, or upgrade dependencies unless explicitly requested.

## Structure & Architecture

- **FSD 2.1 Layers:** `_app`, `_pages`, `features`, `entities`, `shared`. No `widgets` layer. Strictly respect layer and slice import boundaries.
- **Architectural Changes:** Read `DESIGN.md` before making architectural changes. Follow its established architectural decisions.
- **Existing Patterns:** Inspect relevant existing implementations before introducing new abstractions, patterns, or architectural approaches. Prefer consistency over unnecessary reinvention.
- **TypeScript:** Maintain strict static typing. Avoid `any`, unnecessary type assertions, and unsafe type coercion. Prefer interfaces, generics, and proper type narrowing.
- **Dependencies:** Maintain the established dependency direction. Avoid circular dependencies and cross-slice implementation imports.
- **Server/Client Boundaries:** Respect Next.js Server and Client Component boundaries. Keep components server-side by default and introduce client-side boundaries only when necessary.

## Scope & Implementation

- **Scope:** Change only what the task requires. Avoid unrelated refactors, unused helpers, and unrequested dependencies.
- **Ambiguity:** Ask questions only when genuinely blocked. Otherwise, make reasonable assumptions consistent with existing project conventions.
- **Errors:** Fix root causes. Never silently swallow errors or leave placeholder `TODO`s as substitutes for implementation.
- **Code Quality:** Prefer readable, maintainable, and type-safe implementations over unnecessary abstractions or clever shortcuts.
- **Dependencies:** Prefer existing project dependencies and native platform capabilities over introducing additional packages.
- **Compatibility:** Preserve existing functionality and avoid breaking changes unless explicitly requested.

## Response & Planning

- **Response Style:** Keep responses concise and direct (maximum 3 sentences of prose). Prioritize changes, trade-offs, verification results, and next steps. Avoid filler and prompt restatement.
- **Planning:** When asked for a plan, override the 3-sentence limit. Provide an execution-ready blueprint containing:
  - Exact file paths.
  - Relevant line ranges where available.
  - Required interfaces, types, and function signatures.
  - Numbered implementation steps.
  - Relevant dependencies and architectural considerations.

## Workflow & Verification

1. **Inspect:** Locate and inspect relevant files, existing implementations, and necessary configurations.
2. **Determine Scope:** Identify the minimal set of files requiring changes.
3. **Implement:** Make focused changes while preserving established project conventions.
4. **Review:** Inspect the resulting diff for unintended changes, type safety, and consistency.
5. **Verify:** Run targeted checks during implementation when useful. After completing the changes, run relevant project verification scripts in this order:

   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```

   - Use the repository's actual package manager and available scripts.
   - Do not run unnecessary full builds for trivial changes when targeted verification is sufficient.
   - If a check fails, determine whether the failure is related to your changes before deciding how to proceed.

6. **Report:** Summarize the implementation and actual verification results. Never claim a check passed unless it was successfully executed.
