import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EOFY Laptop Deals Australia 2026 | Best End of Year Sales",
  description:
    "Find the best EOFY laptop deals in Australia 2026. Compare prices from JB Hi-Fi, Harvey Norman, Officeworks and Amazon AU. Tax-deductible for business buyers.",
};

const PICKS = [
  { name: "Business ultrabooks (under $1,500)", note: "Tax deductible under ATO instant asset write-off" },
  { name: "Student laptops (under $800)", note: "Great for back to study post-EOFY" },
  { name: "Gaming laptops on sale", note: "JB Hi-Fi and Harvey Norman run deep discounts" },
  { name: "MacBook deals", note: "Apple rarely discounts — EOFY is the best time to buy" },
];

export default function LaptopDealsPage() {
  return (
    <div className="min-h-screen bg-eofy-navy text-white px-4 py-12 max-w-4xl mx-auto">
      <Link href="/" className="text-eofy-gold text-sm mb-8 inline-block hover:underline">
        &larr; Search all deals
      </Link>
      <h1 className="text-3xl sm:text-4xl font-bold mb-4">
        EOFY Laptop Deals Australia 2026
      </h1>
      <p className="text-slate-400 mb-8 text-lg">
        End of financial year is the best time to buy a laptop in Australia. Retailers like JB Hi-Fi,
        Harvey Norman, and Officeworks compete hard for business buyers who want to claim before June 30.
        Business laptops are also tax deductible under the ATO&apos;s instant asset write-off scheme.
      </p>

      <h2 className="text-xl font-semibold mb-4 text-eofy-gold">What to look for this EOFY</h2>
      <ul className="space-y-3 mb-10">
        {PICKS.map((p) => (
          <li key={p.name} className="bg-eofy-dark border border-slate-700 rounded-xl p-4">
            <p className="font-semibold">{p.name}</p>
            <p className="text-slate-400 text-sm mt-1">{p.note}</p>
          </li>
        ))}
      </ul>

      <div className="bg-eofy-dark border border-eofy-gold/30 rounded-xl p-6 text-center">
        <p className="text-slate-300 mb-4">Search live laptop deals from all major Australian retailers</p>
        <Link
          href="/?q=laptop"
          className="bg-eofy-gold hover:bg-yellow-400 text-black font-bold px-8 py-3 rounded-xl inline-block transition-colors"
        >
          Find Laptop Deals Now
        </Link>
      </div>

      <p className="text-xs text-slate-600 mt-8">
        Prices change frequently. Always verify on the retailer&apos;s site before purchasing. Some links are affiliate links.
      </p>
    </div>
  );
}
