# Build Log — Meterline

## Day 1 — 2026-12-19

**Hours worked:** 0

**Shipped today:** No code or documentation shipped; project had not started yet.

**Learned:** N/A (pre-project day).

**Stuck on:** Nothing.

**Tomorrow:** Prepare workspace and plan initial repository setup.

## Day 2 — 2026-12-20

**Hours worked:** 0

**Shipped today:** No code shipped; repository initialization scheduled for 2026-12-21.

**Learned:** N/A (pre-project day).

**Stuck on:** Nothing.

**Tomorrow:** Initialize the Next.js repository and set up the project structure.

## Day 3 — 2026-12-21

**Hours worked:** 3

**Shipped today:** Initialized the Next.js project and Git repository (`85797ff`), configured TypeScript and Tailwind CSS, and planned the core cost calculation module.

**Learned:** Understood the Next.js App Router project structure and how TypeScript configurations interact with ESLint.

**Stuck on:** Resolving initial ESLint and TypeScript configuration questions before adding tests.

**Tomorrow:** Implement the monthly cost calculation function, add Vitest unit tests, configure CI, and start customer interviews.

## Day 4 — 2026-12-22

**Hours worked:** 7

**Shipped today:** Implemented the initial `monthlyCost` function with Vitest unit tests (`7bd9404`), configured GitHub Actions CI (`938f494`), fixed TypeScript/CommonJS config issues for Vercel deployment, documented provider pricing in `PRICING_SOURCES.md`, and conducted initial customer conversations in `CUSTOMER_CONVERSATIONS.md`.

**Learned:** How GitHub Actions automates lint, type-check, and Vitest runs; how Vercel builds Next.js apps; and the gap between flat ChatGPT subscriptions and metered LLM API buyers.

**Stuck on:** Reaching a third qualifying API-paying customer interviewee and finalizing the full multi-lever optimization engine.

**Tomorrow:** Build the full typed model catalogue, optimization engine, multi-workload dashboard, and Gemini AI workload intake.

## Day 5 — 2026-12-23

**Hours worked:** 5

**Shipped today:** Completed the typed model pricing catalogue (`lib/models.ts`) and full optimization engine (`lib/engine.ts`) with caching, batching, non-overlapping downgrade/routing, and 20% discount support (`bd9f70b`). Built the multi-workload dashboard with `localStorage` persistence (`be8fc59`), integrated Gemini AI workload intake with Zod validation (`1cd1bcc`, `18d9fa4`), and wrote `PROMPTS.md`.

**Learned:** How to constrain LLM JSON output with `responseMimeType: "application/json"` and Zod validation so invalid model IDs never enter the calculator state.

**Stuck on:** Early intake prompts returned Markdown fences and omitted optional model IDs; resolved by tightening prompt rules and adding catalogue ID checks.

**Tomorrow:** Add Supabase shareable reports (`/r/[id]`), lead capture with Resend email, top-3 model comparison, editorial redesign, and full project documentation.

## Day 6 — 2026-12-24

**Hours worked:** 8

**Shipped today:** Built Supabase shareable reports at `/r/[id]` with dynamic Open Graph images (`da31818`), lead capture form and Resend email integration (`164ad5f`), top-3 model comparison (`7fc139c`), warm editorial UI redesign (`1d8b1a2`, `29261a8`), and dashboard screenshots (`ae98078`). Fixed audit blockers and spec gaps: added full `/r/[id]` report link in lead emails, global daily AI intake cap (`daily_usage`), 6 task types, 3 quality tiers with tier-aware model comparison reasons, under-$50 price-drop signup, lever order & routing-split notes, and rewrote `RETRO.md`, `TESTS.md`, `METRICS.md`, `GTM.md`, `UNIT_ECONOMICS.md`, `LANDING_COPY.md`, `MODEL_TIERS.md`, `PROMPTS.md`, and `README.md`.

**Learned:** How to combine per-IP rate limiting with a persistent Supabase daily counter to enforce a hard spend cap across serverless instances, and how quality constraints change model recommendations.

**Stuck on:** Waiting on a 3rd qualifying API-paying customer reply, recording the 2–3 minute demo video, and running final Mobile Lighthouse & Vercel live-site checks before the 11:00 PM submission.

**Tomorrow:** Submit final repository, monitor initial launch feedback, and follow up on customer interviews.
