# Project Retrospective — Meterline

## 1. What went well and what are you proudest of shipping?

Shipping an end-to-end, working LLM cost calculator with a tested pricing engine, Gemini-powered natural-language intake, shareable Supabase reports, dynamic Open Graph images, and lead capture within a four-day build window is what I am proudest of. Separating the pricing catalogue (`lib/models.ts`) from the calculation engine (`lib/engine.ts`) kept the math deterministic and easy to unit-test early on, which paid off when wiring up the multi-workload UI and the model comparison table. Moving from a raw calculator to a shareable `/r/[id]` report with a custom Open Graph preview image also turned a single-player utility into something a developer can drop straight into a Slack thread or pull request to justify a model switch.

## 2. What was the hardest technical or product challenge?

The hardest part was keeping the optimization math honest when multiple levers stack together. A naive implementation that multiplies percentages independently overcounts savings—for example, applying both a 50% downgrade and a 60% smart-routing split would imply routing 110% of requests. Enforcing non-overlapping downgrade and routing shares in `lib/engine.ts` and ensuring cached input tokens are never double-counted as standard input tokens required careful boundary checks and 20 dedicated unit tests. On the product side, customer interviews revealed a sharp divide between people paying for a flat ChatGPT subscription and engineers paying per-token API bills. Distinguishing quality constraints ("must stay frontier" vs. "cheapest that works") became essential so the comparison table never recommends an unusable toy model just because it is cheap.

## 3. Share a real input that broke an early AI intake prompt and how you fixed it.

An early intake prompt broke on this real multi-workload description: *"We run a coding assistant on Claude for about 40k requests a month, plus a cheap classifier for support tickets—maybe 200k calls, super short."* With the initial prompt, Gemini wrapped the JSON in Markdown code fences, invented a nonexistent model ID (`claude-3-5-sonnet-latest` instead of our catalogue IDs), and omitted `downgradeModelId` and `routeModelId` because the user didn't mention routing. That caused `JSON.parse` and Zod validation to fail with a 502 error. I fixed it by: (1) setting `responseMimeType: "application/json"` in the Gemini request config, (2) injecting the exact `availableModels` JSON list into the prompt, (3) adding explicit rules requiring `downgradeModelId` and `routeModelId` to fall back to the primary `modelId` when unused, and (4) validating every returned model ID against `models` in `lib/models.ts` with a clear manual-form fallback on any error.

## 4. AI-Use Disclosure

AI tools were used as coding and drafting assistants throughout this project, with all final architecture, pricing verification, and code integration owned by me:

- **Cost calculation engine:** An AI assistant drafted the initial `monthlyCost` formula structure, which I rewrote and expanded into `lib/engine.ts` (`monthlyCost` and `monthlyModelCost`) with strict non-negative validation, non-overlapping downgrade/routing math, and 20 Vitest unit tests.
- **UI & API scaffolding:** AI assisted with boilerplate for Next.js App Router API routes (`/api/intake`, `/api/reports`, `/api/leads`), Zod schemas, and Tailwind editorial styling, which I reviewed, debugged, and wired to Supabase and Resend.
- **In-app AI feature:** Meterline itself calls Google Gemini (`app/api/intake/route.ts`) to parse plain-English workload descriptions into structured JSON, strictly validated by Zod before entering the calculator.
- **Pricing & interviews:** All provider prices in `PRICING_SOURCES.md` and `lib/models.ts` were checked against official documentation, and all customer interviews in `CUSTOMER_CONVERSATIONS.md` were conducted directly with real interviewees.

## 5. What would you do differently with another week?

With another week, I would replace the in-memory per-IP rate limiter with Upstash Redis so rate limits persist cleanly across Vercel serverless cold starts, and verify a custom sending domain in Resend so lead report emails can be delivered to any external user rather than only the account owner's test address. I would also add automated Playwright end-to-end tests covering the full intake-to-report-to-lead flow, and run a 10,000-requests/day load test against Supabase and `/api/reports` to validate connection pooling and latency under burst traffic. Finally, I would add a live token-log CSV/JSON importer (for OpenAI and Anthropic usage exports) so teams don't have to estimate average token counts manually.
