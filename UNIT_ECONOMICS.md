# Meterline — Unit Economics

> **Note:** Meterline is at launch stage (no paid billing enabled yet). The figures below are working financial model assumptions with explicit math to test whether the business can scale to $1M ARR.

## 1. Customer Value & Gross Margin

Proposed paid tiers target engineering teams spending $1,000–$20,000/month on LLM APIs:

- **Pro Plan:** **$49/month** ($588 ACV) — saved workloads, price-drop alerts, CSV/log import.
- **Team Plan:** **$199/month** ($2,388 ACV) — shared workspace, PR cost-check integration, weekly spend alerts.
- **Blended Target ACV (50% Pro / 50% Team):** `($588 + $2,388) / 2 = $1,488 / year` (~**$124/month**).

**Variable cost to serve one paying customer per month:**
- Vercel hosting & bandwidth allocation: ~$0.50
- Supabase storage & queries: ~$0.50
- Gemini AI intake (~20 calls/mo at ~$0.002/call): ~$0.04
- Resend transactional emails (~10/mo): ~$0.02
- **Total variable COGS:** ~**$1.06/month** (rounding to **$5/month** with support/overhead buffer).
- **Gross Margin:** `($124 - $5) / $124 = 96%` (conservative **90% gross margin**, or **$1,339 annual gross profit per customer**).

## 2. Customer Acquisition Cost (CAC) by Channel

| Channel | Monthly Spend / Effort | Expected Paid Customers / Mo | Estimated CAC |
|---|---|---|---|
| Organic / Shareable `/r/[id]` loop | $200 (tooling/time) | 10 | **$20** |
| Developer Content & Communities | $600 (writing/sponsorships) | 8 | **$75** |
| Founder-led Outbound / Audits | $1,000 (time + outreach) | 5 | **$200** |
| **Blended CAC** | **$1,800** | **23** | **~$78** |

At **$78 blended CAC** and **$1,339 annual gross profit**, **LTV:CAC** (assuming 24-month average retention = $2,678 gross profit) is **~34:1**, and CAC payback is **< 1 month**. Even if real CAC triples to **$250**, LTV:CAC remains **> 10:1** with a **~2.2-month payback**.

## 3. Funnel Conversion Rates (Assumed)

1. **Calculator Visitor → Saved `/r/[id]` Report:** **20%**
2. **Saved Report → Lead / Consultation Call Request:** **10%**
3. **Call Request → Paying Customer:** **25%**
4. **Net Report-to-Customer Conversion:** `10% × 25% = 2.5%` (40 saved reports per paying customer).
5. **Net Visitor-to-Customer Conversion:** `20% × 2.5% = 0.5%` (200 visitors per paying customer).

## 4. What Must Be True for $1M ARR in 18 Months

- **Customers needed at $1,488 blended ACV:** `$1,000,000 / $1,488 = 672 paying customers` (or **~419 customers** if skewed toward Team at $2,388 ACV).
- **Reports needed over 18 months (at 2.5% report-to-customer):** `672 / 0.025 = 26,880 saved reports` (~**1,493 reports/month** average, ramping from 40/mo in Month 1 to ~3,500/mo by Month 18).
- **Visitors needed per month at steady state (Month 18):** `3,500 / 0.20 = 17,500 monthly visitors`.
- **Three conditions that must hold:**
  1. Teams must trust the `/r/[id]` savings numbers enough to share them internally (driving the 20% save rate and viral loop).
  2. At least 1 in 4 teams with >$1,000/mo in identified savings must convert when offered automated monitoring/alerts.
  3. Monthly churn must stay below **4%** so net customer growth compounds rather than leaking.
