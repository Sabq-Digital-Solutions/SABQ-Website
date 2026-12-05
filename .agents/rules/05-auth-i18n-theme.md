---
trigger: model_decision
description: Use when working on authentication (NextAuth), translations (next-intl), or dark mode (next-themes)
---

# Auth (NextAuth)

- Config in `src/auth.ts`. Handler at `app/api/auth/[...nextauth]/route.ts`.
- `proxy.ts` is an optimistic check only (redirect early). It is never the security boundary.
- **The real check lives next to the data:** every DAL function (`lib/dal/*.dal.ts`, `server-only`), Server Action, and Route Handler calls `auth()` and verifies authorization itself. Layouts do NOT re-render on client navigation, so a layout check alone can be skipped.
- Read the session on the server with `auth()`. Pass the client only what it needs. Use `useSession` only where truly required.
- Tokens stay on the server: never in client state, `localStorage`, or `NEXT_PUBLIC_*`.
- Use `unauthorized()` / `forbidden()` and their special files.

# i18n (next-intl)

- Config in `src/i18n/`. Messages in `src/i18n/messages/<language>.json`.
- No hard-coded user-facing strings. Add every key to ALL language files. `pnpm i18n:check` verifies key parity.
- Call `setRequestLocale` in layouts/pages that should render statically.
- Server: `getTranslations`. Client: `useTranslations`, passing only needed namespaces to `NextIntlClientProvider`.
- Use `Link`, `redirect`, `useRouter`, `usePathname` from `i18n/navigation.ts`, not from `next/link` / `next/navigation`.
- RTL: set `lang` and `dir` on `<html>` from the locale. Use logical Tailwind classes (see `design-system-ui`).
- Format dates, numbers, and currency with next-intl formatters. Localize metadata.

# Dark mode (next-themes)

- `ThemeProvider` with `attribute="class"`, `defaultTheme="system"`, `enableSystem`, `disableTransitionOnChange`. Add `suppressHydrationWarning` on `<html>`.
- Colors only from tokens that define both light and dark values.
- Components reading `useTheme` are client leaves and handle the unmounted state. Prefer CSS-only theming.
