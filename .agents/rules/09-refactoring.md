---
trigger: manual
description: Rules for refactoring, auditing business logic, and reviewing existing code. Use only when asked to refactor or audit.
---

# Refactoring

## Process

- No big-bang rewrites. Work one feature at a time; every commit passes `typecheck` and `lint`.
- Do NOT change user-facing behavior during a refactor unless the plan explicitly says so.
- Before touching a feature, read it fully: routes, components, hooks, services, actions, schemas, types.
- Any rule violation not fixed in the current milestone is logged in `docs/tech-debt.md` with file path, rule broken, and reason deferred.

## Module Boundaries

- On a cross-feature import, move the shared code to `shared/` first, then update all imports.
- `shared/` must NEVER import from a feature.
- When merging or splitting features, document in the plan what moved and where.

## Business Logic Understanding

- Before judging logic, build a Domain Map: entities, fields and states, allowed transitions, roles, permissions.
- Trace each user flow end to end: UI event, validation, action, backend call, cache invalidation (server and client), UI update.
- Do NOT assume intent. If behavior is ambiguous, list it under "Questions for the owner" instead of "fixing" it.
- Every finding includes: file and line, current behavior, expected behavior, severity (critical/high/medium/low), and a concrete scenario that triggers it.
- Look for: missing or duplicated validation, client-only validation, missing authorization, invalid state transitions, race conditions, stale cache after mutations, inconsistent status values, duplicated business rules across features, hard-coded business values, unhandled empty/error states, off-by-one and date/timezone/locale errors.
- Business rules live in `lib/services` or `lib/utils`, never in UI components.

## UI Understanding

- Inspect the design tokens in `globals.css` and the components in `shared/ui` and `shared/components` first. They are the source of truth.
- If a browser/screenshot tool is available, review pages in light, dark, LTR, RTL, and mobile. If not, say so in the report instead of judging visuals from code alone.
- Compare each page with the design system: tokens, typography, spacing, radius, shadows, variants, skeleton match, state coverage.
- Record each inconsistency with page, component, deviation, and the proposed fix using an existing component or variant.
- Do not create new components or tokens during the audit. Extend existing ones when fixing.

## Reporting

- Every audit and milestone ends with a report: checked, found, fixed, deferred, rule exceptions.
