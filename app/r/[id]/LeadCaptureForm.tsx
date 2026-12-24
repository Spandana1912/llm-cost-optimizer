
"use client";

import { FormEvent, useState } from "react";

type LeadCaptureFormProps = {
  reportId: string;
};

export default function LeadCaptureForm({
  reportId,
}: LeadCaptureFormProps) {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [monthlySpendBand, setMonthlySpendBand] = useState("$500 - $1,000");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsSubmitting(true);
    setMessage("");
    setIsSuccess(false);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          company,
          role,
          monthlySpendBand,
          reportId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to submit your information.");
      }

      setIsSuccess(true);
      setMessage(
        "Thank you! Your information has been saved successfully."
      );

      setEmail("");
      setCompany("");
      setRole("");
      setMonthlySpendBand("$500 - $1,000");
    } catch (error) {
      setIsSuccess(false);
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="mt-10 rounded-2xl border border-blue-500/30 bg-slate-900 p-6 sm:p-8">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold tracking-widest text-blue-400">
          LET'S CONNECT
        </p>

        <h2 className="mt-3 text-2xl font-bold">
          Want to optimize your LLM costs?
        </h2>

        <p className="mt-3 text-sm leading-6 text-slate-400">
          Share a few details about your AI workload. We'll save your
          inquiry and send a confirmation email when email delivery
          is available.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div>
          <label
            htmlFor="lead-email"
            className="mb-2 block text-sm font-medium text-slate-300"
          >
            Email address *
          </label>

          <input
            id="lead-email"
            type="email"
            required
            maxLength={254}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-blue-500"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="lead-company"
              className="mb-2 block text-sm font-medium text-slate-300"
            >
              Company (optional)
            </label>

            <input
              id="lead-company"
              type="text"
              maxLength={150}
              value={company}
              onChange={(event) => setCompany(event.target.value)}
              placeholder="Your company"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="lead-role"
              className="mb-2 block text-sm font-medium text-slate-300"
            >
              Your role (optional)
            </label>

            <input
              id="lead-role"
              type="text"
              maxLength={100}
              value={role}
              onChange={(event) => setRole(event.target.value)}
              placeholder="Developer, Founder, etc."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-blue-500"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="lead-spend"
            className="mb-2 block text-sm font-medium text-slate-300"
          >
            Monthly LLM spend *
          </label>

          <select
            id="lead-spend"
            required
            value={monthlySpendBand}
            onChange={(event) => setMonthlySpendBand(event.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-blue-500"
          >
            <option value="Under $100">Under $100</option>
            <option value="$100 - $500">$100 - $500</option>
            <option value="$500 - $1,000">$500 - $1,000</option>
            <option value="$1,000 - $5,000">$1,000 - $5,000</option>
            <option value="$5,000 - $10,000">$5,000 - $10,000</option>
            <option value="Above $10,000">Above $10,000</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {isSubmitting ? "Submitting..." : "Submit inquiry"}
        </button>

        {message && (
          <p
            role="status"
            className={`text-sm ${
              isSuccess ? "text-green-400" : "text-red-400"
            }`}
          >
            {message}
          </p>
        )}

        <p className="text-xs text-slate-500">
          Your details are stored securely and are not displayed on
          this public report.
        </p>
      </form>
    </section>
  );
}
