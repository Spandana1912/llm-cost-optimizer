import { models, type ModelTier } from "@/lib/models";
import { monthlyModelCost } from "@/lib/engine";

type QualityRequirement =
  | "must stay frontier"
  | "good enough is fine"
  | "cheapest that works";

type ComparisonWorkload = {
  id: number;
  task: string;
  quality: QualityRequirement;
  modelId: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
};

type ModelComparisonProps = {
  workloads: ComparisonWorkload[];
};

function allowedTiersForQuality(quality: QualityRequirement): ModelTier[] {
  switch (quality) {
    case "must stay frontier":
      return ["Flagship"];
    case "good enough is fine":
      return ["Flagship", "Upper Mid-tier", "Mid-tier"];
    case "cheapest that works":
    default:
      return ["Flagship", "Upper Mid-tier", "Mid-tier", "Lower-cost", "Third tier"];
  }
}

function getModelReason(
  modelTier: ModelTier,
  quality: QualityRequirement,
  savings: number,
  isCurrent: boolean
): string {
  if (isCurrent) {
    return `Matches your current selection and satisfies the "${quality}" requirement.`;
  }
  if (savings > 0.000001) {
    return `Fits "${quality}" (${modelTier}) while reducing raw token spend by ${money(savings)}/month.`;
  }
  return `Meets the "${quality}" (${modelTier}) tier at $${Math.abs(savings).toFixed(2)}/month ${savings < 0 ? "above" : "matching"} your current model.`;
}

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

    const allowedTiers = allowedTiersForQuality(workload.quality);

    const rankedModels = models
      .filter((model) => allowedTiers.includes(model.tier))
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
    <section className="mt-12 min-w-0 bg-transparent">
      {/* Editorial heading */}
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#ded3c8] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#b87960]">
            Model intelligence
          </p>

          <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#352f2a]">
            Spend less. Compare better.
          </h2>

          <p className="mt-2 max-w-lg text-sm leading-6 text-[#82776d]">
            The three lowest-cost alternatives for each workload,
            calculated using identical request and token volumes.
          </p>
        </div>

        <p className="text-xs text-[#978b80]">
          {comparisons.length}{" "}
          {comparisons.length === 1 ? "workload analysed" : "workloads analysed"}
        </p>
      </div>

      {/* Workloads */}
      <div className="space-y-10">
        {comparisons.map((workload) => (
          <div key={workload.id} className="min-w-0">
            {/* Workload context */}
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-[#352f2a]">
                  {workload.task || "Untitled workload"}
                </h3>

                <p className="mt-1 text-xs text-[#978b80]">
                  Currently using {workload.currentModelName}
                </p>
              </div>

              <span className="text-xs tabular-nums text-[#978b80]">
                {workload.requests.toLocaleString()} requests / month
              </span>
            </div>

            {/* Column labels */}
            <div className="grid grid-cols-[minmax(0,1fr)_100px_125px] gap-3 border-b border-[#ded3c8] pb-2 text-[9px] font-semibold uppercase tracking-[0.13em] text-[#a09285] sm:grid-cols-[minmax(0,1fr)_130px_150px]">
              <span>Model</span>
              <span className="text-right">Monthly cost</span>
              <span className="text-right">Difference</span>
            </div>

            {/* Continuous comparison rows */}
            <div>
              {workload.topModels.map((model, index) => {
                const savings = workload.currentCost - model.estimatedCost;
                const isCurrent = model.id === workload.modelId;

                return (
                  <div
                    key={model.id}
                    className="grid grid-cols-[minmax(0,1fr)_100px_125px] items-center gap-3 border-b border-[#eae1d8] py-5 transition-colors hover:bg-[#f3ece4]/60 sm:grid-cols-[minmax(0,1fr)_130px_150px]"
                  >
                    {/* Model identity */}
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="pt-0.5 font-serif text-lg text-[#b87960]">
                        0{index + 1}
                      </span>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="break-words text-sm font-semibold text-[#352f2a]">
                            {model.name}
                          </p>

                          {isCurrent && (
                            <span className="text-[9px] font-medium uppercase tracking-wide text-[#a56d55]">
                              Current
                            </span>
                          )}
                        </div>

                        <p className="mt-1 text-[10px] text-[#978b80]">
                          {model.provider} · {model.tier}
                        </p>

                        <p className="mt-1 text-[11px] leading-4 text-[#665a50]">
                          {getModelReason(
                            model.tier,
                            workload.quality,
                            savings,
                            isCurrent
                          )}
                        </p>
                      </div>
                    </div>

                    {/* Monthly price */}
                    <div className="text-right">
                      <p className="text-sm font-semibold tabular-nums text-[#352f2a]">
                        {money(model.estimatedCost)}
                      </p>
                      <p className="mt-1 text-[9px] text-[#a09285]">
                        USD / month
                      </p>
                    </div>

                    {/* Difference */}
                    <div className="text-right">
                      {savings > 0.000001 && (
                        <>
                          <p className="text-xs font-semibold tabular-nums text-[#71866d]">
                            −{money(savings)}
                          </p>
                          <p className="mt-1 text-[9px] text-[#82917b]">
                            lower cost
                          </p>
                        </>
                      )}

                      {savings < -0.000001 && (
                        <>
                          <p className="text-xs font-semibold tabular-nums text-[#a56d55]">
                            +{money(Math.abs(savings))}
                          </p>
                          <p className="mt-1 text-[9px] text-[#a56d55]">
                            higher cost
                          </p>
                        </>
                      )}

                      {Math.abs(savings) <= 0.000001 && (
                        <p className="text-xs text-[#978b80]">
                          No difference
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Methodology */}
      <div className="mt-7 max-w-2xl">
        <p className="text-[10px] leading-5 text-[#978b80]">
          Estimates use standard input and output token pricing from
          the project catalogue. They exclude caching, batch discounts,
          routing, quality differences and negotiated provider rates.
          Lower cost does not guarantee equivalent model performance.
        </p>
      </div>
    </section>
  );
}