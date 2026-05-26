import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EOFY Software Deals Australia 2026 | Accounting, Productivity & More",
  description:
    "Best EOFY software deals in Australia 2026. Accounting software, Microsoft 365, Adobe, antivirus. 100% tax deductible for businesses.",
};

const PICKS = [
  { name: "MYOB and Xero subscriptions", note: "Accounting software is 100% tax deductible — buy now before June 30" },
  { name: "Microsoft 365 Business deals", note: "Often 20-30% off at EOFY from Officeworks and Amazon AU" },
  { name: "Adobe Creative Cloud discounts", note: "Deductible for freelancers and creative businesses" },
  { name: "Antivirus and security software", note: "Cheap, fully deductible, and important for business security" },
];

export default function SoftwareDealsPage() {
  return (
    <div className="min-h-screen bg-eofy-navy text-white px-4 py-12 max-w-4xl mx-auto">
      <Link href="/" className="text-eofy-gold text-sm mb-8 inline-block hover:underline">
        &larr; Search all deals
      </Link>
      <h1 className="text-3xl sm:text-4xl font-bold mb-4">
        EOFY Software Deals Australia 2026
      </h1>
      <p className="text-slate-400 mb-8 text-lg">
        Software is one of the smartest EOFY purchases for Australian businesses. It&apos;s 100%
        tax deductible, instantly delivered, and retailers regularly offer significant discounts
        before June 30 to compete for business buyers.
      </p>

      <h2 className="text-xl font-semibold mb-4 text-eofy-gold">Top EOFY software picks</h2>
      <ul className="space-y-3 mb-10">
        {PICKS.map((p) => (
          <li key={p.name} className="bg-eofy-dark border border-slate-700 rounded-xl p-4">
            <p className="font-semibold">{p.name}</p>
            <p className="text-slate-400 text-sm mt-1">{p.note}</p>
          </li>
        ))}
      </ul>

      <div className="bg-eofy-dark border border-eofy-gold/30 rounded-xl p-6 text-center">
        <p className="text-slate-300 mb-4">Search live software deals from Australian retailers</p>
        <Link
          href="/?q=software"
          className="bg-eofy-gold hover:bg-yellow-400 text-black font-bold px-8 py-3 rounded-xl inline-block transition-colors"
        >
          Find Software Deals Now
        </Link>
      </div>

      <p className="text-xs text-slate-600 mt-8">
        Tax advice is general only. Consult your accountant. Prices change frequently — verify on the retailer&apos;s site.
      </p>
    </div>
  );
}
