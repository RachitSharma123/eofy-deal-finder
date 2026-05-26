import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service for EOFY Deals AU.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-eofy-navy text-white px-4 py-12 max-w-3xl mx-auto">
      <Link href="/" className="text-eofy-gold text-sm mb-8 inline-block hover:underline">
        &larr; Back to deals
      </Link>
      <h1 className="text-3xl font-bold mb-2">Terms of Service</h1>
      <p className="text-slate-500 text-sm mb-8">Last updated: May 2026</p>
      <div className="space-y-6 text-slate-300 leading-relaxed">
        <p>By using eofy.bargains (&quot;the site&quot;), you agree to these terms. If you don&apos;t agree, please don&apos;t use the site.</p>

        <h2 className="text-xl font-semibold text-white pt-2">What we provide</h2>
        <p>EOFY Deals AU is a deal aggregation and comparison tool. We surface deals from third-party Australian retailers. We are not a retailer ourselves and do not process any purchases. All transactions happen directly with the retailer on their own site.</p>

        <h2 className="text-xl font-semibold text-white pt-2">Accuracy of information</h2>
        <p>Prices and availability change frequently during EOFY. While we do our best to keep information current, we make no guarantees that any price, stock level, or deal is accurate at the time you view it. Always verify on the retailer&apos;s site before purchasing.</p>

        <h2 className="text-xl font-semibold text-white pt-2">Affiliate links</h2>
        <p>Some links on this site earn us a small commission if you make a purchase, at no extra cost to you. This does not influence which deals we feature or how we rank them. We only surface deals we believe are genuinely good value.</p>

        <h2 className="text-xl font-semibold text-white pt-2">Tax advice</h2>
        <p>Any mention of tax deductibility is general information only and does not constitute tax advice. Speak to a registered Australian accountant before making purchasing decisions for tax purposes.</p>

        <h2 className="text-xl font-semibold text-white pt-2">Limitation of liability</h2>
        <p>EOFY Deals AU is not liable for any loss arising from use of this site, including incorrect pricing, unavailable stock, or any issue arising from a purchase made through a linked retailer.</p>

        <h2 className="text-xl font-semibold text-white pt-2">Changes to these terms</h2>
        <p>We may update these terms from time to time. Continued use of the site constitutes acceptance of the current terms.</p>

        <p className="pt-4 text-sm text-slate-500">
          Questions? Email{" "}
          <a href="mailto:hello@eofy.bargains" className="text-eofy-gold hover:underline">
            hello@eofy.bargains
          </a>
        </p>
      </div>
    </div>
  );
}
