
import { NextRequest, NextResponse } from "next/server";
import { models } from "@/lib/models";
import { supabase } from "@/lib/supabase";
import {
  intakeRequestSchema,
  intakeResponseSchema,
} from "@/lib/intake-schema";

const MAX_REQUESTS_PER_HOUR = 10;
const MAX_REQUESTS_PER_DAY = 50;
const MAX_GLOBAL_DAILY_CALLS = Number(process.env.GEMINI_DAILY_CAP) || 100;

let globalDailyFallback = {
  date: new Date().toISOString().slice(0, 10),
  count: 0,
};

async function checkAndIncrementGlobalDailyCap(): Promise<boolean> {
  const today = new Date().toISOString().slice(0, 10);

  try {
    const { data: existing, error: selectError } = await supabase
      .from("daily_usage")
      .select("call_count")
      .eq("usage_date", today)
      .maybeSingle();

    if (selectError) {
      throw selectError;
    }

    const currentCount = existing?.call_count ?? 0;

    if (currentCount >= MAX_GLOBAL_DAILY_CALLS) {
      return false;
    }

    const { error: upsertError } = await supabase.from("daily_usage").upsert(
      {
        usage_date: today,
        call_count: currentCount + 1,
      },
      { onConflict: "usage_date" }
    );

    if (upsertError) {
      throw upsertError;
    }

    return true;
  } catch (err) {
    // Fallback to instance-local counter if daily_usage table is not yet provisioned.
    console.warn("Supabase daily_usage check fell back to memory:", err);

    if (globalDailyFallback.date !== today) {
      globalDailyFallback = { date: today, count: 0 };
    }

    if (globalDailyFallback.count >= MAX_GLOBAL_DAILY_CALLS) {
      return false;
    }

    globalDailyFallback.count += 1;
    return true;
  }
}

type RateLimitEntry = {
  hourlyCount: number;
  dailyCount: number;
  hourStartedAt: number;
  dayStartedAt: number;
};

const rateLimits = new Map<string, RateLimitEntry>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const oneHour = 60 * 60 * 1000;
  const oneDay = 24 * 60 * 60 * 1000;

  let entry = rateLimits.get(ip);

  if (!entry) {
    entry = {
      hourlyCount: 0,
      dailyCount: 0,
      hourStartedAt: now,
      dayStartedAt: now,
    };
  }

  if (now - entry.hourStartedAt >= oneHour) {
    entry.hourlyCount = 0;
    entry.hourStartedAt = now;
  }

  if (now - entry.dayStartedAt >= oneDay) {
    entry.dailyCount = 0;
    entry.dayStartedAt = now;
  }

  if (
    entry.hourlyCount >= MAX_REQUESTS_PER_HOUR ||
    entry.dailyCount >= MAX_REQUESTS_PER_DAY
  ) {
    rateLimits.set(ip, entry);
    return false;
  }

  entry.hourlyCount += 1;
  entry.dailyCount += 1;

  rateLimits.set(ip, entry);
  return true;
}

function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");

  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }

  return request.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Gemini API key is not configured. Please use the manual workload form.",
        },
        { status: 503 }
      );
    }

    const ip = getClientIp(request);

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        {
          error:
            "You've reached the AI intake usage limit. Please try again later or enter the workload manually.",
        },
        { status: 429 }
      );
    }

    const withinGlobalCap = await checkAndIncrementGlobalDailyCap();

    if (!withinGlobalCap) {
      return NextResponse.json(
        {
          error:
            "Daily AI intake limit reached. Please use the manual workload form.",
        },
        { status: 429 }
      );
    }

    const body: unknown = await request.json();
    const requestValidation = intakeRequestSchema.safeParse(body);

    if (!requestValidation.success) {
      return NextResponse.json(
        {
          error: "Invalid request.",
          details: requestValidation.error.flatten(),
        },
        { status: 400 }
      );
    }

    const description = requestValidation.data.description;

    const availableModels = models.map((model) => ({
      id: model.id,
      name: model.name,
      provider: model.provider,
      tier: model.tier,
    }));

    const prompt = `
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
`;

    const modelName =
      process.env.GEMINI_MODEL || "gemini-4-hydrogen";

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        modelName
      )}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [{ text: prompt }],
            },
          ],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.2,
          },
        }),
        signal: AbortSignal.timeout(30000),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();

      console.error("Gemini API error:", response.status, errorText);

      return NextResponse.json(
        {
          error:
            "Gemini could not process the workload. Please try again or use the manual form.",
        },
        { status: 502 }
      );
    }

    const result: unknown = await response.json();

    const candidate = (
      result as {
        candidates?: Array<{
          content?: {
            parts?: Array<{ text?: string }>;
          };
        }>;
      }
    ).candidates?.[0];

    const generatedText = candidate?.content?.parts
      ?.map((part) => part.text ?? "")
      .join("");

    if (!generatedText) {
      return NextResponse.json(
        { error: "Gemini returned an empty response." },
        { status: 502 }
      );
    }

    let parsedResponse: unknown;

    try {
      parsedResponse = JSON.parse(generatedText);
    } catch {
      return NextResponse.json(
        { error: "Gemini returned invalid JSON. Please try again." },
        { status: 502 }
      );
    }

    const validation = intakeResponseSchema.safeParse(parsedResponse);

    if (!validation.success) {
      console.error(
        "Gemini response validation failed:",
        validation.error.flatten()
      );

      return NextResponse.json(
        {
          error:
            "Gemini returned incomplete workload information. Please use the manual form.",
        },
        { status: 502 }
      );
    }

    const validModelIds = new Set(models.map((model) => model.id));

    const allModelIdsAreValid = validation.data.workloads.every(
      (workload) =>
        validModelIds.has(workload.modelId) &&
        validModelIds.has(workload.downgradeModelId) &&
        validModelIds.has(workload.routeModelId)
    );

    if (!allModelIdsAreValid) {
      return NextResponse.json(
        {
          error:
            "Gemini selected a model that is not in the pricing catalogue. Please try again.",
        },
        { status: 422 }
      );
    }

    return NextResponse.json({
      success: true,
      data: validation.data,
    });
  } catch (error) {
    console.error("AI intake route error:", error);

    return NextResponse.json(
      {
        error:
          "Unable to process your workload right now. Please use the manual form.",
      },
      { status: 500 }
    );
  }
}
