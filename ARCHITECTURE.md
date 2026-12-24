# Meterline – System Architecture

## 1. Overview

Meterline is a web-based LLM cost optimization application built using Next.js, TypeScript and managed backend services.

The system allows users to configure AI workloads, estimate monthly API expenditure, compare model pricing, explore optimization strategies and generate shareable reports.

## 2. Technology Stack

| Component | Technology | Responsibility |
|---|---|---|
| Frontend | Next.js 16, React 19 | User interface and application routing |
| Language | TypeScript | Type-safe application development |
| Styling | Tailwind CSS and application styles | Responsive interface |
| Model catalogue | TypeScript | Provider and model pricing information |
| Cost engine | Custom TypeScript engine | Monthly cost and savings calculations |
| AI intake | Google Gemini API | Natural-language workload analysis |
| Database | Supabase PostgreSQL | Report and lead persistence |
| Hosting | Vercel | Application deployment and API execution |
| Email | Resend | Confirmation email delivery |
| Validation | Zod | API input and output validation |
| Testing | Vitest | Automated calculation and validation tests |
| CI | GitHub Actions | Automated checks during repository updates |

## 3. High-Level Architecture

```mermaid
flowchart TD
    U[User] --> FE[Next.js Frontend]

    FE --> CALC[Workload Calculator]
    FE --> AI[AI Intake]

    AI --> GEM[Google Gemini API]
    GEM --> AI

    CALC --> ENGINE[Cost Optimization Engine]
    ENGINE --> CATALOG[Model Pricing Catalogue]

    FE --> REPORT[Reports API]
    REPORT --> DB[(Supabase PostgreSQL)]

    FE --> LEAD[Lead Capture Form]
    LEAD --> LEADS[Leads API]
    LEADS --> DB

    LEADS --> EMAIL[Resend Email Service]

    REPORT --> PUBLIC[Public Report Page]
    DB --> PUBLIC
```

## 4. Main Application Components

### Frontend

The Next.js application provides the workload configuration interface, AI intake, cost overview, model comparisons and public report pages.

The frontend communicates with backend API routes for report creation and lead submissions.

### Model Pricing Catalogue

`lib/models.ts` maintains model information, provider names, tier classifications and pricing attributes.

The catalogue includes input, output, cache and batch pricing where available.

### Cost Optimization Engine

`lib/engine.ts` calculates monthly costs using request volumes and token consumption.

It supports optimization scenarios including caching, batch processing, model downgrade, smart routing and configurable discounts.

### AI Intake

The AI intake component accepts a natural-language description of an AI workload and sends it to the Gemini-powered API route.

The response is validated using Zod before being applied to the calculator.

### Reports API

`app/api/reports/route.ts` validates report data, applies request limits and stores report information in Supabase.

Each saved report receives a unique identifier that can be used to access its public URL.

### Public Report Page

`app/r/[id]/page.tsx` retrieves the saved report and displays workload information, baseline cost, optimized cost and estimated savings.

Social preview metadata and an Open Graph image are generated for sharing.

### Lead Capture

The report page includes a form for users to submit their email, company, role and monthly LLM spend range.

`app/api/leads/route.ts` validates the submission, stores it in Supabase and attempts to send a confirmation email through Resend.

## 5. Data Flow

### Workload Calculation

1. The user configures a workload.
2. The frontend retrieves the selected model's pricing from the catalogue.
3. The calculation engine estimates baseline expenditure.
4. Optimization assumptions are applied.
5. The interface displays optimized costs and estimated savings.
6. Model comparison ranks the three lowest-cost catalogue options for each workload.

### Report Generation

1. The user selects Save & Share Report.
2. The frontend sends workload and calculation data to the Reports API.
3. The API validates the payload.
4. The report is inserted into Supabase.
5. The API returns a unique report URL.
6. The user is redirected to the public report page.

### Lead Submission

1. The user opens a public report.
2. The user submits contact details through the lead form.
3. The Leads API validates the submission.
4. Lead information is stored in Supabase.
5. The API attempts to send a confirmation email through Resend.

## 6. Database Design

### Reports Table

