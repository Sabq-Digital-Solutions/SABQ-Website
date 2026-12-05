---
trigger: always_on
description: Verification checks after code changes
---

# Verification After Changes

- After completing code edits, run **type-check** (`npx tsc --noEmit`) and **lint** (`pnpm lint`) only, and fix any reported errors or warnings.
- Do **NOT** run `pnpm build` / `next build` after every task unless the user explicitly requests a production build or the task specifically requires verifying Next.js build/config changes.
