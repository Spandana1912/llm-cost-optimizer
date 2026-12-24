
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import LeadCaptureForm from "./LeadCaptureForm";

export const instant = false;

type Report = {
  id: string;
  models: {
    modelId: string;
    modelName: string;
    provider: string;
  }[];
  volumes: {
    task: string;
    requests: number;
    inputTokens: number;
    outputTokens: number;
  }[];
  baseline_cost: number;
  optimized_cost: number;
  savings: number;
  savings_percent: number;
  created_at: string;
};

type PageProps = {
  params: Promise<{ id: string }>;
};

async function getReport(id: string): Promise<Report | null> {
  const { data, error } = await supabase
    .from("reports")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) {
    return null;
  }

  return data as Report;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const report = await getReport(id);

  if (!report) {
    return {
      title: "Report Not Found | Meterline",
      description: "This Meterline report could not be found.",
    };
  }

  const savings = Number(report.savings).toFixed(2);
  const savingsPercent = Number(report.savings_percent).toFixed(2);
  const title = `Save $${savings} on LLM costs | Meterline`;
  const description = `This LLM workload report estimates ${savingsPercent}% savings through cost optimization. Explore the baseline cost, optimized cost, and estimated savings.`;

  const imageUrl = `/r/${id}/opengraph-image`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      siteName: "Meterline",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: "Meterline LLM Cost Optimization Report",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(value);
}

export default async function SharedReportPage({ params }: PageProps) {
  const { id } = await params;
  const report = await getReport(id);

  if (!report) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <header className="mb-12">
          <p className="text-sm font-semibold tracking-widest text-blue-400">
            METERLINE
          </p>

          <h1 className="mt-4 text-4xl font-bold">
            Your LLM Cost Report
          </h1>

          <p className="mt-3 text-slate-400">
            A breakdown of your AI workload costs and optimization savings.
          </p>
        </header>

        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Baseline cost</p>
            <p className="mt-3 text-3xl font-bold">
              {formatCurrency(Number(report.baseline_cost))}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Optimized cost</p>
            <p className="mt-3 text-3xl font-bold">
              {formatCurrency(Number(report.optimized_cost))}
            </p>
          </div>

          <div className="rounded-2xl border border-blue-500/40 bg-blue-500/10 p-6">
            <p className="text-sm text-blue-300">Total savings</p>
            <p className="mt-3 text-3xl font-bold text-blue-400">
              {formatCurrency(Number(report.savings))}
            </p>
            <p className="mt-2 text-sm text-slate-400">
              {Number(report.savings_percent).toFixed(2)}% saved
            </p>
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold">Workload breakdown</h2>

          <div className="mt-6 space-y-6">
            {report.volumes.map((volume, index) => {
              const model = report.models[index];

              return (
                <div
                  key={`${volume.task}-${index}`}
                  className="border-b border-slate-800 pb-6 last:border-0 last:pb-0"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold">{volume.task}</h3>
                      <p className="mt-1 text-sm text-slate-400">
                        {model?.modelName ?? model?.modelId ?? "Model"}
                        {model?.provider ? ` · ${model.provider}` : ""}
                      </p>
                    </div>

                    <p className="text-sm text-slate-400">
                      {volume.requests.toLocaleString()} requests
                    </p>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
                    <div>
                      <p className="text-slate-500">Input tokens</p>
                      <p className="mt-1 font-medium">
                        {volume.inputTokens.toLocaleString()}
                      </p>
                    </div>

                    <div>
                      <p className="text-slate-500">Output tokens</p>
                      <p className="mt-1 font-medium">
                        {volume.outputTokens.toLocaleString()}
                      </p>
                    </div>

                    <div>
                      <p className="text-slate-500">Provider</p>
                      <p className="mt-1 font-medium">
                        {model?.provider ?? "—"}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <LeadCaptureForm reportId={report.id} />

        <footer className="mt-10 border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
          Generated with Meterline · LLM Cost Optimization
        </footer>
      </div>
    </main>
  );
}
