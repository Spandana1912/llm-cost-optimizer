# Meterline — Model Tiers and Task Placements

## 1. Quality Tiers & Task Type Mapping

Meterline maps user workloads across **six task types** and **three quality requirements** (`must stay frontier`, `good enough is fine`, `cheapest that works`):

| Task Type | `must stay frontier` | `good enough is fine` | `cheapest that works` |
|---|---|---|---|
| **Complex reasoning & analysis** | Flagship (`gpt-6.3-astra`, `claude-fable-5-2`, `gemini-3.1-pro-preview`, `deepseek-v4-pro`) | Upper Mid-tier (`gpt-6.2-sol`, `claude-opus-5-6`) | Mid-tier (`gpt-6.1-terra`, `gemini-3.8-flash`) |
| **Code generation & review** | Flagship (`claude-fable-5-2`, `gpt-6.3-astra`, `deepseek-v4-pro`) | Upper Mid / Mid-tier (`claude-sonnet-5-6`, `gpt-6.2-sol`, `gemini-3.8-flash`) | Lower-cost (`deepseek-flash`, `gpt-6-luna`) |
| **Customer support & chat** | Flagship (`gpt-6.3-astra`, `claude-fable-5-2`) | Mid-tier (`gpt-6.1-terra`, `claude-sonnet-5-6`, `gemini-3.8-flash`) | Lower-cost (`gpt-6-luna`, `claude-haiku-5-5`, `gemini-3.1-flash-lite`) |
| **Summarization & extraction** | Flagship (`gemini-3.1-pro-preview`, `claude-fable-5-2`) | Mid-tier (`gemini-3.8-flash`, `mistral-small-latest`, `gpt-6.1-terra`) | Lower-cost (`gemini-3.1-flash-lite`, `mistral-5-nano-latest`, `deepseek-flash`) |
| **Classification & routing** | Upper Mid-tier (`gpt-6.2-sol`, `claude-opus-5-6`) | Mid-tier (`mistral-5-flash-latest`, `gpt-6.1-terra`) | Lower-cost (`ministral-3b-latest`, `gpt-6-luna`, `claude-haiku-5-5`) |
| **Content & copywriting** | Flagship (`claude-fable-5-2`, `gpt-6.3-astra`, `mistral-large-latest`) | Upper Mid / Mid-tier (`claude-sonnet-5-6`, `gpt-6.2-sol`) | Lower-cost (`zai-org/GLM-5.3-Flash`, `gpt-6-luna`) |

## 2. Model Placements & Official Documentation / Benchmark Links

Every model in `lib/models.ts` is placed using its provider's official capability tier and pricing documentation:

