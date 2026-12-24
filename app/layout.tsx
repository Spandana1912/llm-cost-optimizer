
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://llm-cost-optimizer-liart.vercel.app"),
  title: {
    default: "Meterline | LLM Cost Intelligence",
    template: "%s | Meterline",
  },
  description:
    "Understand your LLM API spend, compare model providers, and estimate monthly savings with practical cost optimization strategies.",
  applicationName: "Meterline",
  openGraph: {
    title: "Meterline | LLM Cost Intelligence",
    description:
      "Model your monthly API usage, compare providers, and optimize every token.",
    siteName: "Meterline",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Meterline | LLM Cost Intelligence",
    description:
      "Understand your LLM spend. Optimize every token.",
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
