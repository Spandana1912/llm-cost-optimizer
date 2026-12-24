# Meterline — Product Metrics

## North Star Metric

**Weekly Qualified Reports Created (`report_created` with >= $50/mo estimated savings)**

Why: Meterline's core value is turning opaque token bills into an actionable optimization plan that teams can share. A visitor who merely tweaks sliders hasn't committed; a user who saves a `/r/[id]` report with meaningful savings has validated the calculation, wants to share it with a teammate or manager, and is a real candidate for lead conversion.

## Three Input Metrics

1. **Calculator-to-Report Rate:** Percentage of unique calculator sessions that result in a saved `/r/[id]` report. Measures whether the output feels trustworthy enough to share.
2. **AI Intake Completion Rate:** Percentage of users who start an AI intake prompt and apply the extracted workloads into the calculator without hitting a fallback or abandoning.
3. **Report-to-Lead Conversion Rate:** Percentage of `/r/[id]` report views that submit the lead capture form (`lead_submitted`) or price-drop alert.

## What to Instrument First

Instrument three server-side and client-side events before adding any broader analytics:

1. `report_created` (already observable via Supabase `reports` table row count + `savings` column).
2. `ai_intake_submitted` (track success vs. validation/cap fallback in `/api/intake`).
3. `lead_submitted` (already observable via Supabase `leads` table row count + `report_id`).

These three require almost zero extra tooling because `reports`, `daily_usage`, and `leads` already live in Supabase.

## The Number That Would Change Our Direction

**If fewer than 5% of calculator users save a report, OR if >70% of saved reports show under $50/month in savings after 100 reports:**

That would prove we are attracting hobbyists with tiny bills rather than teams with real API spend. In response, we would pivot distribution away from general developer communities toward B2B FinOps/engineering leads and focus on automated SDK/log ingestion rather than manual token estimation.
