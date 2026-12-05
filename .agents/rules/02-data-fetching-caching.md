---
trigger: glob
globs: "src/app/**,src/features/**/routes/**,src/features/**/lib/{apis,dal,services}/**,src/shared/**/lib/{apis,dal,services}/**"
description: Data fetching decision map, Suspense, and caching
---

# Data Fetching

| Where            | When                                                   | Method                                                                                                                       |
| ---------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| Server Component | initial                                                | `fetch` / DAL function directly to the backend (token added server-side if needed)                                           |
| Client Component | initial, **read-only** data                            | parent Server Component starts the fetch, passes the **Promise as a prop**, client reads it with `use()` inside `<Suspense>` |
| Client Component | initial, data the client will **mutate or invalidate** | prefetch on the server into a per-request `QueryClient`, `HydrationBoundary`, then `useQuery`                                |
| Client Component | on event / conditional, needs a token or secret        | `useQuery` → **Route Handler** → backend                                                                                     |
| Client Component | on event / conditional, no token                       | `useQuery` → backend directly                                                                                                |

- Token or no token does not change the initial-load path; it only decides whether the fetch happens on the server (always, for tokens) or can go direct.
- Route Handlers add a request hop. Use only to keep a token/secret off the browser for client-triggered fetches. They stay thin and call a service from a feature.
- NEVER fetch with `useEffect`.
- Fetch functions: `lib/apis/<scope>.api.ts`. `queryOptions`: `<scope>.option.ts`. Query keys: `<scope>.key.ts` (key factory). Never inline keys.
- Create a NEW `QueryClient` per request on the server (`React.cache` helper). A module-level client leaks data between users.
- Run independent fetches in parallel (`Promise.all`). Avoid waterfalls: start early, await late.
- Type all responses; validate untrusted ones with Zod.
- Use `error.tsx`, `notFound()`, `unauthorized()`, `forbidden()` for failures.

# Suspense

- Wrap every async Server Component and every component using `use()` in `<Suspense fallback={<XSkeleton />}>`.
- Place boundaries as close to the data consumer as possible so the static shell renders instantly and each dynamic part streams independently.
- Do not `await` at the top of a page when only a small part needs the data. Move the fetch into a child and wrap it in Suspense.
- `loading.tsx` is the route-level fallback. Use it when the whole page depends on one fetch. When a page has independent sections, use granular `Suspense` instead, because a route-level `loading.tsx` hides the static shell.

# Caching

First check the installed Next.js version, then use the matching API:

- **Next 16+ with `cacheComponents` enabled:** `"use cache"` with `cacheLife()` and `cacheTag()`.
- **Older / not enabled:** `fetch` cache options, `unstable_cache`, route segment config.
- Decide per page/component what is static, cached, or dynamic after understanding the page.
- Never cache user-specific data in a shared cache. Read `cookies()`/`headers()`/`searchParams` OUTSIDE cached scopes and pass values as arguments.
- Use `React.cache` to dedupe within one render.

**Two caches, two jobs. After every mutation, do both:**

1. Server cache: `revalidateTag` / `updateTag` / `revalidatePath` (inside the Server Action).
2. Client cache: `invalidateQueries` with keys from `.key.ts` (inside the mutation hook).

Skip one only when that data does not live in that cache.

# Performance

- TanStack Query: set `staleTime`/`gcTime` deliberately, use `select` to limit re-renders.
- Use `memo`/`useMemo`/`useCallback` only for measured needs.
- Reserve space for async content (skeletons) to prevent CLS. Import only what you need from libraries.
