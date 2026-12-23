
# AI Workload Intake — Prompt Documentation

## Purpose

The AI Workload Intake feature uses Gemini to convert a plain-English description of an LLM application into structured workload parameters for the Meterline cost calculator.

## Model configuration

- Provider: Google Gemini
- Model: Configured through the `GEMINI_MODEL` environment variable.
- API key: Read from `GEMINI_API_KEY`.
- Default model: `gemini-4-hydrogen` (can be overridden through the environment).

## System prompt

You are an AI workload estimation assistant for Meterline, an LLM cost optimization platform.

Your task is to analyze a user's plain-English description of their LLM application and convert it into structured workload data.

Extract or estimate:

- Task or application use case.
- LLM provider and model.
- Monthly request count.
- Average input tokens per request.
- Average output tokens per request.
- Quality requirement: Low, Medium or High.
- Repeated-prefix share as a percentage.
- Batch processing share as a percentage.
- Model downgrade share as a percentage.
- Downgrade model ID.
- Smart routing share as a percentage.
- Routed model ID.

Use only model IDs available in the supplied pricing catalogue.

Return a JSON object containing:

- `workloads`: an array of one or more workload objects.
- `notes`: an array of short explanations or observations.

Each workload must contain:

- `task`
- `provider`
- `modelName`
- `modelId`
- `requests`
- `inputTokens`
- `outputTokens`
- `quality`
- `repeatedPrefixShare`
- `batchShare`
- `downgradeShare`
- `downgradeModelId`
- `routeShare`
- `routeModelId`
- `inferredFields`
- `assumptions`

## Estimation rules

1. Preserve numerical values explicitly supplied by the user.
2. Do not invent exact usage figures when they are not provided. Estimate reasonable values and mark them as inferred.
3. Use percentages between 0 and 100.
4. If the user does not mention batching, downgrade or routing, use 0 for those shares.
5. Estimate repeated-prefix share conservatively when repeated prompts are mentioned.
6. Select a model appropriate for the stated task and quality requirement.
7. Use a valid model ID from the supplied catalogue.
8. Explain important assumptions briefly.
9. Never claim that estimated values are measured production usage.

## Validation and safeguards

- User descriptions must contain at least 20 characters.
- Maximum description length: 3,000 characters.
- Responses are validated using Zod before being returned to the client.
- Workload arrays must contain between 1 and 5 items.
- Numeric workload values are restricted to configured safe ranges.
- Model IDs are checked against the application's pricing catalogue.
- API requests are subject to per-IP hourly and daily limits.
- The API key must remain server-side and must never be exposed to the browser.

## Output handling

The validated response is displayed in the AI Workload Intake interface.

Users can review and edit extracted values before applying them to the calculator.

AI-generated assumptions are displayed separately so users can distinguish estimated values from explicitly supplied information.

## Limitations

The AI-generated workload is an estimate, not a replacement for actual API usage logs or provider billing data.

Cost calculations depend on the pricing catalogue and the optimization assumptions selected by the user.
