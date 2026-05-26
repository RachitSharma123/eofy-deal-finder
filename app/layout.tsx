import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EOFY Deals Australia 2026 | AI Deal Finder",
  description:
    "Find the best EOFY deals in Australia 2026. Compare prices from JB Hi-Fi, Harvey Norman, Officeworks, Amazon AU. Tax-deductible deals for businesses.",
  keywords: "EOFY deals 2026 Australia, end of financial year deals, JB Hi-Fi EOFY, Harvey Norman EOFY, tax deductible tech Australia",
  openGraph: {
    title: "EOFY Deals Australia 2026",
    description: "AI-powered deal finder for Australian EOFY sales",
    type: "website",
  },
  other: {
    "commission-factory-verification": "2121b24e6efb437f85d6b7e48c36e571",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-eofy-navy">{children}</body>
    </html>
  );
}
