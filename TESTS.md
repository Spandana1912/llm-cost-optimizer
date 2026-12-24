# Testing Documentation — Meterline

## 1. Overview

Meterline uses Vitest for automated unit and schema validation tests, alongside ESLint, TypeScript (`tsc --noEmit`), and Next.js production builds in CI. Every test in the suite is listed below by file.

## 2. Commands to Run Tests and Checks

Run from the project root:

```bash
npm test            # Runs all 26 Vitest unit & schema tests
npm run lint        # Runs ESLint across the repository
npx tsc --noEmit    # Runs strict TypeScript type checking
npm run build       # Verifies production Next.js build
```

GitHub Actions (`.github/workflows/ci.yml`) runs `npm ci`, `npm run lint`, `npx tsc --noEmit`, and `npm test` on every push to `main`.

## 3. Test Inventory by File

### `lib/engine.test.ts` (20 tests)

Tests `monthlyCost` in `lib/engine.ts`:

1. Calculates monthly cost without optimizations (`1000` reqs, `1000/1000` tokens, `$10/$30` = `$40`).
2. Calculates cost with prompt caching (`repeatedPrefixShare: 0.5`).
3. Does not double-count cached input tokens when `repeatedPrefixShare` is `1`.
4. Keeps original cost when `repeatedPrefixShare` is `0`.
5. Rejects an invalid cache share (`> 1`).
6. Applies batch discount to the eligible request share (`batchShare: 0.4`, `batchDiscount: 0.5`).
7. Keeps original cost when `batchShare` is `0`.
8. Rejects an invalid batch discount (`> 1`).
9. Calculates cost with model downgrade (`downgradeShare: 0.5`).
10. Calculates cost when 100% of requests use the cheaper downgrade model.
11. Keeps original cost when `downgradeShare` is `0`.
12. Rejects an invalid downgrade share (`> 1`).
13. Calculates cost with smart model routing (`routeShare: 0.5`).
14. Calculates cost when 100% of requests are routed to the cheaper model.
15. Rejects an invalid route share (`> 1`).
16. Prevents routing and downgrade shares from overlapping (`0.5 + 0.5` capped cleanly).
17. Applies a 20% overall discount (`discountRate: 0.2`).
18. Keeps original cost when `discountRate` is `0`.
19. Rejects an invalid discount rate (`> 1`).
20. Combines batch discount and overall 20% discount without losing either.

### `lib/intake-schema.test.ts` (6 tests)

Tests `intakeRequestSchema` and `intakeResponseSchema` in `lib/intake-schema.ts`:

1. Accepts a valid workload description (>= 20 chars).
2. Rejects descriptions shorter than 20 characters.
3. Rejects descriptions longer than 3,000 characters.
4. Accepts a valid structured AI response matching all workload fields.
5. Rejects percentages outside `0–100` (e.g., `repeatedPrefixShare: 120`).
6. Rejects an empty `workloads` array (`min(1)` enforced).

## 4. Manual Integration Checks

The following live flows are verified manually against Vercel, Supabase, and Resend:

- Saving a multi-workload analysis via `POST /api/reports` and opening `/r/[id]`.
- Verifying `/r/[id]/opengraph-image` renders dynamic savings metadata.
- Submitting the lead capture form via `POST /api/leads` and confirming persistence in Supabase.
- Verifying global daily cap and 429 fallback message on `POST /api/intake`.
