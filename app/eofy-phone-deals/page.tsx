import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EOFY Phone Deals Australia 2026 | Best iPhone & Android Sales",
  description:
    "Best EOFY phone deals in Australia 2026. iPhone, Samsung, Google Pixel. Compare prices from JB Hi-Fi, Harvey Norman and Amazon AU before June 30.",
};

const PICKS = [
  { name: "iPhone 16 EOFY deals", note: "JB Hi-Fi and Telstra run bonus trade-in offers at EOFY" },
  { name: "Samsung Galaxy S25 discounts", note: "Harvey Norman often has the best Samsung bundles" },
  { name: "Google Pixel 9 on sale", note: "Usually the biggest discount of the year" },
  { name: "Budget Android phones under $400", note: "Officeworks and Amazon AU compete hard here" },
];

export default function PhoneDealsPage() {
  return (
    <div className="min-h-screen bg-eofy-navy text-white px-4 py-12 max-w-4xl mx-auto">
      <Link href="/" className="text-eofy-gold text-sm mb-8 inline-block hover:underline">
        &larr; Search all deals
      </Link>
      <h1 className="text-3xl sm:text-4xl font-bold mb-4">
        EOFY Phone Deals Australia 2026
      </h1>
      <p className="text-slate-400 mb-8 text-lg">
        June is one of the best months to buy a smartphone in Australia. Retailers drop prices to
        clear stock before the new financial year, and business buyers can claim phones as a tax
        deduction if used for work purposes.
      </p>

      <h2 className="text-xl font-semibold mb-4 text-eofy-gold">Top EOFY phone picks</h2>
      <ul className="space-y-3 mb-10">
        {PICKS.map((p) => (
          <li key={p.name} className="bg-eofy-dark border border-slate-700 rounded-xl p-4">
            <p className="font-semibold">{p.name}</p>
            <p className="text-slate-400 text-sm mt-1">{p.note}</p>
          </li>
        ))}
      </ul>

      <div className="bg-eofy-dark border border-eofy-gold/30 rounded-xl p-6 text-center">
        <p className="text-slate-300 mb-4">Search live phone deals from all major Australian retailers</p>
        <Link
          href="/?q=phone"
          className="bg-eofy-gold hover:bg-yellow-400 text-black font-bold px-8 py-3 rounded-xl inline-block transition-colors"
        >
          Find Phone Deals Now
        </Link>
      </div>

      <p className="text-xs text-slate-600 mt-8">
        Prices change frequently. Always verify on the retailer&apos;s site before purchasing. Some links are affiliate links.
      </p>
    </div>
  );
}
