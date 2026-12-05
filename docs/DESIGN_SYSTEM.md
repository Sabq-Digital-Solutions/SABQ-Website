---
name: "SABQ — سَبْق Design System"
description: "Arabic-first RTL editorial and architectural design system for SABQ, a custom software development and digital solutions company."
---

## Overview

**سَبْق | SABQ** ("برمجة بتسبق السوق بخطوة") is an Arabic-first digital solutions and custom software engineering company.

- **Directionality:** Strict `dir="rtl"` (`lang="ar"`) with logical CSS properties, mirrored directional iconography, and `dir="ltr"` inline spans for English technical identifiers.
- **Colors (Light):** Cream (`#F3EFE7`) background, White (`#FFFFFF`) elevated panels, Mist (`#D9DED1`) 1px borders, Deep Green (`#12302F`) text, Brand Green (`#1B3F40`) primary (`#12302F` hover), Forest (`#2C5C5D`) secondary/muted text, and Gold Accent (`#FFD60A`, bright `#FFE033`, soft `#FFF6BD`, deep `#D4B000`). Status: Success `#2C5C5D`, Warning `#A66A1F`, Error `#BA1A1A`.
- **Colors (Dark):** Neutral Charcoal (`#171B1B`) background, Elevated Dark (`#222928` secondary and `#303A38` elevated) layered surfaces, Cream (`#F3EFE7`) foreground, `#C5C9C2` muted text, and Gold (`#FFD60A`) primary/accent (`#D4B000` hover, `#12302F` on-primary/on-accent). Soft highlight badges adapt to `#303A38` with `#FFD60A` foreground. Status: Success `#8FB8A6`, Warning `#F5B942`, Error `#FFB4AB` (`#690005` foreground).
- **Elevation & Shapes:** Tonal surface layering with crisp 1px borders (no `backdrop-blur` glassmorphism). Corner radii: `6px` (`sm`), `10px` (default), `14px` (`md`), `20px` (`lg`), `28px` (`xl`), `9999px` (`full`).
- **Typography:** Self-hosted `Thmanyah Serif Display` (`300`, `400`, `500`, `600`, `700`) with `Changa` fallback until font files are provided.
- **Motion:** `cubic-bezier(0.22, 1, 0.36, 1)` (`150ms` micro-hover, `240ms` tab-switch, `280ms` accordion, `500ms` scroll reveal), respecting `prefers-reduced-motion: reduce`.

## Tailwind CSS v4 Canonical Class Rules

Always use canonical Tailwind v4 utility classes so `tailwindcss(suggestCanonicalClasses)` stays clean across all pages:
- **Radii:** Use `rounded-sm` (`6px`), `rounded-[10px]` (`10px`), `rounded-md` (`14px`), `rounded-lg` (`20px`), `rounded-xl` (`28px`), and `rounded-full` (`9999px`) instead of `rounded-[6px]`, `rounded-[14px]`, `rounded-[20px]`, or `rounded-[28px]`.
- **Logical Positioning:** Use `inset-s-*` / `inset-e-*` instead of `start-*` / `end-*`.
- **Aspect Ratio & Line Height:** Use `aspect-video` instead of `aspect-16/9`, and `leading-tight` instead of `leading-[1.25]`.
- **Spacing & Opacity Scales:** Use numeric spacing scale tokens (e.g., `h-13` for `52px`, `min-h-15.5` for `62px`, `h-19` for `76px`, `w-90` / `max-w-90` for `360px`, `min-h-105` for `420px`, `min-h-122.5` for `490px`, `min-h-135` for `540px`, `min-h-150` for `600px`) and integer opacity modifiers (`text-cream/4`, `text-cream/5`) instead of arbitrary bracketed values.
- **Line Heights:** Use numeric scale line heights (`leading-5.5` for `22px`, `leading-6.5` for `26px`, `leading-7` for `28px`, `leading-7.5` for `30px`, `leading-10.5` for `42px`) instead of `leading-[*px]`.
