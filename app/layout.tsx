import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/react';

export const metadata: Metadata = {
  title: "Palak Jain — AI Engineer & Builder",
  description:
    "Second-year CS student and AI engineer. I build RAG pipelines, multi-agent systems, and full-stack AI products.",
  keywords: ["AI engineer", "portfolio", "RAG", "LangChain", "Next.js", "full-stack"],
  authors: [{ name: "Palak Jain" }],
  openGraph: {
    title: "Palak Jain — AI Engineer & Builder",
    description: "Building AI products that solve real problems.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0f",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased" style={{ background: "#0a0a0f", color: "#e8e8f0", overflowX: "hidden" }}>
        {children}

        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
