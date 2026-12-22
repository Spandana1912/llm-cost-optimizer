# LLM Provider Pricing Sources

**Last checked:** 2026-12-22  
**Currency:** USD  
**Unit:** USD per 1 million tokens (MTok)  
**Scope:** Public API pricing for text input and output. Prices can vary by context length, processing tier, region, and provider updates.

> **Important:** These are published API prices, not guaranteed final invoice costs. Confirm the provider's pricing page before using the values in a production cost calculation. "Not listed" means the checked public source did not provide a separate value.

---

## Table of Contents

- [1. OpenAI](#1-openai)
- [2. Anthropic Claude](#2-anthropic-claude)
- [3. Google Gemini](#3-google-gemini)
- [4. Mistral](#4-mistral)
- [5. DeepSeek](#5-deepseek)
- [6. Hosted Open Models — Together AI](#6-hosted-open-models--together-ai)
- [Pricing Notes and Assumptions](#pricing-notes-and-assumptions)
- [Sources](#sources)

---

## 1. OpenAI

- **Official pricing:** <https://developers.openai.com/api/docs/pricing>
- **Model documentation:** <https://developers.openai.com/api/docs/models/gpt-6.3-astra>

Prices below use Standard processing and short-context rates (up to 272,000 input tokens).

| Tier | Model | Model ID | Input / 1M | Output / 1M | Cached input / 1M | Cache write / 1M |
| :--- | :--- | :--- | ---: | ---: | ---: | ---: |
| Flagship | GPT-6.3 Astra | `gpt-6.3-astra` | $8.00 | $40.00 | $0.40 | $10.00 (30m), $20.00 (12h) |
| Upper Mid-tier | GPT-6.2 Sol | `gpt-6.2-sol` | $2.00 | $10.00 | $0.10 | $2.50 (30m), $5.00 (12h) |
| Mid-tier | GPT-6.1 Terra | `gpt-6.1-terra` | $1.00 | $5.00 | $0.05 | $1.25 (30m), $2.50 (12h) |
| Lower-cost | GPT-6 Luna | `gpt-6-luna` | $0.10 | $0.50 | $0.01 | $0.125 (30m), $0.25 (12h) |

- **Batch pricing:** 50% of Standard rates for supported models.
- **Important:** GPT-6.3 Astra uses higher Long-context rates when the request exceeds 272,000 input tokens. Long-context pricing applies to the entire request.

---

## 2. Anthropic Claude

- **Official pricing:** <https://platform.claude.com/docs/en/about-claude/pricing>
- **Prompt caching:** <https://platform.claude.com/docs/en/build-with-claude/prompt-caching>

| Tier | Model | Model ID | Input / 1M | Output / 1M | Cache read / 1M | Cache write / 1M |
| :--- | :--- | :--- | ---: | ---: | ---: | ---: |
| Flagship | Claude Fable 5.2 | `claude-fable-5-2` | $8.00 | $40.00 | $0.20 | $10.00 (5m), $16.00 (1h) |
| Upper Mid-tier | Claude Opus 5.6 | `claude-opus-5-6` | $4.00 | $20.00 | $0.20 | $5.00 (5m), $8.00 (1h) |
| Mid-tier | Claude Sonnet 5.6 | `claude-sonnet-5-6` | $2.00 | $10.00 | $0.10 | $2.50 (5m), $4.00 (1h) |
| Lower-cost | Claude Haiku 5.5 | `claude-haiku-5-5` | $0.10 | $0.50 | $0.01 | $0.125 (5m), $0.20 (1h) |

- **Batch pricing:** 50% discount on input and output tokens.
- **Important:** Haiku 5.5 has different rates for prompts exceeding 100,000 tokens:
  - Input: $0.50 / 1M
  - Output: $2.50 / 1M
  - Cache read: $0.05 / 1M
  - Cache write: $0.625 (5m) / $1.00 (1h) per 1M

---

## 3. Google Gemini

- **Official Gemini API pricing:** <https://ai.google.dev/gemini-api/docs/pricing>
- **Google Cloud Model Garden pricing:** <https://cloud.google.com/model-garden/pricing>

Prices below apply to the Gemini Developer API for prompts up to 200,000 tokens. Do not substitute Google Cloud Model Garden rates, as they represent a different serving/pricing context.

| Tier | Model | API Model ID | Input / 1M | Output / 1M | Cached input / 1M | Batch (In / Out) / 1M |
| :--- | :--- | :--- | ---: | ---: | ---: | ---: |
| Flagship | Gemini 3.1 Pro Preview | `gemini-3.1-pro-preview` | $2.00 | $12.00 | $0.20 | $1.00 / $6.00 |
| Mid-tier | Gemini 3.8 Flash | `gemini-3.8-flash` | $0.75 | $3.75 | $0.075 | $0.375 / $1.875 |
| Lower-cost | Gemini 3.1 Flash-Lite | `gemini-3.1-flash-lite` | $0.25 | $1.50 | $0.025 | $0.125 / $0.75 |

- **Batch pricing:** 50% discount on standard input and output rates.
- **Important caveats:**
  - **Upcoming price change (Jan 1, 2027):** Gemini 3.8 Flash is on an introductory rate ($0.75 input / $3.75 output / $0.075 cached) through December 31, 2026. On **January 1, 2027**, rates double to **$1.50 input / $7.50 output / $0.15 cached** (Batch: $0.75 / $3.75).
  - **Deprecated alias:** `gemini-3.7-flash` is deprecated and automatically routes to `gemini-3.8-flash` at the same rate.
  - **Long context (>200K tokens):** Gemini 3.1 Pro Preview increases to $4.00 input / $18.00 output for prompts over 200,000 tokens.
  - **Cache storage:** Explicit context caching incurs an hourly storage fee ($4.50/MTok/hr for 3.1 Pro; $0.50/MTok/hr for 3.8 Flash through Dec 31, 2026).

---

## 4. Mistral

- **Official pricing:** <https://docs.mistral.ai/inference/pricing>

| Tier | Model | Model ID / alias | Input / 1M | Output / 1M | Cached input / 1M |
| :--- | :--- | :--- | ---: | ---: | ---: |
| Flagship | Mistral Large 4 | `mistral-large-latest` | $0.70 | $2.10 | $0.07 |
| Mid-tier (New) | Mistral 5 Flash | `mistral-5-flash-latest` | $0.21 | $0.60 | Not listed |
| Mid-tier | Mistral Small 4 | `mistral-small-latest` | $0.15 | $0.60 | Not listed |
| Lower-cost (New) | Mistral 5 Nano | `mistral-5-nano-latest` | $0.105 | $0.30 | Not listed |
| Lower-cost | Ministral 3 (3B) | `ministral-3b-latest` | $0.10 | $0.10 | Not listed |

- **Batch pricing:** 50% discount on standard input and output rates via Mistral's Batch API.
- **Important:** Do not assume cached input is available for models marked "Not listed"; the checked pricing table only lists cached-input pricing for Mistral Large 4.

---

## 5. DeepSeek

- **Official pricing:** <https://api-docs.deepseek.com/quick_start/pricing/>

DeepSeek pricing varies by peak and off-peak periods. The table below records both.

| Tier | Model | API Model ID | Input cache miss / 1M (off-peak) | Input cache miss / 1M (peak) | Cache hit / 1M (off-peak) | Cache hit / 1M (peak) | Output / 1M (off-peak) | Output / 1M (peak) |
| :--- | :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| Flagship | DeepSeek V4-Pro | `deepseek-v4-pro` | $0.66 | $1.32 | $0.022 | $0.044 | $1.98 | $3.96 |
| Lower-cost | DeepSeek V4.1 Flash | `deepseek-flash` | $0.15 | $0.30 | $0.003 | $0.006 | $0.60 | $1.20 |
| Third tier | No separate third public API tier recorded | — | — | — | — | — | — | — |

- **Batch pricing:** Not separately listed in the checked public pricing table.
- **Peak hours:** 01:00–04:00 UTC and 06:00–10:00 UTC, Monday to Friday, excluding Chinese public holidays. All other times are off-peak.
- **Important:** `deepseek-flash` is the API model name; the provider's pricing page identifies the currently served model version separately as `DeepSeek-V4.1-Flash-1214`.

---

## 6. Hosted Open Models — Together AI

- **Official pricing:** <https://www.together.ai/pricing>
- **Model documentation:** <https://docs.together.ai/docs/serverless/models>

| Tier | Model | Provider Model ID | Input / 1M | Output / 1M | Cached input / 1M |
| :--- | :--- | :--- | ---: | ---: | ---: |
| Flagship | GLM-5.3 | `zai-org/GLM-5.3` | $1.26 | $3.96 | $0.234 |
| Mid-tier | Kimi K3.1 Pro | `moonshotai/Kimi-K3.1-Pro` | $2.00 | $10.00 | $0.20 |
| Lower-cost | GLM-5.3 Flash | `zai-org/GLM-5.3-Flash` | $0.15 | $0.50 | $0.03 |

- **Batch pricing:** Together AI offers a Batch API category with discounted rates (typically up to 50% off standard serverless rates depending on the model), though exact per-model batch figures require checking the live pricing dashboard.
- **Important:** These are standard Together AI serverless inference prices. US geo-pinned endpoints incur a **1.25x** multiplier, and rates may differ from those charged by the model creator or other hosting providers.

---

## Pricing Notes and Assumptions

1. All prices are expressed in USD per 1 million tokens.
2. Input and output tokens are billed separately.
3. Cached input is not the same as ordinary input. Use the cached-input price only when the provider confirms that the request qualifies for prompt caching.
4. Cache write prices and hourly cache storage fees (where applicable, such as Google Gemini) are separate from cache read prices.
5. Batch discounts (50% across OpenAI, Anthropic, Google Gemini, and Mistral) should only be applied when the provider explicitly supports Batch processing for the selected model.
6. Some providers use different rates for long-context requests (e.g., >272K for GPT-6.3 Astra, >200K for Gemini 3.1 Pro, >100K for Claude Haiku 5.5), peak periods (DeepSeek), regions (Together AI US-pinned), or processing tiers.
7. A dash or "Not listed" must not be interpreted as a free service.
8. Model IDs are provider-specific. A model's display name is not necessarily its API identifier.
9. Prices can change (notably Gemini 3.8 Flash's scheduled rate doubling on 2027-01-01). Recheck official pricing pages before updating the optimizer's pricing database.

---

## Sources

- OpenAI: <https://developers.openai.com/api/docs/pricing>
- Anthropic: <https://platform.claude.com/docs/en/about-claude/pricing>
- Anthropic prompt caching: <https://platform.claude.com/docs/en/build-with-claude/prompt-caching>
- Google Gemini API: <https://ai.google.dev/gemini-api/docs/pricing>
- Google Cloud Model Garden: <https://cloud.google.com/model-garden/pricing>
- Mistral: <https://docs.mistral.ai/inference/pricing>
- DeepSeek: <https://api-docs.deepseek.com/quick_start/pricing/>
- Together AI: <https://www.together.ai/pricing>
- Together AI model catalogue: <https://docs.together.ai/docs/serverless/models>