# Meterline — LLM Cost Intelligence

**Understand your LLM spend. Optimize every token.**

Meterline is an LLM cost analysis and optimization platform that helps developers and teams understand their monthly API expenditure, compare model pricing across providers, and estimate potential savings through practical optimization strategies.

<p align="center">
  <a href="https://llm-cost-optimizer-liart.vercel.app">
    <strong>Live Demo →</strong>
  </a>
  &nbsp;·&nbsp;
  <strong>Demo Video (2–3 min):</strong> <em>(https://drive.google.com/file/d/1J703SJV-_7nwZXiicuIq6wsdujx8baVr/view?usp=drive_link)</em>
</p>

## Screenshots

### Dashboard

Model your workloads, configure optimization assumptions, and view estimated monthly costs.

![Meterline Dashboard](public/screenshots/dashboard.png)

### Model Comparison

Compare the three lowest-cost model alternatives for each workload using identical request and token volumes.

![Model Comparison](public/screenshots/model-comparison.png)

### Shareable Cost Report

Generate a public report containing workload details, baseline costs, optimized costs, and estimated savings.

![Shared Report](public/screenshots/shared-report.png)

## Features

- **LLM Cost Calculator:** Estimate monthly API expenditure using model pricing, request volumes, and token usage.
- **AI Workload Intake:** Describe an application in plain English and use Gemini to estimate workload parameters.
- **Optimization Engine:** Estimate savings through prompt caching, batch processing, model downgrading, and smart routing.
- **Multi-provider Model Catalogue:** Compare pricing across OpenAI, Anthropic, Google, Mistral, DeepSeek, and Together AI.
- **Top-three Model Comparison:** Identify lower-cost alternatives for each configured workload.
- **Shareable Reports:** Save cost analyses to Supabase and generate public report URLs.
- **Lead Capture:** Collect inquiries associated with reports and store them securely in Supabase.
- **Email Integration:** Use Resend to send lead confirmation emails when sender configuration permits.
- **Responsive Interface:** Warm editorial design with interactive workload configuration and cost summaries.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | Next.js 16, React 19, TypeScript |
| Styling | Tailwind CSS, custom CSS |
| AI Integration | Google Gemini API |
| Database | Supabase, PostgreSQL |
| Validation | Zod |
| Email | Resend |
| Testing | Vitest |
| Deployment | Vercel |
| CI | GitHub Actions |

## Optimization Strategies

Meterline evaluates four optimization approaches:

1. **Prompt caching:** Reduce costs for repeated prompt prefixes when supported by the selected model.
2. **Batch processing:** Apply available batch pricing discounts to eligible workloads.
3. **Model downgrading:** Shift a configurable share of requests to lower-cost models.
4. **Smart routing:** Route a configurable share of requests to alternative models.

Savings are estimates based on configured assumptions and catalogue pricing. Actual savings depend on workload characteristics, model quality requirements, provider availability, and negotiated pricing.

## Architecture

```text
                 User
                  |
                  v
          Next.js Dashboard
                  |
       +----------+-----------+
       |          |           |
       v          v           v
   Calculator   Gemini     Model Pricing
       |        Intake       Catalogue
       |          |           |
       +----------+-----------+
                  |
                  v
          Optimization Engine
                  |
          +-------+-------+
          |               |
          v               v
      Cost Results    Model Comparison
          |
          v
      Report API
          |
          v
        Supabase
          |
          v
    Public Report Page
          |
          v
      Lead Capture
          |
      +---+---+
      |       |
      v       v
   Supabase  Resend
```

### Data and Cost Boundaries

- Model pricing is maintained in the application catalogue.
- Workload calculations are performed by the optimization engine.
- Gemini is used for natural-language workload estimation.
- Supabase stores reports and lead submissions.
- Resend handles email delivery when configured.
- API keys and database credentials are accessed through server-side environment variables.

## Getting Started

### Prerequisites

- Node.js 24 or compatible supported version
- npm
- Supabase project
- Google Gemini API key
- Resend API key (for email integration)

### Installation

Clone the repository:

```bash
git clone https://github.com/Spandana1912/llm-cost-optimizer.git
cd llm-cost-optimizer
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key

SUPABASE_URL=your_supabase_project_url
SUPABASE_SECRET_KEY=your_supabase_secret_key

RESEND_API_KEY=your_resend_api_key
RESEND_FROM_EMAIL=your_verified_sender_email
```

Use your own credentials. Never commit `.env.local` or expose secret keys in client-side code.

### Database Setup

Create the following tables in your Supabase PostgreSQL database:

- `reports` — stores workload configurations and cost analysis results.
- `leads` — stores submitted inquiries and optional report associations.
- `daily_usage` — tracks global daily AI intake calls (`usage_date` date primary key, `call_count` integer) to enforce the daily LLM spend cap.

Enable Row Level Security on all tables. The application accesses the database through its server-side Supabase client.

### Run Locally

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Testing and Validation

Run the available checks:

```bash
npm test
npm run lint
npx tsc --noEmit
npm run build
```

Continuous integration runs project checks through GitHub Actions.

## Deployment

Meterline is deployed using Vercel.

**Production URL:** https://llm-cost-optimizer-liart.vercel.app

Configure the required environment variables in Vercel before deployment.

## Decisions

Five key engineering and product trade-offs made during this build:

1. **Static TypeScript pricing catalogue (`lib/models.ts`) vs. live provider scraping:** Provider pricing pages change formats frequently and lack a unified API. A typed catalogue keeps calculations deterministic, fast, and auditable against `PRICING_SOURCES.md`, at the cost of requiring periodic manual updates.
2. **Non-overlapping downgrade and smart routing shares:** Stacking percentages naively can overstate savings past 100%. `lib/engine.ts` applies caching and batching first, then ensures downgrade and routing shares never overlap, giving conservative, defensible estimates.
3. **Server-side Supabase secret key with RLS vs. client-side anon key:** Keeping all database writes in Next.js Route Handlers (`/api/reports`, `/api/leads`, `/api/intake`) prevents browser-side tampering and keeps lead emails private while allowing public read access to `/r/[id]`.
4. **Structured Gemini JSON + Zod validation with manual fallback:** Natural-language intake is helpful for onboarding, but LLMs can hallucinate model IDs or invalid numbers. Strict Zod validation (`lib/intake-schema.ts`) and a catalogue ID check reject bad outputs and fall back cleanly to the manual calculator.
5. **Global daily Supabase cap + in-memory per-IP rate limit vs. Redis:** To prevent runaway Gemini API bills without adding Redis infrastructure during MVP validation, `/api/intake` pairs an in-memory per-IP limiter with a global daily counter in Supabase (`daily_usage`).

## Current Limitations

- Optimization results are estimates, not guaranteed production savings.
- In-memory API rate limits are instance-local and are not a substitute for distributed rate limiting.
- Resend's onboarding sender restricts recipients until a sending domain is verified.
- Model comparisons use catalogue pricing and do not independently evaluate model output quality.
- Provider pricing and availability can change; catalogue values should be refreshed as providers update their rates.

## Project Structure

```text
llm-cost-optimizer/
├── app/
│   ├── api/
│   │   ├── intake/
│   │   ├── reports/
│   │   └── leads/
│   ├── r/
│   │   └── [id]/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── ModelComparison.tsx
├── lib/
│   ├── engine.ts
│   ├── models.ts
│   ├── intake-schema.ts
│   └── supabase.ts
├── public/
│   └── screenshots/
├── .github/
│   └── workflows/
├── README.md
└── package.json
```

## Project Documentation

Additional project documentation is available in the repository:

- `MODEL_TIERS.md`
- `ARCHITECTURE.md`
- `UNIT_ECONOMICS.md`
- `METRICS.md`
- `GTM.md`
- `TESTS.md`
- `CUSTOMER_CONVERSATIONS.md`
- `LANDING_COPY.md`
- `RETRO.md`

## License

This project is developed as an independent software project.
