
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { supabase } from "@/lib/supabase";

const reportRequestSchema = z.object({
  workloads: z.array(
    z.object({
      task: z.string().max(100),
      modelId: z.string().min(1).max(100),
      modelName: z.string().min(1).max(150),
      provider: z.string().min(1).max(60),
      requests: z.number().int().min(0).max(1_000_000_000),
      inputTokens: z.number().int().min(0).max(10_000_000),
      outputTokens: z.number().int().min(0).max(10_000_000),
    })
  ).min(1).max(20),
  baselineCost: z.number().finite().min(0).max(1_000_000_000),
  optimizedCost: z.number().finite().min(0).max(1_000_000_000),
  savings: z.number().finite().min(-1_000_000_000).max(1_000_000_000),
  savingsPercent: z.number().finite().min(-100_000).max(100_000),
});

const MAX_REPORTS_PER_HOUR = 10;

const reportRateLimits = new Map<
  string,
  { count: number; startedAt: number }
>();

function getClientIp(request: NextRequest): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const hour = 60 * 60 * 1000;
  const entry = reportRateLimits.get(ip);

  if (!entry || now - entry.startedAt >= hour) {
    reportRateLimits.set(ip, { count: 1, startedAt: now });
    return false;
  }

  if (entry.count >= MAX_REPORTS_PER_HOUR) {
    return true;
  }

  entry.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many reports. Please try again later." },
        { status: 429 }
      );
    }

    const body: unknown = await request.json();
    const validation = reportRequestSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          error: "Invalid report data.",
          details: validation.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = validation.data;

    const models = data.workloads.map((workload) => ({
      modelId: workload.modelId,
      modelName: workload.modelName,
      provider: workload.provider,
    }));

    const volumes = data.workloads.map((workload) => ({
      task: workload.task,
      requests: workload.requests,
      inputTokens: workload.inputTokens,
      outputTokens: workload.outputTokens,
    }));

    const { data: report, error } = await supabase
      .from("reports")
      .insert({
        models,
        volumes,
        baseline_cost: data.baselineCost,
        optimized_cost: data.optimizedCost,
        savings: data.savings,
        savings_percent: data.savingsPercent,
      })
      .select("id")
      .single();

    if (error || !report) {
      console.error("Supabase report insert failed:", error);

      return NextResponse.json(
        { error: "Unable to save your report right now." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        id: report.id,
        url: `/r/${report.id}`,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Report creation error:", error);

    return NextResponse.json(
      { error: "Unable to create the report." },
      { status: 500 }
    );
  }
}
