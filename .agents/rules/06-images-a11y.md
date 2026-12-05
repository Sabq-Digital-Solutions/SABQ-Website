---
trigger: glob
globs: "**/*.tsx"
description: Image optimization and accessibility rules for UI code
---

# Images

- Use `next/image`. No raw `<img>` unless justified in a comment.
- Set `width`/`height`, or `fill` with a sized parent. Meaningful `alt` (empty `alt=""` only for decorative images).
- `sizes` is required for responsive and `fill` images.
- Mark ONLY the LCP / above-the-fold image as high priority. Check the docs for the installed version (`priority` or its replacement `preload` in newer versions). Everything else stays lazy.
- `placeholder="blur"` for static imports; provide `blurDataURL` for remote images.
- Whitelist remote hosts in `images.remotePatterns` (no broad wildcards). Prefer AVIF/WebP.
- Fonts via `next/font` only (subsets, `display: swap`). No external font `<link>`.
- Icons: SVG components or `lucide-react` with per-icon imports. Bundled assets in `src/assets/`; static files in `public/assets/`.
- Videos: poster, `preload="none"`, lazy-load.

# Accessibility

- Semantic HTML first: `main`, `nav`, `header`, `section`, `article`, headings in order, one `h1` per page.
- `button` for actions, `a`/`Link` for navigation. Never a clickable `div`.
- Everything keyboard-operable with visible focus styles. Never remove outlines without a replacement.
- Icon-only buttons need `aria-label`. Every input needs a label. Errors linked with `aria-describedby`.
- Meet WCAG AA contrast in both themes. Respect `prefers-reduced-motion`.
- Skip-to-content link in the root layout. Keep shadcn/Radix focus management intact for dialogs and drawers.
- Announce async status with toasts or `aria-live`.
