---
trigger: model_decision
description: Use when writing mutations, server actions, TanStack Query mutation hooks, or forms (React Hook Form + Zod)
---

# Mutations (MVC)

- **Model:** Server Action in `lib/actions/<scope>.action.ts` (`"use server"`) or API function in `lib/apis/<scope>.api.ts`.
- **Controller:** hook `hooks/use-<name>.ts` wrapping TanStack Query `useMutation`. Handles `onSuccess`/`onError` (toasts, invalidation, navigation, `router.refresh()`) and exposes `mutate`, `isPending`, `error`.
- **View:** the component only calls the hook and renders.

Rules:
- Default: function + hook + component. Never put `useMutation` directly in a UI component.
- **Exception:** for a simple form with no client cache to invalidate, a Server Action with `useActionState` directly in a small hook or the form is fine.
- Server Actions are public endpoints. Every action MUST: parse input with the same Zod schema the form uses, check authentication and authorization, return a typed result, and revalidate the right tags/paths.
- Return one shared type from `shared/lib/types/action-result.types.ts`:
  `ActionResult<T> = { ok: true; data: T } | { ok: false; code: "validation" | "unauthorized" | "forbidden" | "unknown"; fieldErrors?: Record<string, string[]> }`
- After success, do both server revalidation (in the action) and client invalidation with keys from `.key.ts` (in the hook). See `data-fetching-caching`.
- Use optimistic updates only when UX needs them, with rollback.

# Forms (React Hook Form + Zod)

- Always `react-hook-form` + `zod` + `@hookform/resolvers/zod`. Schemas in `lib/schemas/<scope>.schema.ts`; derive types with `z.infer`.
- Use shadcn `Form`/`Field` primitives for labels, descriptions, and errors.
- **`watch` rule:** never call `watch()` (or whole-form `useWatch`) in the component that owns the form. Create a SMALL SEPARATE component that uses `useWatch({ control, name })` for only the field it needs.
- Prefer `register` (uncontrolled). Use `Controller` only for controlled inputs.
- Always set `defaultValues`. Disable submit while pending.
- Submit through the mutation hook (or `useActionState`). The form component stays UI-only.
- Wire errors with `aria-invalid` and `aria-describedby`. Error messages come from i18n keys.