| Provider | Model (`id`) | Assigned Tier | Official Documentation / Pricing Source |
|---|---|---|---|
| **OpenAI** | GPT-6.3 Astra (`gpt-6.3-astra`) | Flagship | [OpenAI Pricing & Model Docs](https://developers.openai.com/api/docs/pricing) · [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) |
| **OpenAI** | GPT-6.2 Sol (`gpt-6.2-sol`) | Upper Mid-tier | [OpenAI API Pricing](https://developers.openai.com/api/docs/pricing) |
| **OpenAI** | GPT-6.1 Terra (`gpt-6.1-terra`) | Mid-tier | [OpenAI API Pricing](https://developers.openai.com/api/docs/pricing) |
| **OpenAI** | GPT-6 Luna (`gpt-6-luna`) | Lower-cost | [OpenAI API Pricing](https://developers.openai.com/api/docs/pricing) |
| **Anthropic** | Claude Fable 5.2 (`claude-fable-5-2`) | Flagship | [Claude Pricing Docs](https://platform.claude.com/docs/en/about-claude/pricing) |
| **Anthropic** | Claude Opus 5.6 (`claude-opus-5-6`) | Upper Mid-tier | [Claude Pricing Docs](https://platform.claude.com/docs/en/about-claude/pricing) |
| **Anthropic** | Claude Sonnet 5.6 (`claude-sonnet-5-6`) | Mid-tier | [Claude Pricing Docs](https://platform.claude.com/docs/en/about-claude/pricing) |
| **Anthropic** | Claude Haiku 5.5 (`claude-haiku-5-5`) | Lower-cost | [Claude Pricing Docs](https://platform.claude.com/docs/en/about-claude/pricing) |
| **Google** | Gemini 3.1 Pro Preview (`gemini-3.1-pro-preview`) | Flagship | [Gemini API Pricing](https://ai.google.dev/gemini-api/docs/pricing) |
| **Google** | Gemini 3.8 Flash (`gemini-3.8-flash`) | Mid-tier | [Gemini API Pricing](https://ai.google.dev/gemini-api/docs/pricing) |
| **Google** | Gemini 3.1 Flash-Lite (`gemini-3.1-flash-lite`) | Lower-cost | [Gemini API Pricing](https://ai.google.dev/gemini-api/docs/pricing) |
| **Mistral** | Mistral Large 4 (`mistral-large-latest`) | Flagship | [Mistral Inference Pricing](https://docs.mistral.ai/inference/pricing) |
| **Mistral** | Mistral 5 Flash (`mistral-5-flash-latest`) | Mid-tier | [Mistral Inference Pricing](https://docs.mistral.ai/inference/pricing) |
| **Mistral** | Mistral Small 4 (`mistral-small-latest`) | Mid-tier | [Mistral Inference Pricing](https://docs.mistral.ai/inference/pricing) |
| **Mistral** | Mistral 5 Nano (`mistral-5-nano-latest`) | Lower-cost | [Mistral Inference Pricing](https://docs.mistral.ai/inference/pricing) |
| **Mistral** | Ministral 3 (3B) (`ministral-3b-latest`) | Lower-cost | [Mistral Inference Pricing](https://docs.mistral.ai/inference/pricing) |
| **DeepSeek** | DeepSeek V4-Pro (`deepseek-v4-pro`) | Flagship | [DeepSeek API Pricing](https://api-docs.deepseek.com/quick_start/pricing/) |
| **DeepSeek** | DeepSeek V4.1 Flash (`deepseek-flash`) | Lower-cost | [DeepSeek API Pricing](https://api-docs.deepseek.com/quick_start/pricing/) |
| **Together AI** | GLM-5.3 (`zai-org/GLM-5.3`) | Flagship | [Together AI Pricing](https://www.together.ai/pricing) · [Serverless Models](https://docs.together.ai/docs/serverless/models) |
| **Together AI** | Kimi K3.1 Pro (`moonshotai/Kimi-K3.1-Pro`) | Mid-tier | [Together AI Pricing](https://www.together.ai/pricing) · [Serverless Models](https://docs.together.ai/docs/serverless/models) |
| **Together AI** | GLM-5.3 Flash (`zai-org/GLM-5.3-Flash`) | Lower-cost | [Together AI Pricing](https://www.together.ai/pricing) · [Serverless Models](https://docs.together.ai/docs/serverless/models) |

## 3. Where Judgment Was Used

- **Capability-based Flagship placement over price:** Models like `deepseek-v4-pro` ($0.66/$1.98 per MTok) and `mistral-large-latest` ($0.70/$2.10 per MTok) are priced lower than OpenAI/Anthropic mid-tier models, but were placed in `Flagship` because they serve as each provider's top general-reasoning model. This ensures `"must stay frontier"` surfaces high-value alternatives.
- **Together AI open-weight grouping:** Hosted open-weight models (`GLM-5.3`, `Kimi K3.1 Pro`, `GLM-5.3 Flash`) were mapped to Flagship / Mid-tier / Lower-cost based on their positioning in Together AI's serverless catalogue rather than parameter count alone.
- **Off-peak DeepSeek defaults:** `lib/models.ts` uses DeepSeek off-peak standard rates as the baseline `inputPrice`/`outputPrice`, while storing peak rates separately so comparisons stay transparent.
