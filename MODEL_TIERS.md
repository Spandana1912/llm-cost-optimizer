# Meterline – Model Tiers and Pricing Catalogue

## 1. Overview

Meterline maintains a structured model catalogue to estimate monthly Large Language Model (LLM) API costs across multiple providers. The catalogue stores model metadata, pricing information and optimization-related attributes used by the cost calculation engine.

All standard input and output prices are represented in USD per one million tokens (MTok).

The catalogue is maintained in `lib/models.ts`, while `lib/engine.ts` uses these values to calculate estimated monthly costs.

## 2. Supported Providers

Meterline currently includes models from six providers:

| Provider | Coverage |
|---|---|
| OpenAI | GPT model family |
| Anthropic | Claude model family |
| Google | Gemini model family |
| Mistral | Mistral and Ministral model families |
| DeepSeek | DeepSeek V4 model family |
| Together AI | Hosted open-weight model families |

## 3. Model Tier Classification

Meterline uses five internal tiers to organize models for comparison. These are application-level classifications, not official provider categories.

| Tier | Description |
|---|---|
| Flagship | High-end models intended for complex reasoning and demanding workloads. |
| Upper Mid-tier | Models balancing advanced capabilities and operating cost. |
| Mid-tier | General-purpose models intended for a balance of capability and affordability. |
| Lower-cost | Economical models suitable for cost-sensitive and high-volume workloads. |
| Third tier | Additional models included for broader catalogue coverage and comparison. |

The tier assigned to each model is maintained in the `tier` field of `lib/models.ts`.

## 4. Pricing Attributes

Each model entry contains the following pricing attributes where applicable:

| Attribute | Description |
|---|---|
| `inputPrice` | Cost per one million input tokens. |
| `outputPrice` | Cost per one million output tokens. |
| `cacheReadPrice` | Cost of reading cached input tokens. |
| `cacheWritePrice` | Cost of writing input tokens to cache. |
| `batchDiscount` | Provider-supported batch processing discount. |
| Peak pricing | Additional peak-period pricing fields for applicable DeepSeek models. |

Pricing fields that are unavailable or unsupported are represented as `null` rather than treated as zero-cost features.

## 5. Optimization Support

The pricing catalogue supports the following cost optimization calculations:

- **Prompt caching:** Estimates savings from repeated input prefixes using applicable cache read and write prices.
- **Batch processing:** Applies the configured batch discount to eligible workloads.
- **Model downgrade:** Estimates the cost of shifting a portion of requests to a lower-priced model.
- **Smart routing:** Estimates costs when a portion of workload traffic is routed to another model.
- **Discount assumptions:** Supports an additional configurable 20% discount scenario in the calculator.

The availability of caching and batch processing depends on the pricing attributes defined for each model.

## 6. Pricing Sources

The catalogue uses provider pricing documentation as its primary reference. Pricing should be checked against the relevant provider documentation before making purchasing or deployment decisions.

| Provider | Official pricing source |
|---|---|
| OpenAI | https://developers.openai.com/api/docs/pricing |
| Anthropic | https://platform.claude.com/docs/en/about-claude/pricing |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing |
| Mistral | https://docs.mistral.ai/inference/pricing |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing/ |
| Together AI | https://www.together.ai/pricing |
| Together AI model documentation | https://docs.together.ai/docs/serverless/models |

## 7. Pricing Assumptions and Limitations

- Prices are stored in USD per one million tokens unless otherwise specified.
- Provider pricing may change, so catalogue values should be periodically reviewed.
- Actual costs may vary based on context length, model version, provider region, caching eligibility, batch processing and negotiated pricing.
- DeepSeek pricing can vary by peak and off-peak periods; the catalogue includes separate fields where applicable.
- The model comparison feature ranks models using standard input and output pricing. It does not establish equivalent model quality or performance.
- Estimated savings are projections based on the workload volumes and pricing assumptions entered into Meterline. They are not guaranteed savings.

## 8. Implementation References

The model catalogue and calculation logic are maintained in:

- `lib/models.ts` – Model metadata, provider information, tier classifications and pricing attributes.
- `lib/engine.ts` – Monthly cost calculations and optimization logic.
- `components/ModelComparison.tsx` – Comparison of the three lowest-cost models for each configured workload.

---

**Pricing reference note:** This document describes the catalogue structure and its pricing sources. The actual numerical values used by Meterline are maintained in `lib/models.ts` and should be checked against the provider sources when updated.