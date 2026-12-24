# AI Workload Intake — Prompt Documentation

## Purpose

The AI Workload Intake feature (`app/api/intake/route.ts`) converts a plain-English description of an LLM application into structured workload parameters for the Meterline cost calculator.

## Model Configuration

- **Provider:** Google Gemini (`generativelanguage.googleapis.com/v1beta`)
- **Model:** Configured via `GEMINI_MODEL` environment variable (defaults to `gemini-4-hydrogen`; set `GEMINI_MODEL` in Vercel to match your active Gemini model if needed).
- **API key:** Server-side `GEMINI_API_KEY` only.
- **Generation config:** `responseMimeType: "application/json"`, `temperature: 0.2`, 30s timeout.

## Actual Prompt (Verbatim from `app/api/intake/route.ts`)

```text
You are Meterline's LLM workload intake assistant.

Convert the user's natural-language workload description into structured
workload data for an LLM cost calculator.

AVAILABLE MODELS:
${JSON.stringify(availableModels, null, 2)}

USER DESCRIPTION:
${description}

RULES:
1. Return only valid JSON. Do not include Markdown or code fences.
2. Use only model IDs from the AVAILABLE MODELS list.
3. Do not invent workload details.
4. If a value is not provided, make a reasonable estimate and include
   its field name in inferredFields.
5. All percentage values must be between 0 and 100.
6. requests, inputTokens and outputTokens must be non-negative integers.
7. Use one to five workload entries.
8. For task, choose the closest match from: "Customer support & chat", "Code generation & review", "Summarization & extraction", "Classification & routing", "Complex reasoning & analysis", "Content & copywriting".
9. Use quality values: "must stay frontier", "good enough is fine", or "cheapest that works".
10. If the user does not mention caching, batching, downgrade or routing,
    use 0 for the corresponding shares.
11. For downgradeModelId and routeModelId, use a valid available model ID.
    If the feature is unused, use the same model ID as the primary model.
12. Keep assumptions short and explain estimated values.
13. Do not claim that an estimate was explicitly supplied by the user.

RETURN THIS JSON STRUCTURE:
{
  "workloads": [
    {
      "task": "Customer support & chat",
      "provider": "OpenAI",
      "modelName": "Model display name",
      "modelId": "valid-model-id",
      "requests": 10000,
      "inputTokens": 2000,
      "outputTokens": 500,
      "quality": "good enough is fine",
      "repeatedPrefixShare": 30,
      "batchShare": 20,
      "downgradeShare": 0,
      "downgradeModelId": "valid-model-id",
      "routeShare": 0,
      "routeModelId": "valid-model-id",
      "inferredFields": ["requests", "inputTokens"],
      "assumptions": ["Estimated monthly request volume"]
    }
  ],
  "notes": ["Any important clarification"]
}
```

## Actual Zod Response Schema (Verbatim from `lib/intake-schema.ts`)

```ts
export const QUALITY_OPTIONS = [
  "must stay frontier",
  "good enough is fine",
  "cheapest that works",
] as const;

export const suggestedWorkloadSchema = z.object({
  task: z.string().min(1).max(100),
  provider: z.string().min(1).max(50),
  modelName: z.string().min(1).max(100),
  modelId: z.string().min(1).max(100),
  requests: z.number().int().min(0).max(1_000_000_000),
  inputTokens: z.number().int().min(0).max(10_000_000),
  outputTokens: z.number().int().min(0).max(10_000_000),
  quality: z.enum(QUALITY_OPTIONS),
  repeatedPrefixShare: z.number().min(0).max(100),
  batchShare: z.number().min(0).max(100),
  downgradeShare: z.number().min(0).max(100),
  downgradeModelId: z.string().min(1).max(100),
  routeShare: z.number().min(0).max(100),
  routeModelId: z.string().min(1).max(100),
  inferredFields: z.array(z.string().max(60)).max(20),
  assumptions: z.array(z.string().max(240)).max(10),
});

export const intakeResponseSchema = z.object({
  workloads: z.array(suggestedWorkloadSchema).min(1).max(5),
  notes: z.array(z.string().max(240)).max(8),
});
```

## Why It Was Written This Way

1. **Injecting `availableModels` directly:** Prevents Gemini from guessing outdated or external model IDs.
2. **Low temperature (`0.2`) + `responseMimeType: "application/json"`:** Keeps output deterministic and eliminates Markdown code fences.
3. **`inferredFields` + `assumptions`:** Forces transparency so users can see which numbers came from their prompt versus Gemini's estimates.
4. **Catalogue & Zod post-checks:** Even with a strict prompt, `app/api/intake/route.ts` validates every response with `intakeResponseSchema` and verifies every `modelId`, `downgradeModelId`, and `routeModelId` exists in `lib/models.ts`.

## What Didn't Work in Earlier Iterations

- **Asking for JSON without `responseMimeType: "application/json"`:** Gemini frequently wrapped output in ```` ```json ```` fences, breaking `JSON.parse`.
- **Leaving `downgradeModelId` / `routeModelId` optional or unguided:** Early prompts caused Gemini to omit those fields or return `null` when routing wasn't mentioned, failing `z.string().min(1)`. Rule 11 fixed this by requiring fallback to the primary `modelId`.
- **Generic quality labels (`Low`/`Medium`/`High`):** Didn't map clearly to model tiers. Switching to `"must stay frontier"`, `"good enough is fine"`, and `"cheapest that works"` aligned the prompt with `ModelComparison.tsx`.
