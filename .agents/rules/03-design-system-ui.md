---
trigger: glob
globs: "**/*.{tsx,css}"
description: shadcn design system, color tokens, Tailwind canonical classes, skeleton requirements
---

# Design System and UI

- UI library: **shadcn/ui**. Components live in `shared/ui/`. Add new ones with the shadcn CLI.
- shadcn's own blocks are allowed (`chart`, `carousel`, `sidebar`, ...). For needs shadcn does not cover (maps, rich-text editors), a headless library may be added only after asking the owner. Do not add other styled component libraries.
- **New project:** before building pages, create a design system from the provided screenshots: colors, typography scale, spacing, radius, shadows. Define them as CSS-variable **color tokens** (light and dark) wired into the Tailwind/shadcn theme.
- MUST: use tokens (`bg-background`, `text-foreground`, `text-muted-foreground`, `border-border`, `bg-primary`, ...). NEVER hard-code hex/rgb/hsl or arbitrary colors. If a token is missing, add it to the design system first.
- **Reuse first:** search `shared/ui`, `shared/components`, and the feature before creating a component. Extend with `cva` variants or props instead of near-duplicates.
- Prefer composition (`children`, slots) over many boolean props. Use `cn()` for class merging. Extract repeated Tailwind patterns into components or variants.

# Tailwind Classes (canonical v4)

Canonical classes are enforced by the linter (`eslint-plugin-better-tailwindcss` or the project's equivalent), not by memory. Run `pnpm lint --fix` and resolve what remains. Do not rely on the editor Problems panel.

- Never use an arbitrary value `[...]` when a standard utility exists. Use arbitrary values only when no scale value matches exactly.
- Gradients: `bg-linear-to-*`, not `bg-gradient-to-*`.
- SVG strokes: `stroke-1`, `stroke-2`, not `stroke-[1]`.
- Sizing/spacing: use the numeric scale (1 unit = 4px, so px ÷ 4): `h-110` not `h-[440px]`, `min-w-35` not `min-w-[140px]`, `max-w-50` not `max-w-[200px]`.
- Background size: use inline `style={{ backgroundSize: "32px 32px" }}`, not `bg-[size:32px_32px]`.
- Logical positioning: use ONE style project-wide, whichever the installed Tailwind version and linter accept (`start-*`/`end-*`, or `inset-s-*`/`inset-e-*` in versions that ship them). The linter decides; never mix both.
- Prefer logical utilities over left/right (`ms-`, `me-`, `ps-`, `pe-`, `text-start`) for RTL support.
- The same rules apply with variants (`sm:h-39`, `before:inset-s-2.25`).

# Loading UI (mandatory)

- No page is complete without `loading.tsx` and/or Suspense skeletons (see `data-fetching-caching` for which one).
- The skeleton must match the real component: same layout, sizes, spacing, radius, and item counts, so there is no layout shift.
- To keep them in sync cheaply, share the layout wrapper and dimension constants (`lib/constants`) between the component and its skeleton instead of copying numbers.
- Build skeletons with shadcn `Skeleton` in `skeletons/<component-name>.skeleton.tsx`.
- When you change a component's UI, update its skeleton in the same change.