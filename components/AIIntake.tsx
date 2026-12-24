"use client";

import { useState } from "react";
import type { IntakeResponse } from "@/lib/intake-schema";

interface AIIntakeProps {
  onApply: (data: IntakeResponse) => void;
}

export default function AIIntake({ onApply }: AIIntakeProps) {
  const [description, setDescription] = useState("");
  const [result, setResult] = useState<IntakeResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [applied, setApplied] = useState(false);

  async function handleAnalyze() {
    setError("");
    setApplied(false);
    setResult(null);

    if (description.trim().length < 20) {
      setError("Please describe your workload using at least 20 characters.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description: description.trim() }),
      });

      const data: unknown = await response.json();

      if (!response.ok) {
        const message =
          typeof data === "object" &&
          data !== null &&
          "error" in data &&
          typeof data.error === "string"
            ? data.error
            : "Unable to analyze your workload.";

        throw new Error(message);
      }

      if (
        typeof data !== "object" ||
        data === null ||
        !("success" in data) ||
        data.success !== true ||
        !("data" in data)
      ) {
        throw new Error("Invalid response received from the AI service.");
      }

      setResult(data.data as IntakeResponse);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please use the manual workload form."
      );
    } finally {
      setLoading(false);
    }
  }

  function updateWorkload(
    index: number,
    field: "task" | "requests" | "inputTokens" | "outputTokens" | "quality",
    value: string
  ) {
    if (!result) return;

    const updated = [...result.workloads];
    const workload = { ...updated[index] };

    if (field === "task") {
      workload.task = value;
    } else if (field === "quality") {
      workload.quality = value as
        | "must stay frontier"
        | "good enough is fine"
        | "cheapest that works";
    } else {
      const numberValue = Number(value);

      if (!Number.isFinite(numberValue) || numberValue < 0) return;

      workload[field] = Math.floor(numberValue);
    }

    updated[index] = workload;
    setResult({ ...result, workloads: updated });
    setApplied(false);
  }

  function handleApply() {
    if (!result || result.workloads.length === 0) {
      setError("No workload details are available to apply.");
      return;
    }

    try {
      onApply(result);
      setApplied(true);
      setError("");

      window.setTimeout(() => {
        document.getElementById("calculator")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to apply the workload to the calculator."
      );
    }
  }

  return (
    <section className="space-y-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
      <div>
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--surface-raised)] text-lg text-[var(--accent)]">
            ✦
          </span>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              Intelligent workload setup
            </p>
            <h2 className="mt-1 font-serif text-2xl text-[var(--text)]">
              AI Workload Intake
            </h2>
          </div>
        </div>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)]">
          Describe your LLM application in plain English. Gemini will estimate
          your workload parameters and prepare them for cost analysis.
        </p>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="workload-description"
          className="block text-sm font-medium text-[var(--text)]"
        >
          Describe your workload
        </label>

        <textarea
          id="workload-description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          maxLength={3000}
          rows={5}
          placeholder="e.g. I run a customer support chatbot with 10,000 monthly requests, around 2,000 input tokens and 500 output tokens per request..."
          className="w-full resize-y rounded-xl border border-[var(--border)] bg-[#fffefa] p-4 text-sm leading-6 text-[var(--text)] placeholder:text-[#a69a8e] transition focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/15"
        />

        <p className="text-right text-xs text-[var(--muted)]">
          {description.length}/3000 characters
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleAnalyze}
          disabled={loading || description.trim().length < 20}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-strong)] disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0"
        >
          {loading && (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          )}
          {loading ? "Analyzing workload..." : "Analyze with Gemini"}
          {!loading && <span aria-hidden="true">→</span>}
        </button>

        <p className="text-xs text-[var(--muted)]">
          AI-assisted estimation · Review before applying
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-[#e7c8bd] bg-[#fbefeb] p-4 text-sm text-[#9b4938]"
        >
          {error}
        </div>
      )}

      {result && (
        <div className="space-y-5 border-t border-[var(--border)] pt-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                Analysis complete
              </p>
              <h3 className="mt-1 font-serif text-xl text-[var(--text)]">
                Extracted workload details
              </h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                Review and edit the estimated values before applying them.
                Fields marked as inferred were estimated by Gemini.
              </p>
            </div>

            <span className="rounded-full bg-[var(--green-soft)] px-3 py-1.5 text-xs font-medium text-[var(--green)]">
              {result.workloads.length} workload
              {result.workloads.length === 1 ? "" : "s"} detected
            </span>
          </div>

          {result.workloads.map((workload, index) => (
            <div
              key={`${workload.modelId}-${index}`}
              className="space-y-4 rounded-xl border border-[var(--border)] bg-[#fffefa] p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border)] pb-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                    Workload {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-1 font-semibold text-[var(--text)]">
                    {workload.modelName}
                  </p>
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    {workload.provider} · {workload.task}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="space-y-1.5 text-xs font-medium text-[var(--muted)]">
                  Task
                  <input
                    value={workload.task}
                    onChange={(event) =>
                      updateWorkload(index, "task", event.target.value)
                    }
                    className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 text-sm text-[var(--text)] outline-none transition focus:border-[var(--accent)]"
                  />
                </label>

                <label className="space-y-1.5 text-xs font-medium text-[var(--muted)]">
                  Quality requirement
                  <select
                    value={workload.quality}
                    onChange={(event) =>
                      updateWorkload(index, "quality", event.target.value)
                    }
                    className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 text-sm text-[var(--text)] outline-none transition focus:border-[var(--accent)]"
                  >
                    <option value="must stay frontier">
                      must stay frontier
                    </option>
                    <option value="good enough is fine">
                      good enough is fine
                    </option>
                    <option value="cheapest that works">
                      cheapest that works
                    </option>
                  </select>
                </label>

                <label className="space-y-1.5 text-xs font-medium text-[var(--muted)]">
                  Monthly requests
                  <input
                    type="number"
                    min="0"
                    value={workload.requests}
                    onChange={(event) =>
                      updateWorkload(index, "requests", event.target.value)
                    }
                    className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 text-sm text-[var(--text)] outline-none transition focus:border-[var(--accent)]"
                  />
                </label>

                <label className="space-y-1.5 text-xs font-medium text-[var(--muted)]">
                  Input tokens per request
                  <input
                    type="number"
                    min="0"
                    value={workload.inputTokens}
                    onChange={(event) =>
                      updateWorkload(index, "inputTokens", event.target.value)
                    }
                    className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 text-sm text-[var(--text)] outline-none transition focus:border-[var(--accent)]"
                  />
                </label>

                <label className="space-y-1.5 text-xs font-medium text-[var(--muted)] sm:col-span-2">
                  Output tokens per request
                  <input
                    type="number"
                    min="0"
                    value={workload.outputTokens}
                    onChange={(event) =>
                      updateWorkload(index, "outputTokens", event.target.value)
                    }
                    className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 text-sm text-[var(--text)] outline-none transition focus:border-[var(--accent)]"
                  />
                </label>
              </div>

              {workload.inferredFields.length > 0 && (
                <div className="rounded-lg border border-[#e8d8b9] bg-[#f8f1e4] p-3">
                  <p className="text-xs font-semibold text-[#87683d]">
                    AI-inferred fields
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#8b7658]">
                    {workload.inferredFields.join(", ")}
                  </p>
                </div>
              )}

              {workload.assumptions.length > 0 && (
                <div className="border-t border-[var(--border)] pt-3">
                  <p className="text-xs font-semibold text-[var(--text)]">
                    Assumptions
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-5 text-[var(--muted)]">
                    {workload.assumptions.map((assumption, i) => (
                      <li key={i}>{assumption}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}

          {result.notes.length > 0 && (
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-raised)] p-4">
              <p className="text-xs font-semibold text-[var(--text)]">
                Gemini analysis notes
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-5 text-[var(--muted)]">
                {result.notes.map((note, index) => (
                  <li key={index}>{note}</li>
                ))}
              </ul>
            </div>
          )}

          <button
            type="button"
            onClick={handleApply}
            className="w-full rounded-full bg-[var(--green)] px-6 py-3.5 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:opacity-90"
          >
            Apply workload to calculator →
          </button>

          {applied && (
            <p
              role="status"
              className="rounded-xl border border-[#cbd9c5] bg-[var(--green-soft)] p-4 text-sm text-[var(--green)]"
            >
              Workload successfully applied! Your calculator has been updated.
            </p>
          )}
        </div>
      )}
    </section>
  );
}