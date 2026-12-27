# DESIGN.md (`lumora-client`)

Design contract for AI coding agents working on `lumora-client`. Follow these decisions before adding new styles, components, or libraries.

## 1. Tech Stack & Constraints

- **Core:** Next.js `15.5.7` (Turbopack dev), React `19.1.0`, TypeScript `5`, ESLint `9`
- **Styling:** Tailwind CSS `v4` (`@tailwindcss/postcss`), CSS-first `@theme`, `@utility`, and `@layer base` in `globals.css`
- **State & Forms:** Redux Toolkit (`2.8.2`), React Redux (`9.2.0`), React Hook Form (`7.62.0`), Axios (`1.11.0`)
- **Auth & Rich Text:** Firebase (`12.1.0`), Tiptap (`3.2.0`), `isomorphic-dompurify` (`2.26.0`)
- **Motion & Media:** GSAP (`3.13.0`) + `@gsap/react`, `@dnd-kit/core`, Swiper (`11.2.10`), ApexCharts + React ApexCharts, `react-fast-marquee`, `react-transition-group`, `react-toastify`, `@iconify/react`, `fflate`, `lodash`
- **Agent rule:** Reuse existing dependencies and utilities first; do not introduce parallel UI/CSS systems. Do not install or add new dependencies—reuse packages already in `package.json`, and stop to ask if a new dependency seems necessary.

## 2. Color Tokens (`@theme`)

Default surface is `bg-white text-zinc-800`.

| Token                     | Value     | Intended Usage                        |
| ------------------------- | --------- | ------------------------------------- |
| `--color-primary`         | `#ad46ff` | Primary brand actions, active accents |
| `--color-primary-dark`    | `#8a38cc` | Primary hover/active state            |
| `--color-primary-dark-2`  | `#6e2da3` | Deep accent / emphasis                |
| `--color-primary-dark-3`  | `#12081c` | Dark surface tint                     |
| `--color-primary-dark-4`  | `#0a0410` | Deepest dark surface tint             |
| `--color-primary-light`   | `#bd6bff` | Outlined/light primary accents        |
| `--color-primary-light-2` | `#ca89ff` | Soft highlight tint                   |
| `--color-secondary`       | `#f6339a` | Secondary CTA / promo accent          |
| `--color-secondary-dark`  | `#e60076` | Secondary hover/active state          |

## 3. Breakpoints, Typography & Elevation

- **Custom Breakpoints:** `2xs` (360px), `xs` (480px), `2md` (850px), `2lg` (1100px), `3xl` (1700px), `4xl` (1920px).
- **Extra Type Sizes:** `text-2xs` (`0.625rem`), `text-3xs` (`0.5rem`).
- **Root Scaling:** `html` font-size scales at `640px` (`81.25%`), `850px` (`87.5%`), `1536px` (`93.75%`), and `1700px` (`100%`). Do not override `rem` assumptions with hardcoded pixel hacks unless required.
- **Shadow:** `--shadow-soft: 0 4px 20px rgba(0, 0, 0, 0.08)`.

## 4. Reusable Utilities (`@utility`)

- **Horizontal Padding:** `padded` (`px-4 lg:px-8`), `padded-left`, `padded-right`.
- **Buttons & Links:** `primary-classes`, `primary-outlined-classes`, `primary-light-classes`, `secondary-classes`, `danger-classes`, `success-classes`, `system-classes`, `white-zinc-classes`, `black-classes`, `link-classes`.
- **Positioning & Media:** `xy-center`, `x-center`, `y-center`, `bg-center-cover`, `no-shaking`, `no-arrow`.

## 5. Base Behavior & Safety Rules

- **Scroll & Tap:** Smooth scrolling is enabled; keep `scroll-padding-top: 150px` so sticky headers do not cover anchor targets.
- **Interactive Elements:** `button` and `[role="button"]` already get `cursor-pointer`, `transition-all duration-200 ease-in-out`, and disabled opacity/pointer rules.
- **HTML Sanitization:** Always sanitize Tiptap/user-supplied HTML with `isomorphic-dompurify` before rendering.
- **Animations:** Gate GSAP/ScrollTrigger work with `@gsap/react` cleanup and `prefers-reduced-motion` checks.

## 6. Verification Commands

Run before finishing UI/style edits: `npm run typecheck`, `npm run lint`, `npm run build`.
