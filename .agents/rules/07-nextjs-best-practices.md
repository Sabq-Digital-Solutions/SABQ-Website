---
trigger: model_decision
description: Next.js best practices for pages, layouts, metadata, security headers, errors, state, navigation, and bundle hygiene
---

# Next.js Best Practices

- **Async APIs:** `params`, `searchParams`, `cookies()`, `headers()` are async in recent versions. `await` them (or `use()` in client components).
- **Metadata:** every page exports `metadata` or `generateMetadata` (title, description, Open Graph, canonical, localized). Add `sitemap.ts`, `robots.ts`, and OG images where relevant.
- **Static params:** `generateStaticParams` for known dynamic routes.
- **Errors:** `error.tsx`, `global-error.tsx`, `not-found.tsx`, `unauthorized.tsx`, `forbidden.tsx` at appropriate levels. Log server-side, show friendly messages client-side.
- **Security:** security headers (`X-Frame-Options`, `Referrer-Policy`, CSP) in `next.config`. A nonce-based CSP forces dynamic rendering and conflicts with static/cached pages, so choose deliberately: hash/allowlist CSP for static pages, nonce CSP only where dynamic rendering is acceptable. No `dangerouslySetInnerHTML` without sanitizing. Validate all input on the server. Never log tokens or PII. Keep `.env.example` in sync; never commit secrets.
- **Scripts:** third-party scripts via `next/script` with the right `strategy`.
- **Navigation:** `Link` for internal links; `useRouter` only for programmatic navigation after events. Never `window.location` for internal routes.
- **Layouts:** persistent UI in layouts. Route groups `(group)` for organization. Parallel/intercepting routes for modals when it improves UX.
- **Providers:** one `Providers` client component (Query, Theme, Session, Intl), as low in the tree as possible.
- **State:** server state → server fetch / TanStack Query; shareable state (filters, pagination, tabs) → URL `searchParams`; local UI → `useState`; global client state only when truly needed (`context-store/`).
- **Bundle:** `optimizePackageImports` for heavy libs; `@next/bundle-analyzer` when investigating.
- **Testing:** Vitest + Testing Library for utils, schemas, hooks, and components; Playwright for critical flows. Tests sit next to the file (`*.test.ts[x]`). Run via `pnpm test`.
- **Quality:** ESLint (`next/core-web-vitals`) and Prettier configured. Don't reformat unrelated files.
