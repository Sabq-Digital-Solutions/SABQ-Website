---
trigger: always_on
description: Feature-based folder architecture and naming conventions
---

# Folder Structure (Feature-Based Architecture)

```
public/assets/ (icons, images, fonts)      # static files served from root URL
src/
├── auth.ts          # NextAuth config
├── env.ts           # Zod-validated env (single source)
├── proxy.ts         # request proxy (middleware.ts if Next < 16)
├── routes.ts        # route path constants
├── assets/          # bundled assets imported in code
├── i18n/
│   ├── messages/<language>.json
│   ├── request.ts · routing.ts · navigation.ts
├── features/<feature-name>/
│   ├── routes/          # page-level components composed by app/
│   ├── components/      # <component-name>.tsx (+ <component-name>.test.tsx)
│   ├── layout/
│   ├── context-store/
│   ├── skeletons/       # <component-name>.skeleton.tsx
│   ├── hooks/           # use-<hook-name>.ts
│   └── lib/
│       ├── constants/   # <scope>.constant.ts
│       ├── schemas/     # <scope>.schema.ts (Zod)
│       ├── types/       # <scope>.types.ts
│       ├── utils/       # <scope>.util.ts
│       ├── services/    # <scope>.service.ts
│       ├── apis/        # <scope>.api.ts · .option.ts · .key.ts
│       ├── dal/         # <scope>.dal.ts ("server-only", auth-checked data access)
│       └── actions/     # <scope>.action.ts ("use server")
├── shared/          # same shape as a feature, plus ui/ (shadcn), but global
└── app/             # routing ONLY
    ├── api/<api-name>/route.ts
    ├── api/auth/[...nextauth]/route.ts
    └── <route>/ page · layout · loading · error · not-found · unauthorized · forbidden
```

## Rules

- `app/` holds routing files only. `page.tsx` and `route.ts` are thin: they render a component from `features/<x>/routes` / `shared/routes`, or call a service from a feature. No business logic in `app/`.
- Code used by ONE feature lives in that feature. Code used by TWO OR MORE features moves to `shared/`.
- A feature must NOT import from another feature, and `shared/` must NEVER import from a feature.
- A page that combines several features is composed in `app/` (or `shared/routes`), which may import from many features. The features themselves stay independent.
- Files and folders: `kebab-case`. Components `PascalCase`. Hooks `useCamelCase` in `use-*.ts` files. One exported component per file.
- Use path aliases (`@/features/...`, `@/shared/...`). No deep relative imports like `../../../`.
- Avoid barrel `index.ts` files. Import from the exact file.
- Use `*.types.ts`, not `*.d.ts` (`.d.ts` is for ambient declarations only).
- Create only the folders that are actually needed. Do not scaffold empty ones.
