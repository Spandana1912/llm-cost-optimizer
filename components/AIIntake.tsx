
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
      workload.quality = value as "Low" | "Medium" | "High";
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
    <section className="rounded-2xl border border-slate-700 bg-slate-900/70 p-5 space-y-5">
      <div>
        <div className="flex items-center gap-2">
          <span className="text-xl">✦</span>
          <h2 className="text-lg font-semibold text-white">
            AI Workload Intake
          </h2>
        </div>

        <p className="mt-1 text-sm text-slate-400">
          Describe your LLM application in plain English. Gemini will
          estimate the workload parameters for your cost analysis.
        </p>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="workload-description"
          className="block text-sm font-medium text-slate-200"
        >
          Describe your workload
        </label>

        <textarea
          id="workload-description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          maxLength={3000}
          rows={5}
          placeholder="Describe your LLM application, monthly requests, input and output tokens, and repeated prompts..."
          className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
        />

        <p className="text-right text-xs text-slate-500">
          {description.length}/3000 characters
        </p>
      </div>

      <button
        type="button"
        onClick={handleAnalyze}
        disabled={loading || description.trim().length < 20}
        className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Analyzing workload..." : "Analyze with Gemini"}
      </button>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300"
        >
          {error}
        </div>
      )}

      {result && (
        <div className="space-y-4 border-t border-slate-700 pt-5">
          <div>
            <h3 className="font-semibold text-white">
              Extracted workload details
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              Review and edit the estimated values before applying them.
              Fields marked as inferred were estimated by Gemini.
            </p>
          </div>

          {result.workloads.map((workload, index) => (
            <div
              key={`${workload.modelId}-${index}`}
              className="space-y-3 rounded-xl border border-slate-700 bg-slate-950/70 p-4"
            >
              <div>
                <p className="text-sm font-semibold text-white">
                  Workload {index + 1}: {workload.modelName}
                </p>
                <p className="text-xs text-slate-400">
                  {workload.provider} · {workload.task}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="space-y-1 text-xs text-slate-400">
                  Task
                  <input
                    value={workload.task}
                    onChange={(event) =>
                      updateWorkload(index, "task", event.target.value)
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 p-2 text-sm text-white"
                  />
                </label>

                <label className="space-y-1 text-xs text-slate-400">
                  Quality
                  <select
                    value={workload.quality}
                    onChange={(event) =>
                      updateWorkload(index, "quality", event.target.value)
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 p-2 text-sm text-white"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </label>

                <label className="space-y-1 text-xs text-slate-400">
                  Monthly requests
                  <input
                    type="number"
                    min="0"
                    value={workload.requests}
                    onChange={(event) =>
                      updateWorkload(index, "requests", event.target.value)
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 p-2 text-sm text-white"
                  />
                </label>

                <label className="space-y-1 text-xs text-slate-400">
                  Input tokens per request
                  <input
                    type="number"
                    min="0"
                    value={workload.inputTokens}
                    onChange={(event) =>
                      updateWorkload(index, "inputTokens", event.target.value)
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 p-2 text-sm text-white"
                  />
                </label>

                <label className="space-y-1 text-xs text-slate-400">
                  Output tokens per request
                  <input
                    type="number"
                    min="0"
                    value={workload.outputTokens}
                    onChange={(event) =>
                      updateWorkload(index, "outputTokens", event.target.value)
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 p-2 text-sm text-white"
                  />
                </label>
              </div>

              {workload.inferredFields.length > 0 && (
                <div className="rounded-lg bg-amber-500/10 p-3">
                  <p className="text-xs font-semibold text-amber-300">
                    AI-inferred fields
                  </p>
                  <p className="mt-1 text-xs text-amber-200/80">
                    {workload.inferredFields.join(", ")}
                  </p>
                </div>
              )}

              {workload.assumptions.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-slate-300">
                    Assumptions
                  </p>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-xs text-slate-400">
                    {workload.assumptions.map((assumption, i) => (
                      <li key={i}>{assumption}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}

          {result.notes.length > 0 && (
            <div className="rounded-lg bg-blue-500/10 p-3">
              <p className="text-xs font-semibold text-blue-300">AI notes</p>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-xs text-blue-200/80">
                {result.notes.map((note, index) => (
                  <li key={index}>{note}</li>
                ))}
              </ul>
            </div>
          )}

          <button
            type="button"
            onClick={handleApply}
            className="w-full rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500"
          >
            Apply workload to calculator
          </button>

          {applied && (
            <p
              role="status"
              className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-300"
            >
              Workload successfully applied! Your calculator has been updated.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
