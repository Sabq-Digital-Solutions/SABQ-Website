---
trigger: always_on
description: Core principles for all Next.js work (server-first, reuse, clean code)
---

# Core Principles

Stack: Next.js (App Router) · TypeScript strict · shadcn/ui · Tailwind · TanStack Query · React Hook Form + Zod · NextAuth · next-intl · next-themes.

**Before coding:** check the installed Next.js version in `package.json` and read the matching official docs. APIs differ per version (`proxy.ts` vs `middleware.ts`, async `params`/`searchParams`). Never code from memory.

## Server by default

- Every page and layout is a Server Component.
- Add `"use client"` only to the smallest leaf that needs hooks, event handlers, or browser APIs.
- NEVER make a page, layout, or large component a client component just because a small part of it needs interactivity. This applies to ANY client-only need, not one specific element: event handlers (`onClick`, `onChange`, `onSubmit`), hooks (`useState`, `useEffect`, `useRef`, `useQuery`, `useForm`, `useTheme`, `useSearchParams`...), browser APIs (`window`, `localStorage`, `IntersectionObserver`), client-only libraries (charts, carousels, maps, editors), or any context consumer.
- Whenever you are about to add `"use client"` to a file, STOP and ask: which exact part needs the client? Extract ONLY that part into its own small client component (button, form, dropdown, search input, tabs, modal, theme toggle, chart, ...) and keep the parent on the server. Do this at every level of the tree, no matter how big or small the page is.
- The `"use client"` boundary must wrap the minimum possible JSX. Static content (headings, text, images, lists, cards, layout) stays in Server Components and is passed into client components via `children`/props when it must be nested inside them.
- If a client component grows to include static or data-fetching parts, split those parts back out into Server Components.
- Push `"use client"` down the tree. Pass server-rendered content through `children`/props.
- Never import a Server Component inside a Client Component.
- Use `import "server-only"` for files that must never reach the client (secrets, token handling).
- Only `NEXT_PUBLIC_*` env vars may reach the client. Validate env vars with Zod in one module.

## Search before you create

- Before creating any component, hook, util, schema, type, or constant: search `shared/` and the current feature.
- If it exists, reuse it. If something similar exists, extend it (props, `cva` variants) so it serves multiple places.
- Never duplicate.

## Separation and splitting

- Separate logic from UI: components render; hooks, services, and actions hold logic. Mixing is allowed only for trivial logic (e.g. one `useState` toggle) where extraction hurts readability.
- Use code splitting and reusable components. Use `next/dynamic` for heavy, below-the-fold, or conditional client components (modals, charts, editors, maps).

## Clean code (highest priority)

- Small single-responsibility functions, meaningful names, early returns, no deep nesting.
- No magic numbers or strings: use `lib/constants`.
- No dead code, no commented-out code, no stray `console.log`.
- NO unused imports, variables, props, exports, files, or dependencies. Remove anything you stop using.
- No `any`, no `@ts-ignore`. Prefer `unknown` + narrowing. Infer types from Zod schemas.
- Named exports. Default exports only where Next.js requires them (`page`, `layout`, `loading`, `error`, `not-found`, etc.).
- Components under ~150 lines; split if larger.
- Comments explain WHY, not WHAT.
- Handle loading, empty, and error states for every async UI.
- Before finishing: run type-check and lint, and fix everything. (Skip `build` unless explicitly requested.)
