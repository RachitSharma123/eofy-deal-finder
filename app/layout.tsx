import type { Metadata } from "next";
import "./globals.css";

const BASE_URL = "https://www.eofy.bargains";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "EOFY Deals Australia 2026 | AI Deal Finder",
    template: "%s | EOFY Deals AU",
  },
  description:
    "Find Australia's best EOFY deals in seconds. We scan JB Hi-Fi, Harvey Norman, Officeworks and Amazon AU so you don't have to. Tax-deductible items flagged automatically.",
  keywords:
    "EOFY deals 2026 Australia, end of financial year deals, JB Hi-Fi EOFY, Harvey Norman EOFY, tax deductible tech Australia, EOFY sale 2026",
  authors: [{ name: "EOFY Deals AU", url: BASE_URL }],
  creator: "EOFY Deals AU",
  publisher: "EOFY Deals AU",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  alternates: { canonical: BASE_URL },
  openGraph: {
    title: "EOFY Deals Australia 2026 | AI Deal Finder",
    description:
      "Find Australia's best EOFY deals in seconds. JB Hi-Fi, Harvey Norman, Officeworks, Amazon AU compared instantly.",
    url: BASE_URL,
    siteName: "EOFY Deals AU",
    locale: "en_AU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "EOFY Deals Australia 2026 | AI Deal Finder",
    description: "Find Australia's best EOFY deals. AI-powered, retailers compared instantly.",
  },
  other: {
    "commission-factory-verification": "2121b24e6efb437f85d6b7e48c36e571",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: "EOFY Deals AU",
      description: "AI-powered EOFY deal finder for Australia",
      potentialAction: {
        "@type": "SearchAction",
        target: { "@type": "EntryPoint", urlTemplate: `${BASE_URL}/?q={search_term_string}` },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "EOFY Deals AU",
      url: BASE_URL,
      description: "Independent Australian EOFY deal aggregator",
      contactPoint: { "@type": "ContactPoint", email: "hello@eofy.bargains", contactType: "customer service" },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-eofy-navy">{children}</body>
    </html>
  );
}
