# Meterline – Unit Economics

## 1. Overview

Meterline is an early-stage software product designed to help developers and engineering teams estimate and optimize Large Language Model API costs.

Its initial unit economics are driven by infrastructure usage, AI-assisted workload analysis, database operations and email delivery.

At this stage, the product is in its early validation phase. The following analysis identifies the main cost drivers and potential monetization opportunities rather than presenting unverified revenue or profitability figures.

## 2. Infrastructure and Operating Costs

| Component | Purpose | Cost consideration |
|---|---|---|
| Vercel | Application hosting and deployment | Depends on plan, bandwidth and serverless usage. |
| Supabase | Report and lead storage | Depends on database usage and plan limits. |
| Google Gemini API | AI-assisted workload intake | Depends on input and output token consumption. |
| Resend | Confirmation email delivery | Depends on email volume and plan limits. |
| Domain | Product identity and email verification | Depends on domain registration and renewal. |

Meterline currently uses the available free-tier services for its initial deployment. Free-tier availability does not imply unlimited or permanently zero-cost operation.

## 3. Variable Cost Drivers

The main variable costs are:

- **AI intake:** Each workload analysis may consume Gemini API input and output tokens.
- **Database storage:** Generated reports and submitted leads increase storage usage.
- **Hosting:** API requests, serverless execution and traffic contribute to hosting consumption.
- **Email delivery:** Each confirmation email contributes to email usage.
- **Bandwidth:** Public report pages and social preview images contribute to data transfer.

## 4. Revenue Model

Potential future revenue sources include:

| Plan | Potential offering |
|---|---|
| Free | Basic cost calculations and model comparisons. |
| Pro | Advanced optimization analysis and saved reports. |
| Team | Shared reports and team-level workload management. |
| Enterprise | Custom integrations and organization-level reporting. |

These plans are proposed business models and are not currently implemented or generating revenue.

## 5. Unit Economics Framework

The following metrics will be used when sufficient usage and revenue data become available:

**Cost per active user**

Total operating costs / Number of active users.

**Cost per generated report**

Total report-related infrastructure and processing costs / Number of reports generated.

**Lead conversion rate**

Number of converted leads / Total captured leads × 100.

**Gross margin**

(Revenue − Direct service delivery costs) / Revenue × 100.

**Customer acquisition cost (CAC)**

Total acquisition spending / Number of acquired paying customers.

## 6. Scalability Considerations

As usage increases, Meterline will need to monitor:

- Gemini API consumption and request limits.
- Supabase database storage and query performance.
- Vercel serverless execution and bandwidth.
- Email delivery limits and domain verification.
- Rate limiting across multiple application instances.

The current in-memory rate-limiting implementation is suitable as a basic application safeguard but is not a shared distributed rate limiter. A persistent or distributed solution should be considered as traffic grows.

## 7. Break-Even Analysis

Break-even will depend on the eventual subscription price, number of paying customers and monthly operating expenses.

The basic calculation is:

**Break-even customers = Monthly fixed operating costs / Contribution per paying customer**

Contribution per customer is subscription revenue minus the variable cost of serving that customer.

Actual values should be introduced only after pricing and operating costs have been measured.

## 8. Current Financial Position

Meterline is currently in the product development and validation stage.

No recurring subscription revenue, paid customer count, customer acquisition cost or verified lifetime value is assumed in this analysis.

The immediate priority is to validate user demand, measure infrastructure consumption and understand the cost of supporting real workloads before introducing paid plans.

## 9. Conclusion

Meterline's initial architecture uses managed services to reduce operational overhead during early validation. Its long-term unit economics will depend on controlling AI processing costs, managing infrastructure usage and establishing a monetization model that delivers measurable value to users.

The next stage is to collect real usage data and replace assumptions with measured operating costs.