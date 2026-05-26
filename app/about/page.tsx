import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About EOFY Deals AU | How We Find Australia's Best EOFY Bargains",
  description:
    "EOFY Deals AU scans JB Hi-Fi, Harvey Norman, Officeworks and Amazon AU to surface the best end-of-financial-year deals for Australians. No fluff, just savings.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-eofy-navy text-white px-4 py-12 max-w-3xl mx-auto">
      <Link href="/" className="text-eofy-gold text-sm mb-8 inline-block hover:underline">
        &larr; Back to deals
      </Link>

      <h1 className="text-3xl font-bold mb-6">About EOFY Deals AU</h1>

      <div className="space-y-6 text-slate-300 leading-relaxed">
        <p>
          EOFY Deals AU is an independent Australian deal-finder built for the end of financial year
          rush. Every year, Australians spend billions in the weeks leading up to June 30 trying to
          claim tax deductions and grab retail discounts. We built this so you don&apos;t have to
          spend hours tab-hopping between retailer sites.
        </p>

        <h2 className="text-xl font-semibold text-white pt-2">How it works</h2>
        <p>
          You type in what you&apos;re looking for. Our tool searches across JB Hi-Fi, Harvey Norman,
          Officeworks, Amazon AU, and other major Australian retailers in real time, then uses AI to
          compare and rank the results by actual value, not just price. Tax-deductible items get
          flagged automatically so business buyers can spot them quickly.
        </p>

        <h2 className="text-xl font-semibold text-white pt-2">Who we are</h2>
        <p>
          We&apos;re a small Australian team that got tired of watching people overpay during EOFY
          because deal information is scattered and hard to compare. We&apos;re not a retailer,
          we&apos;re not paid by retailers to feature specific products, and we don&apos;t hide
          affiliate relationships.
        </p>

        <h2 className="text-xl font-semibold text-white pt-2">Affiliate disclosure</h2>
        <p>
          Some links on this site are affiliate links. If you click one and make a purchase, we may
          earn a small commission at no extra cost to you. This is how we keep the site free. It does
          not influence which deals we show or how we rank them. We only surface deals that we&apos;d
          genuinely recommend.
        </p>

        <h2 className="text-xl font-semibold text-white pt-2">Accuracy</h2>
        <p>
          Prices change fast during EOFY. We do our best to keep results current but always verify
          the price on the retailer&apos;s site before purchasing. For tax advice specific to your
          situation, speak to a registered accountant.
        </p>

        <p className="pt-4 text-sm text-slate-500">
          Questions? Contact us at{" "}
          <a href="mailto:hello@eofy.bargains" className="text-eofy-gold hover:underline">
            hello@eofy.bargains
          </a>
        </p>
      </div>
    </div>
  );
}
