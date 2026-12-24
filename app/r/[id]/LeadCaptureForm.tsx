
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

  const inputClass =
    "w-full rounded-lg border border-[#e5d9cd] bg-[#fffdfa] px-4 py-3 text-sm text-[#352f2a] outline-none transition placeholder:text-[#b2a69b] focus:border-[#b87960] focus:ring-2 focus:ring-[#b87960]/10";

  const labelClass =
    "mb-2 block text-[11px] font-semibold text-[#665a50]";

  return (
    <section className="mt-16 border-t border-[#ded3c8] pt-10">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        {/* Introduction */}
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b87960]">
            Let&apos;s connect
          </p>

          <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-[#352f2a]">
            Want to optimize your LLM costs?
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#82776d]">
            Share a few details about your AI workload. We&apos;ll
            save your inquiry and send a confirmation email when
            email delivery is available.
          </p>

          <p className="mt-6 text-xs leading-6 text-[#978b80]">
            Your details are stored securely and are not displayed
            on this public report.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="min-w-0 space-y-5"
        >
          <div>
            <label htmlFor="lead-email" className={labelClass}>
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
              className={inputClass}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="min-w-0">
              <label htmlFor="lead-company" className={labelClass}>
                Company (optional)
              </label>

              <input
                id="lead-company"
                type="text"
                maxLength={150}
                value={company}
                onChange={(event) => setCompany(event.target.value)}
                placeholder="Your company"
                className={inputClass}
              />
            </div>

            <div className="min-w-0">
              <label htmlFor="lead-role" className={labelClass}>
                Your role (optional)
              </label>

              <input
                id="lead-role"
                type="text"
                maxLength={100}
                value={role}
                onChange={(event) => setRole(event.target.value)}
                placeholder="Developer, Founder, etc."
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="lead-spend" className={labelClass}>
              Monthly LLM spend *
            </label>

            <select
              id="lead-spend"
              required
              value={monthlySpendBand}
              onChange={(event) => setMonthlySpendBand(event.target.value)}
              className={inputClass}
            >
              <option value="Under $100">Under $100</option>
              <option value="$100 - $500">$100 - $500</option>
              <option value="$500 - $1,000">$500 - $1,000</option>
              <option value="$1,000 - $5,000">$1,000 - $5,000</option>
              <option value="$5,000 - $10,000">$5,000 - $10,000</option>
              <option value="Above $10,000">Above $10,000</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-full bg-[#b87960] px-7 py-3 text-xs font-semibold text-white transition hover:bg-[#9f624c] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Submitting..." : "Submit inquiry"}
            </button>

            {message && (
              <p
                role="status"
                className={`text-xs leading-5 ${
                  isSuccess ? "text-[#71866d]" : "text-[#a34f45]"
                }`}
              >
                {message}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}