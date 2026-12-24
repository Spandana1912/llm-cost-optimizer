
# Build Log

## Day 1 — 2026-12-21

Hours worked: 3

**Shipped today:** Created the Next.js project, initialized the Git repository, implemented the initial TypeScript cost-calculation function, and configured Vitest for unit testing.

**Learned:** Understood the Next.js project structure, TypeScript functions, and how to write and run unit tests using Vitest.

**Stuck on:** Resolving npm dependency conflicts while installing Vitest and correcting the test file structure.

## Day 2 — 2026-12-22

Hours worked: 7

**Shipped today:** Configured GitHub Actions CI, resolved TypeScript issues, deployed the application to Vercel, documented LLM provider pricing in `PRICING_SOURCES.md`, and created `CUSTOMER_CONVERSATIONS.md` from customer research.

**Learned:** How CI automates linting, TypeScript checks and testing; how Vercel deploys Next.js applications; and how model selection, token consumption and API pricing affect LLM costs.

**Stuck on:** Completing customer interviews with people who actively pay for LLM APIs, verifying pricing differences, and implementing the actual product interface.

## Day 3 — 23 December 2026

**Brief received:** 23 December 2026.

**Hours worked:** 5

**Shipped today:** Completed the typed model pricing catalogue and optimization engine with caching, batch processing, model downgrade, smart routing and discount support. Built the multi-workload cost calculator with localStorage persistence, cost breakdowns and optimization impact visualization. Integrated Gemini-powered AI workload intake with editable extracted values, Zod request and response validation, API rate limits and model catalogue checks. Created `PROMPTS.md` and AI intake validation tests. All tests, ESLint, TypeScript checks and production build passed. Committed and pushed the completed work to GitHub.

**Learned:** Integrated an LLM API into a Next.js application, structured AI-generated responses using Zod, and connected extracted workload data to an existing cost calculation engine.

**Stuck:** No outstanding Day 3 blockers.

**Tomorrow:** Implement database persistence, email capture, workload sharing, accessibility improvements, business documentation and final deployment checks.


## Day 4 – December 24, 2026

**Focus:** Shareable reports, lead capture, model comparison, documentation, and production readiness.

### Work Completed

**1. Shareable Reports**
- Created a Supabase `reports` table to persist optimization results.
- Implemented the reports API to save workload details, model information, baseline cost, optimized cost, and savings.
- Implemented public report pages at `/r/[id]`.
- Added Open Graph image generation and metadata for social sharing.
- Verified report creation and retrieval using Supabase.

**2. Lead Capture and Email Integration**
- Created a Supabase `leads` table with email, company, role, monthly spend band, and associated report ID.
- Implemented the lead capture API with Zod validation and rate limiting.
- Integrated Resend for report-related email delivery.
- Added a lead capture form to the public report page.
- Verified successful lead submission and database persistence.
- Tested email delivery using the registered Resend account email. Sending to other recipients requires domain verification.

**3. Model Comparison**
- Implemented a model comparison component that identifies the three lowest-cost alternatives for a workload.
- Added estimated savings comparisons against the currently selected model.
- Displayed the comparison below the Optimization Impact chart.
- Included limitations explaining that quality differences, caching, batching, routing, and negotiated rates are not included in the comparison.

**4. Documentation**
Created or completed the following project documentation:
- `MODEL_TIERS.md` – Model categories, pricing structure, and provider sources.
- `GTM.md` – Go-to-market strategy and target audience.
- `UNIT_ECONOMICS.md` – Cost structure, revenue assumptions, and scalability.
- `METRICS.md` – Product metrics and measurement strategy.
- `LANDING_COPY.md` – Product positioning and landing page content.
- `ARCHITECTURE.md` – System architecture, data flow, technology stack, and scalability considerations.
- `TESTS.md` – Testing strategy and verification process.
- `RETRO.md` – Project retrospective, technical learnings, and AI-use disclosure.

`CUSTOMER_CONVERSATIONS.md` and `README.md` are also present in the repository.

### Testing and Deployment
- Verified report creation and retrieval through Supabase.
- Verified lead capture and database insertion.
- Successfully tested Resend delivery to the permitted test recipient.
- Verified the production report page and lead capture form.
- Resolved CI lint issues and confirmed the latest GitHub Actions workflow passed.
- Successfully deployed the report and lead capture functionality to Vercel.

### Important Implementation Notes
- API rate limiting currently uses in-memory counters and needs a shared production-grade implementation for distributed serverless instances.
- Resend's onboarding sender restricts delivery to the registered account email until a domain is verified.
- High-concurrency performance has not yet been formally load-tested.

### Commits
- `164ad5f` – `feat: add lead capture form and report email`
- `b571b4b` – Latest verified CI-passing model comparison update.

### Remaining Work
- Capture at least three application screenshots.
- Run Lighthouse mobile audits and record the scores.
- Record a 2–3 minute product demonstration.
- Review README setup instructions, screenshots, demo link, environment variables, and deployment URL.
- Complete final repository and submission checks.

### Time Spent
**Actual hours worked: 6** 

**Day 4 Outcome:** Implemented report sharing, lead capture, email integration, and model comparison; completed the core project documentation and verified the production deployment.