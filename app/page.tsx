
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { models } from "@/lib/models";
import { monthlyModelCost } from "@/lib/engine";
import AIIntake from "@/components/AIIntake";
import type { IntakeResponse } from "@/lib/intake-schema";
import ModelComparison from "@/components/ModelComparison";



type Workload = {
  id: number;
  modelId: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
  task: string;
  quality: "Low" | "Medium" | "High";
  repeatedPrefixShare: number;
  batchShare: number;
  downgradeShare: number;
  downgradeModelId: string;
  routeShare: number;
  routeModelId: string;
};

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

const createWorkload = (id: number): Workload => ({
  id,
  modelId: "gpt-6.3-astra",
  requests: 10000,
  inputTokens: 2000,
  outputTokens: 500,
  task: "General purpose",
  quality: "Medium",
  repeatedPrefixShare: 30,
  batchShare: 20,
  downgradeShare: 20,
  downgradeModelId: "gpt-6-luna",
  routeShare: 10,
  routeModelId: "gpt-6-luna",
});

const loadWorkloads = (): Workload[] => {
  if (typeof window === "undefined") {
    return [createWorkload(1)];
  }

  try {
    const saved = localStorage.getItem("llm-cost-workloads");

    if (saved) {
      const parsed: unknown = JSON.parse(saved);

      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as Workload[];
      }
    }
  } catch {
    // Keep the default workload if saved data is invalid.
  }

  return [createWorkload(1)];
};

const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);

function calculate(
  workload: Workload,
  enabled: {
    cache: boolean;
    batch: boolean;
    downgrade: boolean;
    routing: boolean;
    discount: boolean;
  }
) {
  const selected = models.find((m) => m.id === workload.modelId);

  if (!selected) return 0;

  return monthlyModelCost(
    workload.modelId,
    workload.requests,
    workload.inputTokens,
    workload.outputTokens,
    {
      cache:
        enabled.cache &&
        workload.repeatedPrefixShare > 0 &&
        selected.cacheReadPrice !== null &&
        selected.cacheWritePrice !== null
          ? {
              repeatedPrefixShare:
                workload.repeatedPrefixShare / 100,
            }
          : undefined,

      batch:
        enabled.batch &&
        workload.batchShare > 0 &&
        selected.batchDiscount !== null
          ? {
              batchShare: workload.batchShare / 100,
            }
          : undefined,

      downgrade:
        enabled.downgrade && workload.downgradeShare > 0
          ? {
              downgradeShare: workload.downgradeShare / 100,
              modelId: workload.downgradeModelId,
            }
          : undefined,

      routing:
        enabled.routing && workload.routeShare > 0
          ? {
              routeShare: workload.routeShare / 100,
              modelId: workload.routeModelId,
            }
          : undefined,

      discount: enabled.discount
        ? { discountRate: 0.2 }
        : undefined,
    }
  );
}

