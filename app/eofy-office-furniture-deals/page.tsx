import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EOFY Office Furniture Deals 2026 Australia | Desks & Chairs",
  description:
    "Best EOFY office furniture deals in Australia 2026. Standing desks, ergonomic chairs. Officeworks, Amazon AU compared. Tax deductible for home office workers.",
  openGraph: {
    title: "EOFY Office Furniture Deals 2026 Australia",
    description: "Standing desks, ergonomic chairs. Tax deductible before June 30. All retailers compared.",
    url: "https://www.eofy.bargains/eofy-office-furniture-deals",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "EOFY Office Furniture Deals 2026" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EOFY Office Furniture Deals 2026 Australia",
    description: "Standing desks, ergonomic chairs. Tax deductible before June 30.",
    images: ["/opengraph-image.png"],
  },
  alternates: { canonical: "https://www.eofy.bargains/eofy-office-furniture-deals" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Best EOFY Office Furniture Deals Australia 2026",
  description: "Curated EOFY office furniture deals from major Australian retailers",
  url: "https://www.eofy.bargains/eofy-office-furniture-deals",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Standing desks under $600", url: "https://www.eofy.bargains/?q=standing+desk" },
    { "@type": "ListItem", position: 2, name: "Ergonomic office chairs", url: "https://www.eofy.bargains/?q=ergonomic+chair" },
    { "@type": "ListItem", position: 3, name: "Desk accessories and monitor arms", url: "https://www.eofy.bargains/?q=monitor+arm" },
    { "@type": "ListItem", position: 4, name: "Complete home office setups", url: "https://www.eofy.bargains/?q=home+office" },
  ],
};

const PICKS = [
  { name: "Standing desks under $600", note: "Officeworks and Amazon AU have the biggest range" },
  { name: "Ergonomic office chairs", note: "Claim as home office equipment — consult your accountant" },
  { name: "Desk accessories and monitor arms", note: "Small items often 30-50% off at EOFY" },
  { name: "Complete home office setups", note: "Buy the full setup now and claim before June 30" },
];

export default function OfficeFurnitureDealsPage() {
  return (
    <div className="min-h-screen bg-eofy-navy text-white px-4 py-12 max-w-4xl mx-auto">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/" className="text-eofy-gold text-sm mb-8 inline-block hover:underline">
        &larr; Search all deals
      </Link>
      <h1 className="text-3xl sm:text-4xl font-bold mb-4">
        EOFY Office Furniture Deals Australia 2026
      </h1>
      <p className="text-slate-400 mb-8 text-lg">
        With millions of Australians working from home, office furniture has become one of the biggest
        EOFY categories. Standing desks, ergonomic chairs, and desk setups are often tax deductible
        for people who work from home — and EOFY is the best time to buy.
      </p>

      <h2 className="text-xl font-semibold mb-4 text-eofy-gold">Top EOFY office furniture picks</h2>
      <ul className="space-y-3 mb-10">
        {PICKS.map((p) => (
          <li key={p.name} className="bg-eofy-dark border border-slate-700 rounded-xl p-4">
            <p className="font-semibold">{p.name}</p>
            <p className="text-slate-400 text-sm mt-1">{p.note}</p>
          </li>
        ))}
      </ul>

      <div className="bg-eofy-dark border border-eofy-gold/30 rounded-xl p-6 text-center">
        <p className="text-slate-300 mb-4">Search live office furniture deals from Australian retailers</p>
        <Link href="/?q=office+furniture" className="bg-eofy-gold hover:bg-yellow-400 text-black font-bold px-8 py-3 rounded-xl inline-block transition-colors">
          Find Office Furniture Deals
        </Link>
      </div>

      <p className="text-xs text-slate-600 mt-8">
        Tax deductibility depends on individual circumstances. Consult a registered accountant. Prices change frequently.
      </p>
    </div>
  );
}
