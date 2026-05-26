import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EOFY Monitor Deals Australia 2026 | Best 4K & Ultrawide Sales",
  description:
    "Best EOFY monitor deals in Australia 2026. 4K, ultrawide, curved. Compare prices from JB Hi-Fi, Officeworks and Amazon AU. Tax deductible for home office.",
};

const PICKS = [
  { name: "4K monitors under $500", note: "Sweet spot for business buyers — fully tax deductible" },
  { name: "Ultrawide monitors on sale", note: "Harvey Norman and Scorptec have the best range" },
  { name: "Dual monitor setups", note: "Buy two and claim both as home office equipment" },
  { name: "Gaming monitors with high refresh rates", note: "JB Hi-Fi runs deep EOFY discounts on gaming monitors" },
];

export default function MonitorDealsPage() {
  return (
    <div className="min-h-screen bg-eofy-navy text-white px-4 py-12 max-w-4xl mx-auto">
      <Link href="/" className="text-eofy-gold text-sm mb-8 inline-block hover:underline">
        &larr; Search all deals
      </Link>
      <h1 className="text-3xl sm:text-4xl font-bold mb-4">
        EOFY Monitor Deals Australia 2026
      </h1>
      <p className="text-slate-400 mb-8 text-lg">
        Monitors are one of the most popular EOFY purchases for Australian businesses and home office
        workers. They qualify as tax-deductible work equipment under the ATO&apos;s instant asset
        write-off, making EOFY the perfect time to upgrade.
      </p>

      <h2 className="text-xl font-semibold mb-4 text-eofy-gold">Top EOFY monitor picks</h2>
      <ul className="space-y-3 mb-10">
        {PICKS.map((p) => (
          <li key={p.name} className="bg-eofy-dark border border-slate-700 rounded-xl p-4">
            <p className="font-semibold">{p.name}</p>
            <p className="text-slate-400 text-sm mt-1">{p.note}</p>
          </li>
        ))}
      </ul>

      <div className="bg-eofy-dark border border-eofy-gold/30 rounded-xl p-6 text-center">
        <p className="text-slate-300 mb-4">Search live monitor deals from all major Australian retailers</p>
        <Link
          href="/?q=monitor"
          className="bg-eofy-gold hover:bg-yellow-400 text-black font-bold px-8 py-3 rounded-xl inline-block transition-colors"
        >
          Find Monitor Deals Now
        </Link>
      </div>

      <p className="text-xs text-slate-600 mt-8">
        Prices change frequently. Always verify on the retailer&apos;s site before purchasing. Some links are affiliate links.
      </p>
    </div>
  );
}