| Field | Type | Purpose |
|---|---|---|
| id | UUID | Unique report identifier |
| models | JSONB | Selected model information |
| volumes | JSONB | Workload request and token volumes |
| baseline_cost | Numeric | Estimated baseline expenditure |
| optimized_cost | Numeric | Estimated optimized expenditure |
| savings | Numeric | Estimated savings |
| savings_percent | Numeric | Percentage reduction |
| created_at | Timestamp | Report creation time |

### Leads Table

| Field | Type | Purpose |
|---|---|---|
| id | UUID | Unique lead identifier |
| email | Text | Contact email |
| company | Text | Optional company |
| role | Text | Optional role |
| monthly_spend_band | Text | Selected monthly spending range |
| report_id | UUID | Associated report |
| created_at | Timestamp | Lead submission time |

### Daily Usage Table (Global LLM Spend Cap)

| Field | Type | Purpose |
|---|---|---|
| usage_date | Date (PK) | UTC calendar day (`YYYY-MM-DD`) |
| call_count | Integer | Total AI intake calls processed that day |

Both `reports`, `leads`, and `daily_usage` have Row Level Security enabled. Application access currently uses the server-side Supabase client with its secret key. This key must never be exposed to the browser.

## 7. Security, Validation, and Daily Spend Cap

Meterline uses the following safeguards:

- Zod schemas validate incoming API payloads.
- Per-IP hourly and daily in-memory rate limits guard `/api/intake`, `/api/reports`, and `/api/leads`.
- **Global daily LLM spend cap:** `app/api/intake/route.ts` enforces a global daily call cap (`GEMINI_DAILY_CAP`, defaulting to `100` calls/day—well under $5/day at Gemini Flash/Hydrogen token rates) tracked in Supabase's `daily_usage` table (with an instance-local in-memory fallback if `daily_usage` is not yet provisioned). **When the cap is hit**, the endpoint refuses the Gemini call with HTTP `429` and returns: `"Daily AI intake limit reached. Please use the manual workload form."` so users can still use the full calculator without incurring API spend.
- Server-side environment variables protect service credentials.
- Report and lead database tables have Row Level Security enabled.
- Public reports expose workload and cost information, not lead contact details.
- Environment files containing credentials must remain excluded from Git.

## 8. Cost Boundaries

Meterline has two distinct cost categories.

### Application Operating Costs

These include hosting, database operations, Gemini API usage, email delivery and bandwidth.

### User LLM Cost Estimates

These are calculated locally by the cost engine using the pricing catalogue and user-provided workload assumptions.

Meterline does not execute or proxy the user's production LLM requests as part of the current calculator workflow. Therefore, estimated customer API expenditure is separate from Meterline's own operating costs.

## 9. Scaling to 10,000 Reports per Day

Supporting 10,000 reports per day would require additional capacity planning and testing.

The average request rate at that volume is approximately:

10,000 / 86,400 = 0.116 reports per second.

However, average throughput alone is insufficient for capacity planning because traffic may arrive in bursts.

Potential improvements include:

- Replacing in-memory rate limits with Redis or another shared rate-limiting service.
- Adding database indexes for frequently queried report identifiers and timestamps.
- Monitoring Supabase connection and query performance.
- Using caching for frequently accessed public reports where appropriate.
- Monitoring Vercel function duration, concurrency and bandwidth.
- Adding observability for API errors, latency and database failures.
- Introducing asynchronous processing for operations that do not need to block report creation.

The current application has not been load-tested at 10,000 reports per day. This section describes the proposed scaling approach, not a verified capacity claim.

## 10. Deployment and CI/CD

The application is hosted on Vercel and connected to the GitHub repository.

GitHub Actions runs automated checks when changes are pushed. The workflow includes the project's configured linting, type checking, tests and build verification.

Production deployment is handled through Vercel.

## 11. Conclusion

Meterline uses a modular architecture that separates workload configuration, pricing data, cost calculations, AI intake, persistence and email delivery.

Managed services simplify initial deployment, while the separation of the pricing catalogue and calculation engine supports future provider expansion.

The architecture is suitable for the current early-stage product, with distributed rate limiting, monitoring and load testing identified as important improvements before larger-scale adoption.