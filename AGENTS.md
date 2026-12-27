# AGENTS.md

> **Next.js Notice:** Verify APIs, caching, and conventions against this repo and `node_modules/next/dist/docs/` before assuming training-data defaults—especially around Next.js 15/16 App Router, Server vs. Client boundaries, and Turbopack behavior.

## Communication & Workflow

- Keep responses concise and focused on diffs, trade-offs, and next steps.
- Read `DESIGN.md` before changing architecture, UI primitives, state, or motion; load other docs or skill files only when touching that area.
- Stay within the requested feature or refactor scope—do not modify unrelated files or add new dependencies without stating why.
- Within scope, restructure files, split or merge modules, and adopt cleaner patterns when it improves scalability and maintainability.
- Confirm with me before acting when task requirements or trade-offs are ambiguous; do not guess.

## Verification Scripts

- `npm run typecheck`
- `npm run lint`
- `npm run build`
