
import { describe, expect, it } from "vitest";
import {
  intakeRequestSchema,
  intakeResponseSchema,
} from "./intake-schema";

describe("AI intake request validation", () => {
  it("accepts a valid workload description", () => {
    const result = intakeRequestSchema.safeParse({
      description:
        "I am building a customer support chatbot with 10000 monthly requests.",
    });

    expect(result.success).toBe(true);
  });

  it("rejects descriptions shorter than 20 characters", () => {
    const result = intakeRequestSchema.safeParse({
      description: "Chatbot",
    });

    expect(result.success).toBe(false);
  });

  it("rejects descriptions longer than 3000 characters", () => {
    const result = intakeRequestSchema.safeParse({
      description: "A".repeat(3001),
    });

    expect(result.success).toBe(false);
  });
});

describe("AI intake response validation", () => {
  const validResponse = {
    workloads: [
      {
        task: "Customer support chatbot",
        provider: "OpenAI",
        modelName: "GPT-6.1 Terra",
        modelId: "gpt-6.1-terra",
        requests: 10000,
        inputTokens: 2000,
        outputTokens: 500,
        quality: "good enough is fine" as const,
        repeatedPrefixShare: 70,
        batchShare: 0,
        downgradeShare: 0,
        downgradeModelId: "gpt-6-luna",
        routeShare: 0,
        routeModelId: "gpt-6.3-astra",
        inferredFields: ["modelId", "repeatedPrefixShare"],
        assumptions: ["Repeated system prompts may enable caching."],
      },
    ],
    notes: ["Request and token counts were supplied by the user."],
  };

  it("accepts a valid structured AI response", () => {
    const result = intakeResponseSchema.safeParse(validResponse);

    expect(result.success).toBe(true);
  });

  it("rejects percentages outside the allowed range", () => {
    const invalidResponse = {
      ...validResponse,
      workloads: [
        {
          ...validResponse.workloads[0],
          repeatedPrefixShare: 120,
        },
      ],
    };

    const result = intakeResponseSchema.safeParse(invalidResponse);

    expect(result.success).toBe(false);
  });

  it("rejects an empty workload array", () => {
    const result = intakeResponseSchema.safeParse({
      workloads: [],
      notes: [],
    });

    expect(result.success).toBe(false);
  });
});
