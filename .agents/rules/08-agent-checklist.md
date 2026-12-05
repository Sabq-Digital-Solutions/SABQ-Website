---
trigger: always_on
description: Pre/post task checklist for every change
---

# Workflow Checklist

**Before coding**
1. Read the related code and the Next.js version.
2. Search for existing components/hooks/utils to reuse.
3. Decide server vs client per piece; pick the data path from the fetching table.
4. Plan Suspense boundaries, skeletons, and caching.

**While coding**
5. Follow the folder structure and naming.
6. Use design tokens, shadcn, i18n keys, `next/image`.
7. Keep logic (hooks/actions) separate from UI.

**Before finishing**
8. Skeleton / `loading.tsx` matches the real UI exactly.
9. No unused imports/variables, no `any`, no hard-coded colors or strings.
10. a11y checked (keyboard, labels, contrast, alt).
11. Type-check and lint pass (skip `build` unless explicitly requested).
12. Summarize what changed and mention any rule exceptions.
