# Meterline – Product Metrics

## 1. Overview

This document defines the metrics used to evaluate Meterline's product performance, user engagement, reliability and early market validation.

Meterline is currently in its early validation stage. The metrics below define what should be measured; they should not be interpreted as actual results unless supported by collected data.

## 2. Acquisition Metrics

These metrics measure how users discover Meterline.

| Metric | Definition |
|---|---|
| Website visitors | Number of unique users visiting the application. |
| Traffic sources | Channels through which users discover Meterline. |
| Landing-page conversion | Percentage of visitors who begin using the calculator. |
| Referral traffic | Visitors arriving through shared links. |

## 3. Activation Metrics

Activation measures whether users experience the core product functionality.

| Metric | Definition |
|---|---|
| Calculator usage | Number of users who configure a workload and calculate costs. |
| AI intake usage | Number of users who submit workload descriptions through AI intake. |
| Report generation | Number of successfully generated shareable reports. |
| Model comparison usage | Number of workloads for which model alternatives are displayed. |

## 4. Engagement Metrics

Engagement indicates whether users continue interacting with Meterline.

- Repeat visitors.
- Workloads configured per user.
- Reports generated per user.
- Shared report visits.
- Frequency of returning to the calculator.

## 5. Conversion Metrics

Conversion measures whether product engagement leads to meaningful business interest.

| Metric | Definition |
|---|---|
| Lead submissions | Number of successfully stored lead records. |
| Lead conversion rate | Leads divided by unique visitors, multiplied by 100. |
| Email delivery success | Successfully delivered confirmation emails divided by attempted emails. |
| Paid conversion | Number of users who eventually become paying customers. |

Paid conversion is a future metric because subscription plans are not currently implemented.

## 6. Reliability and Performance Metrics

Meterline should monitor:

- API success and error rates.
- Report creation success rate.
- Report retrieval latency.
- AI intake response time.
- Database query failures.
- Application availability.
- Lighthouse performance, accessibility and best-practices scores.

## 7. Cost Metrics

Infrastructure efficiency is important because Meterline itself uses AI services.

The following costs should be monitored:

- AI API cost per workload analysis.
- Database cost per stored report.
- Hosting cost per active user.
- Email cost per successful delivery.
- Total monthly operating expenditure.

## 8. Initial Measurement Plan

During early validation, the following events should be recorded where measurement infrastructure is available:

| Event | Purpose |
|---|---|
| `calculator_used` | Measures core calculator adoption. |
| `ai_intake_submitted` | Measures AI feature usage. |
| `report_created` | Measures successful report generation. |
| `report_shared` | Measures sharing activity. |
| `lead_submitted` | Measures business interest. |
| `email_sent` | Measures email workflow activity. |

These are proposed analytics events, not a claim that an analytics tracking system has already been implemented.

## 9. Success Evaluation

Early product success will be evaluated through:

1. Users successfully completing workload calculations.
2. Shareable reports being generated and accessed.
3. Users submitting genuine feedback and contact details.
4. Stable application performance and successful deployments.
5. Evidence of repeat usage and interest in advanced functionality.

## 10. Conclusion

Meterline will use a combination of acquisition, activation, engagement, conversion, reliability and cost metrics to guide product decisions.

The immediate priority is to establish reliable measurement and collect real user data before setting numerical growth targets.