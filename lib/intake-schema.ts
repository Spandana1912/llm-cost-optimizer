
import { z } from "zod";

export const intakeRequestSchema = z.object({
  description: z
    .string()
    .trim()
    .min(20, "Please describe the workload in at least 20 characters.")
    .max(3000, "Keep the description under 3,000 characters."),
});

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

export type SuggestedWorkload = z.infer<
  typeof suggestedWorkloadSchema
>;

export type IntakeResponse = z.infer<
  typeof intakeResponseSchema
>;
