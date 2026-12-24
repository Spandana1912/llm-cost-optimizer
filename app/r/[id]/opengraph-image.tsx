
import { ImageResponse } from "next/og";
import { supabase } from "@/lib/supabase";

export const alt = "Meterline LLM Cost Optimization Report";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function OpenGraphImage({ params }: Props) {
  const { id } = await params;

  const { data: report } = await supabase
    .from("reports")
    .select("baseline_cost, optimized_cost, savings, savings_percent")
    .eq("id", id)
    .single();

  const baseline = Number(report?.baseline_cost ?? 0);
  const optimized = Number(report?.optimized_cost ?? 0);
  const savings = Number(report?.savings ?? 0);
  const savingsPercent = Number(report?.savings_percent ?? 0);

  const currency = (value: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
    }).format(value);

  const cardStyle = {
    flex: 1,
    display: "flex" as const,
    flexDirection: "column" as const,
    borderRadius: 18,
    padding: 28,
  };

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#050b1b",
          color: "#ffffff",
          padding: "65px 75px",
          fontFamily: "Arial",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              color: "#75a7ff",
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: 5,
            }}
          >
            METERLINE
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 35,
              fontSize: 58,
              fontWeight: 700,
            }}
          >
            Optimize every token.
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 15,
              color: "#aab8d0",
              fontSize: 25,
            }}
          >
            Your LLM Cost Optimization Report
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: 22,
            width: "100%",
          }}
        >
          <div
            style={{
              ...cardStyle,
              background: "#111c32",
              border: "1px solid #263753",
            }}
          >
            <div style={{ display: "flex", color: "#aab8d0", fontSize: 20 }}>
              Baseline cost
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 15,
                fontSize: 42,
                fontWeight: 700,
              }}
            >
              {currency(baseline)}
            </div>
          </div>

          <div
            style={{
              ...cardStyle,
              background: "#111c32",
              border: "1px solid #263753",
            }}
          >
            <div style={{ display: "flex", color: "#aab8d0", fontSize: 20 }}>
              Optimized cost
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 15,
                fontSize: 42,
                fontWeight: 700,
              }}
            >
              {currency(optimized)}
            </div>
          </div>

          <div
            style={{
              ...cardStyle,
              background: "#10243b",
              border: "1px solid #3979d9",
            }}
          >
            <div style={{ display: "flex", color: "#91baff", fontSize: 20 }}>
              Total savings
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 15,
                fontSize: 42,
                fontWeight: 700,
                color: "#69a5ff",
              }}
            >
              {currency(savings)}
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 8,
                color: "#aab8d0",
                fontSize: 18,
              }}
            >
              {savingsPercent.toFixed(2)}% saved
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            color: "#71819d",
            fontSize: 18,
          }}
        >
          <div style={{ display: "flex" }}>
            LLM Cost Optimization · Meterline
          </div>
          <div style={{ display: "flex" }}>
            Understand your spend. Optimize every token.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
