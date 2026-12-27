# AGENTS.md

> **Next.js Notice:** Verify APIs, caching, and conventions against this repo—especially Next.js 15+ App Router, Server/Client boundaries, and Turbopack behavior.

## Core Workflow

- Keep responses concise: prioritize diffs, trade-offs, and next steps.
- **Before Arch Changes:** Read `DESIGN.md`.
- **Scope:** Strict adherence. Do not modify unrelated files or add dependencies without explicit justification.
- **Ambiguity:** Confirm with the user before acting.

## Structure & Architecture

- This project follows **Feature-Sliced Design (FSD)**.
- **Layers:** `_app`, `_pages`, `features`, `entities`, `shared`.
- Respect import boundaries between slices and layers.

## Verification

Always run these before considering a task complete:

```bash
npm run typecheck
npm run lint
npm run build
```
