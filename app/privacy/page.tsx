import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | EOFY Deals AU",
  description: "Privacy policy for EOFY Deals AU. How we handle your data.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-eofy-navy text-white px-4 py-12 max-w-3xl mx-auto">
      <Link href="/" className="text-eofy-gold text-sm mb-8 inline-block hover:underline">
        &larr; Back to deals
      </Link>

      <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
      <p className="text-slate-500 text-sm mb-8">Last updated: May 2026</p>

      <div className="space-y-6 text-slate-300 leading-relaxed">
        <p>
          EOFY Deals AU (&quot;we&quot;, &quot;us&quot;) operates eofy.bargains. This policy explains
          what data we collect and how we use it.
        </p>

        <h2 className="text-xl font-semibold text-white pt-2">What we collect</h2>
        <p>
          We do not require account registration. When you use the search tool, your search queries
          are sent to our server to retrieve deals. We may collect standard server logs (IP address,
          browser type, pages visited) for security and performance purposes.
        </p>

        <h2 className="text-xl font-semibold text-white pt-2">Affiliate links</h2>
        <p>
          When you click an affiliate link, the retailer&apos;s tracking cookies apply. Refer to each
          retailer&apos;s own privacy policy for details on how they handle that data.
        </p>

        <h2 className="text-xl font-semibold text-white pt-2">Third-party services</h2>
        <p>
          We use Vercel for hosting (subject to Vercel&apos;s privacy policy) and may use analytics
          tools to understand how the site is used in aggregate. No personally identifiable
          information is sold to third parties.
        </p>

        <h2 className="text-xl font-semibold text-white pt-2">Contact</h2>
        <p>
          For any privacy questions, email{" "}
          <a href="mailto:hello@eofy.bargains" className="text-eofy-gold hover:underline">
            hello@eofy.bargains
          </a>
          .
        </p>
      </div>
    </div>
  );
}
