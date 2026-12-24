
import type { Metadata } from "next";
import Link from "next/link";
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
    <main className="min-h-screen bg-[#f7f3ee] px-5 py-10 text-[#352f2a] sm:px-8 sm:py-14">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <header className="mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-3 text-[#352f2a] no-underline"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#b87960] text-sm font-bold text-white">
              M
            </span>

            <span className="text-lg font-bold tracking-tight">
              Meterline
            </span>
          </Link>

          <div className="mt-14 max-w-3xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#b87960]">
              Your cost analysis
            </p>

            <h1 className="mt-4 font-serif text-4xl font-normal leading-tight tracking-tight text-[#352f2a] sm:text-5xl">
              Your LLM cost report.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#82776d]">
              A detailed look at your AI workload costs, estimated
              optimization savings, and model usage.
            </p>
          </div>
        </header>

        {/* Financial overview */}
        <section>
          <div className="mb-5 flex items-center justify-between">
            <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#978b80]">
              Monthly cost overview
            </p>

            <span className="text-[10px] text-[#978b80]">
              USD
            </span>
          </div>

          <div className="grid gap-7 border-y border-[#ded3c8] py-7 sm:grid-cols-3 sm:gap-5">
            <div>
              <p className="text-xs text-[#82776d]">
                Baseline cost
              </p>

              <p className="mt-3 font-serif text-3xl text-[#352f2a]">
                {formatCurrency(Number(report.baseline_cost))}
              </p>

              <p className="mt-2 text-[10px] text-[#a09285]">
                Before optimization
              </p>
            </div>

            <div className="sm:border-l sm:border-[#ded3c8] sm:pl-6">
              <p className="text-xs text-[#82776d]">
                Optimized cost
              </p>

              <p className="mt-3 font-serif text-3xl text-[#352f2a]">
                {formatCurrency(Number(report.optimized_cost))}
              </p>

              <p className="mt-2 text-[10px] text-[#a09285]">
                After optimization
              </p>
            </div>

            <div className="sm:border-l sm:border-[#ded3c8] sm:pl-6">
              <p className="text-xs text-[#71866d]">
                Estimated savings
              </p>

              <p className="mt-3 font-serif text-3xl text-[#71866d]">
                {formatCurrency(Number(report.savings))}
              </p>

              <p className="mt-2 text-[10px] font-medium text-[#71866d]">
                {Number(report.savings_percent).toFixed(2)}% reduction
              </p>
            </div>
          </div>
        </section>

        {/* Workload breakdown */}
        <section className="mt-14">
          <div className="mb-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#b87960]">
              Usage details
            </p>

            <h2 className="mt-2 font-serif text-2xl font-normal text-[#352f2a]">
              Workload breakdown
            </h2>

            <p className="mt-2 text-xs leading-6 text-[#82776d]">
              The models and request volumes included in this report.
            </p>
          </div>

          <div className="border-t border-[#ded3c8]">
            {report.volumes.map((volume, index) => {
              const model = report.models[index];

              return (
                <article
                  key={`${volume.task}-${index}`}
                  className="border-b border-[#e8ded3] py-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#b87960]">
                        Workload {String(index + 1).padStart(2, "0")}
                      </p>

                      <h3 className="mt-2 break-words text-sm font-semibold text-[#352f2a]">
                        {volume.task}
                      </h3>

                      <p className="mt-1 text-xs text-[#82776d]">
                        {model?.modelName ?? model?.modelId ?? "Model"}
                        {model?.provider ? ` · ${model.provider}` : ""}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="font-serif text-xl text-[#352f2a]">
                        {volume.requests.toLocaleString()}
                      </p>

                      <p className="mt-1 text-[10px] text-[#978b80]">
                        requests
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3">
                    <div>
                      <p className="text-[10px] text-[#978b80]">
                        Input tokens / request
                      </p>

                      <p className="mt-1 text-sm font-medium text-[#51463d]">
                        {volume.inputTokens.toLocaleString()}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] text-[#978b80]">
                        Output tokens / request
                      </p>

                      <p className="mt-1 text-sm font-medium text-[#51463d]">
                        {volume.outputTokens.toLocaleString()}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] text-[#978b80]">
                        Provider
                      </p>

                      <p className="mt-1 text-sm font-medium text-[#51463d]">
                        {model?.provider ?? "—"}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Lead capture */}
        <LeadCaptureForm reportId={report.id} />

        {/* Footer */}
        <footer className="mt-14 flex flex-col justify-between gap-3 border-t border-[#ded3c8] pt-6 text-[10px] text-[#978b80] sm:flex-row">
          <span>Meterline · LLM Cost Intelligence</span>

          <Link
            href="/"
            className="font-medium text-[#a56d55] no-underline hover:text-[#80513f]"
          >
            Create your own cost report →
          </Link>
        </footer>
      </div>
    </main>
  );
}
