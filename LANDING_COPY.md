# Meterline – Landing Page Copy

## Hero Section

**Headline:**
Understand your LLM spend. Optimize every token.

**Subheadline:**
Estimate monthly AI API costs, compare models across providers and discover practical ways to reduce your LLM spending.

**Primary CTA:** Start optimizing

**Secondary CTA:** Explore the calculator

## Problem Statement

### AI costs shouldn't be a guessing game.

When applications use multiple LLM providers, models and workloads, understanding monthly API expenses becomes difficult.

Token usage, model pricing, caching and routing decisions can all influence the final bill.

Meterline brings these factors together in one cost analysis workflow.

## Social Proof *(Mocked — placeholder copy for launch validation)*

> **Note:** The testimonials and metrics below are **mocked placeholders** illustrating target customer outcomes. They are not real customer quotes.

- *"We cut our monthly support-bot bill from \$3,400 to \$1,150 in one afternoon by enabling prompt caching and routing simple FAQs to a smaller model."* — **Alex R., Founding Engineer (Mocked)**
- *"Having a shareable `/r/` cost report made it trivial to get sign-off from our CTO to switch two background jobs off a flagship model."* — **Priya M., Staff ML Engineer (Mocked)**
- *"Meterline showed us that 80% of our spend came from one summarization pipeline with an uncached 4k-token system prompt."* — **Sam K., Head of AI (Mocked)**

## Features

### 1. Workload Cost Calculator
Configure monthly requests, input tokens, output tokens, task type and quality requirement to estimate your current API expenditure.

### 2. AI-Assisted Workload Intake
Describe your application workload in plain English and use Gemini-powered analysis to generate a structured workload configuration.

### 3. Quality-Aware Model Comparison
Compare model pricing across supported providers and see the three lowest-cost alternatives that match your workload's quality tier.

### 4. Cost Optimization Strategies
Explore potential savings in sequence:
1. Prompt caching.
2. Batch processing.
3. Model downgrading.
4. Smart routing.
5. Configurable 20% volume discount assumptions.

### 5. Shareable Cost Reports
Generate a unique `/r/[id]` report URL containing workload details, estimated costs and potential savings.

### 6. Lead Capture & Price-Drop Alerts
Submit contact details alongside a report for a deeper review, or subscribe to price-drop alerts when estimated savings are under \$50/month.

## How It Works

**Step 1 – Configure your workload**
Select a model, task type, and quality requirement, and enter monthly requests and token counts (or use AI intake).

**Step 2 – Analyze costs**
Meterline calculates estimated baseline and optimized monthly expenditure across five cumulative levers.

**Step 3 – Explore alternatives**
Compare the three lowest-cost models that satisfy your quality requirement.

**Step 4 – Share your report**
Save the calculation and generate a shareable `/r/[id]` report.

## Frequently Asked Questions (FAQ)

### 1. Is my data stored?
Your workload configuration is saved locally in your browser (`localStorage`) so you don't lose your work on refresh. When you click **Save & Share Report**, only your model names, token/request volumes, and cost totals are saved to Supabase to power the `/r/[id]` link—no email address is stored on reports. If you submit the lead form or price-drop alert, your email is stored privately in Supabase and never shown on public pages.

### 2. How accurate is this?
Meterline uses published standard API pricing per million tokens from OpenAI, Anthropic, Google, Mistral, DeepSeek, and Together AI (documented in `PRICING_SOURCES.md`). Estimates are directionally accurate for planning, but actual invoices can differ due to long-context pricing tiers, peak/off-peak windows (such as DeepSeek), custom enterprise discounts, or prompt-cache hit rates.

### 3. Which providers and models are supported?
The catalogue covers 19 models across OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, and Together AI, spanning Flagship, Upper Mid-tier, Mid-tier, and Lower-cost tiers.

### 4. Will recommending a cheaper model hurt my output quality?
Not if you set your quality requirement. Meterline filters the top-3 comparison by your chosen tier—`must stay frontier`, `good enough is fine`, or `cheapest that works`—and explains why each alternative fits.

### 5. Can I share a cost report with my team?
Yes. Clicking **Save & Share Report** creates a permanent `/r/[id]` URL with a dynamic social preview card so you can drop the breakdown into Slack, Notion, or a GitHub pull request.

## Call to Action

### Make every token count.

Understand your current LLM costs, explore optimization opportunities and make better-informed model decisions.

**CTA:** Start optimizing with Meterline

## Footer Copy

Meterline – LLM Cost Intelligence

Estimated costs are based on the pricing catalogue and workload assumptions configured in the application. Actual provider charges may vary.
