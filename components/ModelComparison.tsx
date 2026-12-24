
import { models } from "@/lib/models";
import { monthlyModelCost } from "@/lib/engine";

type ComparisonWorkload = {
  id: number;
  task: string;
  modelId: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
};

type ModelComparisonProps = {
  workloads: ComparisonWorkload[];
};

const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);

export default function ModelComparison({
  workloads,
}: ModelComparisonProps) {
  const comparisons = workloads.map((workload) => {
    const currentModel = models.find(
      (model) => model.id === workload.modelId
    );

    const currentCost = monthlyModelCost(
      workload.modelId,
      workload.requests,
      workload.inputTokens,
      workload.outputTokens
    );

    const rankedModels = models
      .map((model) => ({
        ...model,
        estimatedCost: monthlyModelCost(
          model.id,
          workload.requests,
          workload.inputTokens,
          workload.outputTokens
        ),
      }))
      .sort((a, b) => a.estimatedCost - b.estimatedCost);

    return {
      ...workload,
      currentModelName: currentModel?.name ?? workload.modelId,
      currentCost,
      topModels: rankedModels.slice(0, 3),
    };
  });

  return (
    <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <div>
        <p className="text-xs font-semibold tracking-widest text-blue-400">
          MODEL INTELLIGENCE
        </p>

        <h2 className="mt-2 text-xl font-semibold text-white">
          Top 3 cost alternatives
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          Compare the three lowest-cost models for each workload
          using the same request and token volumes.
        </p>
      </div>

      <div className="mt-6 space-y-6">
        {comparisons.map((workload) => (
          <div
            key={workload.id}
            className="border-b border-slate-800 pb-6 last:border-0 last:pb-0"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-white">
                  {workload.task || "Untitled workload"}
                </h3>

                <p className="mt-1 text-xs text-slate-400">
                  Current model: {workload.currentModelName}
                </p>
              </div>

              <span className="text-xs text-slate-500">
                {workload.requests.toLocaleString()} requests
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {workload.topModels.map((model, index) => {
                const savings = workload.currentCost - model.estimatedCost;
                const isCurrent = model.id === workload.modelId;

                return (
                  <div
                    key={model.id}
                    className="rounded-xl border border-slate-800 bg-slate-950 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs text-blue-400">
                            #{index + 1}
                          </span>

                          <span className="font-medium text-white">
                            {model.name}
                          </span>

                          {isCurrent && (
                            <span className="rounded-full bg-blue-500/15 px-2 py-1 text-xs text-blue-300">
                              Current model
                            </span>
                          )}
                        </div>

                        <p className="mt-1 text-xs text-slate-500">
                          {model.provider} · {model.tier}
                        </p>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="font-semibold text-white">
                          {money(model.estimatedCost)}
                        </p>

                        <p className="text-xs text-slate-500">
                          / month
                        </p>
                      </div>
                    </div>

                    {savings > 0.000001 && (
                      <p className="mt-3 text-xs text-green-400">
                        {money(savings)} less than current model
                      </p>
                    )}

                    {savings < -0.000001 && (
                      <p className="mt-3 text-xs text-amber-400">
                        {money(Math.abs(savings))} more than current model
                      </p>
                    )}

                    {Math.abs(savings) <= 0.000001 && (
                      <p className="mt-3 text-xs text-slate-400">
                        Same estimated cost as current model
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-5 text-xs leading-5 text-slate-500">
        Estimates use standard input and output token pricing from
        the project catalogue. They exclude caching, batch discounts,
        routing, quality differences and negotiated provider rates.
        Lower cost does not guarantee equivalent model performance.
      </p>
    </section>
  );
}
