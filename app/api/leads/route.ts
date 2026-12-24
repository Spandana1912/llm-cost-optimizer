
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import { supabase } from "@/lib/supabase";

const leadSchema = z.object({
  email: z.string().trim().email().max(254),
  company: z.string().trim().max(150).optional().default(""),
  role: z.string().trim().max(100).optional().default(""),
  monthlySpendBand: z.enum([
    "Under $100",
    "$100 - $500",
    "$500 - $1,000",
    "$1,000 - $5,000",
    "$5,000 - $10,000",
    "Above $10,000",
  ]),
  reportId: z.string().uuid().optional().nullable(),
});

const MAX_REQUESTS_PER_HOUR = 5;

const rateLimits = new Map<
  string,
  { count: number; startedAt: number }
>();

function getClientIp(request: NextRequest) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const hour = 60 * 60 * 1000;
  const entry = rateLimits.get(ip);

  if (!entry || now - entry.startedAt >= hour) {
    rateLimits.set(ip, { count: 1, startedAt: now });
    return false;
  }

  if (entry.count >= MAX_REQUESTS_PER_HOUR) {
    return true;
  }

  entry.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  try {
    if (isRateLimited(getClientIp(request))) {
      return NextResponse.json(
        { error: "Too many submissions. Please try again later." },
        { status: 429 }
      );
    }

    const body: unknown = await request.json();
    const validation = leadSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          error: "Invalid lead information.",
          details: validation.error.flatten(),
        },
        { status: 400 }
      );
    }

    const lead = validation.data;

    if (lead.reportId) {
      const { data: report, error: reportError } = await supabase
        .from("reports")
        .select("id")
        .eq("id", lead.reportId)
        .maybeSingle();

      if (reportError) {
        console.error("Report lookup failed:", reportError);
        return NextResponse.json(
          { error: "Unable to verify the report." },
          { status: 500 }
        );
      }

      if (!report) {
        return NextResponse.json(
          { error: "The associated report was not found." },
          { status: 404 }
        );
      }
    }

    const { data: savedLead, error } = await supabase
      .from("leads")
      .insert({
        email: lead.email,
        company: lead.company || null,
        role: lead.role || null,
        monthly_spend_band: lead.monthlySpendBand,
        report_id: lead.reportId || null,
      })
      .select("id")
      .single();

    if (error || !savedLead) {
      console.error("Lead insert failed:", error);
      return NextResponse.json(
        { error: "Unable to save your information." },
        { status: 500 }
      );
    }

    // Email delivery is attempted only when Resend is configured.
    const resendApiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.RESEND_FROM_EMAIL;

    if (resendApiKey && fromEmail) {
      try {
        const resend = new Resend(resendApiKey);
        const appOrigin =
          process.env.NEXT_PUBLIC_APP_URL || request.nextUrl.origin;
        const reportUrl = lead.reportId
          ? `${appOrigin}/r/${lead.reportId}`
          : null;

        const { error: emailError } = await resend.emails.send({
          from: fromEmail,
          to: [lead.email],
          subject: "Your Meterline optimization inquiry",
          html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6;">
              <h2>Thank you for your interest in Meterline.</h2>
              <p>We have received your LLM cost optimization inquiry.</p>
              ${
                reportUrl
                  ? `<p>View your saved cost report here: <a href="${reportUrl}">${reportUrl}</a></p>`
                  : ""
              }
              <p>Our team will review your information and follow up if appropriate.</p>
              <p>— Meterline</p>
            </div>
          `,
        });

        if (emailError) {
          console.error("Resend email failed:", emailError);
        }
      } catch (emailError) {
        console.error("Email sending error:", emailError);
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your information has been saved.",
        leadId: savedLead.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Lead submission error:", error);

    return NextResponse.json(
      { error: "Unable to process your submission." },
      { status: 500 }
    );
  }
}