export default function Home() {
  const router = useRouter();

  const [isSavingReport, setIsSavingReport] = useState(false);
  const [reportError, setReportError] = useState<string | null>(null);

  const hydrated = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  const [workloads, setWorkloads] = useState<Workload[]>(
    loadWorkloads
  );

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(
        "llm-cost-workloads",
        JSON.stringify(workloads)
      );
    }
  }, [workloads, hydrated]);

  const updateWorkload = (
    id: number,
    field: keyof Workload,
    value: string | number
  ) => {
    setWorkloads((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const addWorkload = () => {
    setWorkloads((current) => [
      ...current,
      createWorkload(
        Math.max(0, ...current.map((w) => w.id)) + 1
      ),
    ]);
  };

  const removeWorkload = (id: number) => {
    setWorkloads((current) =>
      current.length > 1
        ? current.filter((w) => w.id !== id)
        : current
    );
  };

  const applyAIWorkloads = (data: IntakeResponse) => {
    const importedWorkloads: Workload[] = data.workloads.map(
      (item, index) => ({
        id: index + 1,
        modelId: item.modelId,
        requests: item.requests,
        inputTokens: item.inputTokens,
        outputTokens: item.outputTokens,
        task: item.task,
        quality: item.quality,
        repeatedPrefixShare: item.repeatedPrefixShare,
        batchShare: item.batchShare,
        downgradeShare: item.downgradeShare,
        downgradeModelId: item.downgradeModelId,
        routeShare: item.routeShare,
        routeModelId: item.routeModelId,
      })
    );

    setWorkloads(importedWorkloads);
  };

  const results = useMemo(() => {
    const baseline = workloads.reduce(
      (sum, w) =>
        sum +
        calculate(w, {
          cache: false,
          batch: false,
          downgrade: false,
          routing: false,
          discount: false,
        }),
      0
    );

    const stages = [
      {
        name: "Caching",
        enabled: {
          cache: true,
          batch: false,
          downgrade: false,
          routing: false,
          discount: false,
        },
      },
      {
        name: "Batch processing",
        enabled: {
          cache: true,
          batch: true,
          downgrade: false,
          routing: false,
          discount: false,
        },
      },
      {
        name: "Model downgrade",
        enabled: {
          cache: true,
          batch: true,
          downgrade: true,
          routing: false,
          discount: false,
        },
      },
      {
        name: "Smart routing",
        enabled: {
          cache: true,
          batch: true,
          downgrade: true,
          routing: true,
          discount: false,
        },
      },
      {
        name: "20% discount",
        enabled: {
          cache: true,
          batch: true,
          downgrade: true,
          routing: true,
          discount: true,
        },
      },
    ];

    const chart = stages.map((stage) => {
      const cost = workloads.reduce(
        (sum, w) => sum + calculate(w, stage.enabled),
        0
      );

      return {
        name: stage.name,
        cost,
        saved: Math.max(0, baseline - cost),
      };
    });

    const optimized = chart[chart.length - 1].cost;

    const lineResults = workloads.map((w) => {
      const original = calculate(w, {
        cache: false,
        batch: false,
        downgrade: false,
        routing: false,
        discount: false,
      });

      const final = calculate(w, {
        cache: true,
        batch: true,
        downgrade: true,
        routing: true,
        discount: true,
      });

      const selected = models.find((m) => m.id === w.modelId);

      return {
        ...w,
        modelName: selected?.name ?? w.modelId,
        original,
        optimized: final,
        saved: original - final,
      };
    });

    return {
      baseline,
      optimized,
      savings: baseline - optimized,
      savingsPercent:
        baseline > 0
          ? ((baseline - optimized) / baseline) * 100
          : 0,
      chart,
      lineResults,
    };
  }, [workloads]);

  // Save the current calculation and redirect to its public report.
  const saveAndShareReport = async () => {
    if (isSavingReport) return;

    setIsSavingReport(true);
    setReportError(null);

    try {
      const payload = {
        workloads: workloads.map((workload) => {
          const selected = models.find(
            (model) => model.id === workload.modelId
          );

          return {
            task: workload.task.trim() || "Untitled workload",
            modelId: workload.modelId,
            modelName: selected?.name ?? workload.modelId,
            provider: selected?.provider ?? "Unknown provider",
            requests: Math.round(workload.requests),
            inputTokens: Math.round(workload.inputTokens),
            outputTokens: Math.round(workload.outputTokens),
          };
        }),
        baselineCost: results.baseline,
        optimizedCost: results.optimized,
        savings: results.savings,
        savingsPercent: results.savingsPercent,
      };

      const response = await fetch("/api/reports", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data: {
        success?: boolean;
        url?: string;
        error?: string;
      } = await response.json();

      if (!response.ok || !data.success || !data.url) {
        throw new Error(
          data.error || "Unable to save your report. Please try again."
        );
      }

      router.push(data.url);
    } catch (error) {
      setReportError(
        error instanceof Error
          ? error.message
          : "Something went wrong while saving your report."
      );

      setIsSavingReport(false);
    }
  };

  const providers = [...new Set(models.map((m) => m.provider))];

  if (!hydrated) {
    return <main className="app-shell" />;
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <Link className="brand" href="/">
          <span className="brand-mark">M</span>
          <span>Meterline</span>
        </Link>

        <span className="topbar-note">
          LLM COST OPTIMIZER
        </span>
      </header>

      <section className="hero">
        <div className="eyebrow">
          MODEL COST INTELLIGENCE
        </div>

        <h1>
          Understand your LLM spend.
          <br />
          <span>Optimize every token.</span>
        </h1>

        <p>
          Model your monthly API usage, compare providers,
          and estimate potential savings with practical
          optimization strategies.
        </p>
      </section>

      <section className="ai-intake-section">
        <AIIntake onApply={applyAIWorkloads} />
      </section>

      <section className="dashboard-grid" id="calculator">
        <div className="main-column">
          <div className="section-heading">
            <div>
              <div className="eyebrow">YOUR WORKLOADS</div>
              <h2>Usage configuration</h2>
              <p>
                Define the models and workloads you currently run.
              </p>
            </div>

            <button
              className="primary-button"
              onClick={addWorkload}
            >
              + Add workload
            </button>
          </div>

          {workloads.map((workload, index) => {
            const selected = models.find(
              (m) => m.id === workload.modelId
            );

            const downgradeOptions = models.filter(
              (m) =>
                m.id !== workload.modelId &&
                m.inputPrice <= (selected?.inputPrice ?? 0) &&
                m.outputPrice <= (selected?.outputPrice ?? 0)
            );

            const routeOptions = models.filter(
              (m) => m.id !== workload.modelId
            );

            return (
              <article
                className="workload-card"
                key={workload.id}
              >
                <div className="workload-header">
                  <div>
                    <span className="workload-number">
                      WORKLOAD{" "}
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3>
                      {workload.task || "Untitled workload"}
                    </h3>
                  </div>

                  <button
                    className="remove-button"
                    onClick={() => removeWorkload(workload.id)}
                    disabled={workloads.length === 1}
                  >
                    Remove
                  </button>
                </div>

                <div className="field-grid">
                  <label className="field full">
                    Model

                    <select
                      value={workload.modelId}
                      onChange={(e) =>
                        updateWorkload(
                          workload.id,
                          "modelId",
                          e.target.value
                        )
                      }
                    >
                      {providers.map((provider) => (
                        <optgroup
                          label={provider}
                          key={provider}
                        >
                          {models
                            .filter((m) => m.provider === provider)
                            .map((m) => (
                              <option
                                value={m.id}
                                key={m.id}
                              >
                                {m.name} — ${m.inputPrice} / $
                                {m.outputPrice} per MTok
                              </option>
                            ))}
                        </optgroup>
                      ))}
                    </select>
                  </label>

                  <label className="field">
                    Monthly requests

                    <input
                      type="number"
                      min="0"
                      value={workload.requests}
                      onChange={(e) =>
                        updateWorkload(
                          workload.id,
                          "requests",
                          Math.max(0, Number(e.target.value))
                        )
                      }
                    />
                  </label>

                  <label className="field">
                    Input tokens / request

                    <input
                      type="number"
                      min="0"
                      value={workload.inputTokens}
                      onChange={(e) =>
                        updateWorkload(
                          workload.id,
                          "inputTokens",
                          Math.max(0, Number(e.target.value))
                        )
                      }
                    />
                  </label>

                  <label className="field">
                    Output tokens / request

                    <input
                      type="number"
                      min="0"
                      value={workload.outputTokens}
                      onChange={(e) =>
                        updateWorkload(
                          workload.id,
                          "outputTokens",
                          Math.max(0, Number(e.target.value))
                        )
                      }
                    />
                  </label>

                  <label className="field">
                    Task / use case

                    <input
                      value={workload.task}
                      onChange={(e) =>
                        updateWorkload(
                          workload.id,
                          "task",
                          e.target.value
                        )
                      }
                      placeholder="e.g. Customer support"
                    />
                  </label>

                  <label className="field">
                    Quality requirement

                    <select
                      value={workload.quality}
                      onChange={(e) =>
                        updateWorkload(
                          workload.id,
                          "quality",
                          e.target.value
                        )
                      }
                    >
                      <option>Low</option>
                      <option>Medium</option>
                      <option>High</option>
                    </select>
                  </label>
                </div>

                <div className="optimization-fields">
                  <div className="subheading">
                    Optimization assumptions
                  </div>

                  <div className="field-grid">
                    <label className="field">
                      Repeated-prefix share (%)

                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={workload.repeatedPrefixShare}
                        onChange={(e) =>
                          updateWorkload(
                            workload.id,
                            "repeatedPrefixShare",
                            Math.min(
                              100,
                              Math.max(0, Number(e.target.value))
                            )
                          )
                        }
                      />

                      <small>
                        {selected?.cacheReadPrice !== null &&
                        selected?.cacheWritePrice !== null
                          ? "Applied when cache pricing is available."
                          : "Caching unavailable for this model."}
                      </small>
                    </label>

                    <label className="field">
                      Batch share (%)

                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={workload.batchShare}
                        onChange={(e) =>
                          updateWorkload(
                            workload.id,
                            "batchShare",
                            Math.min(
                              100,
                              Math.max(0, Number(e.target.value))
                            )
                          )
                        }
                      />

                      <small>
                        {selected?.batchDiscount !== null
                          ? "Uses the catalogue batch discount."
                          : "Batch discount not listed for this model."}
                      </small>
                    </label>

                    <label className="field">
                      Model downgrade share (%)

                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={workload.downgradeShare}
                        onChange={(e) =>
                          updateWorkload(
                            workload.id,
                            "downgradeShare",
                            Math.min(
                              100,
                              Math.max(0, Number(e.target.value))
                            )
                          )
                        }
                      />
                    </label>

                    <label className="field">
                      Cheaper downgrade model

                      <select
                        value={workload.downgradeModelId}
                        onChange={(e) =>
                          updateWorkload(
                            workload.id,
                            "downgradeModelId",
                            e.target.value
                          )
                        }
                      >
                        {downgradeOptions.map((m) => (
                          <option value={m.id} key={m.id}>
                            {m.name}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="field">
                      Smart routing share (%)

                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={workload.routeShare}
                        onChange={(e) =>
                          updateWorkload(
                            workload.id,
                            "routeShare",
                            Math.min(
                              100,
                              Math.max(0, Number(e.target.value))
                            )
                          )
                        }
                      />
                    </label>

                    <label className="field">
                      Routed model

                      <select
                        value={workload.routeModelId}
                        onChange={(e) =>
                          updateWorkload(
                            workload.id,
                            "routeModelId",
                            e.target.value
                          )
                        }
                      >
                        {routeOptions.map((m) => (
                          <option value={m.id} key={m.id}>
                            {m.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </div>
              </article>
            );
          })}

          <div className="storage-note">
            <span className="status-dot" />
            Your workload configuration is automatically saved
            in this browser.
          </div>
        </div>

        <aside className="results-column">
          <div className="eyebrow">COST ANALYSIS</div>
          <h2>Monthly overview</h2>

          <p className="results-intro">
            Estimated costs based on your workload configuration.
          </p>

          <div className="metric-card">
            <span>Current monthly cost</span>
            <strong>{money(results.baseline)}</strong>
            <small>Before optimization</small>
          </div>

          <div className="metric-card highlight">
            <span>Optimized monthly cost</span>
            <strong>{money(results.optimized)}</strong>
            <small>
              After selected optimization assumptions
            </small>
          </div>

          <div className="savings-card">
            <span>Estimated monthly savings</span>
            <strong>{money(results.savings)}</strong>

            <div className="savings-percent">
              {results.savingsPercent.toFixed(1)}% estimated
              reduction
            </div>
          </div>

          <button
            className="primary-button"
            type="button"
            onClick={saveAndShareReport}
            disabled={isSavingReport}
            style={{ width: "100%", marginTop: "12px" }}
          >
            {isSavingReport ? "Saving report..." : "Save & Share Report"}
          </button>

          {reportError && (
            <div className="insight-box" role="alert">
              <strong>Report could not be saved</strong>
              <p>{reportError}</p>
            </div>
          )}

          {results.savings < 50 && (
            <div className="insight-box">
              <strong>Small savings opportunity</strong>
              <p>
                Your estimated savings are below $50 per month.
                The current workload may not justify additional
                optimization complexity.
              </p>
            </div>
          )}

          {results.savings > 1000 && (
            <div className="insight-box opportunity">
              <strong>
                Significant optimization opportunity
              </strong>

              <p>
                Your estimated savings exceed $1,000 per month.
                This workload may benefit from a more detailed
                optimization review.
              </p>

              <a href="mailto:hello@meterline.ai">
                Talk to Meterline →
              </a>
            </div>
          )}

          <div className="breakdown-card">
            <h3>Workload breakdown</h3>

            {results.lineResults.map((line) => (
              <div
                className="breakdown-row"
                key={line.id}
              >
                <div>
                  <strong>
                    {line.task || line.modelName}
                  </strong>
                  <small>{line.modelName}</small>
                </div>

                <div className="breakdown-values">
                  <strong>{money(line.optimized)}</strong>
                  <small>{money(line.saved)} saved</small>
                </div>
              </div>
            ))}
          </div>

          <div className="chart-card">
            <h3>Optimization impact</h3>

            <p>
              Estimated cost after each cumulative optimization
              stage.
            </p>

            {results.chart.map((item) => {
              const width =
                results.baseline > 0
                  ? Math.max(
                      2,
                      (item.cost / results.baseline) * 100
                    )
                  : 0;

              return (
                <div className="chart-row" key={item.name}>
                  <div className="chart-label">
                    <span>{item.name}</span>
                    <strong>{money(item.cost)}</strong>
                  </div>

                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{ width: `${width}%` }}
                    />
                  </div>
                </div>
              );
            })}

            <small className="chart-footnote">
              Stages are cumulative. Actual savings depend on
              workload behavior, provider eligibility, and
              implementation.
            </small>
          </div>
          <ModelComparison workloads={workloads} />
        </aside>
      </section>

      <footer className="footer">
        <span>Meterline · LLM Cost Intelligence</span>
        <span>
          Estimates are based on the pricing catalogue in this
          project.
        </span>
      </footer>
    </main>
  );
}
