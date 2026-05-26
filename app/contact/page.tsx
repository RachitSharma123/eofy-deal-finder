import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the EOFY Deals AU team.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-eofy-navy text-white px-4 py-12 max-w-3xl mx-auto">
      <Link href="/" className="text-eofy-gold text-sm mb-8 inline-block hover:underline">
        &larr; Back to deals
      </Link>
      <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
      <div className="space-y-4 text-slate-300 leading-relaxed">
        <p>Got a question, spotted a broken link, or want to suggest a deal we should cover? We&apos;d love to hear from you.</p>
        <p>
          Email us at{" "}
          <a href="mailto:hello@eofy.bargains" className="text-eofy-gold hover:underline">
            hello@eofy.bargains
          </a>{" "}
          and we&apos;ll get back to you within 1 business day.
        </p>
        <h2 className="text-xl font-semibold text-white pt-4">Advertiser enquiries</h2>
        <p>If you&apos;re a retailer or brand and want to discuss featured placement during EOFY, reach out at the same address with the subject line <span className="text-eofy-gold">Advertise</span>.</p>
        <h2 className="text-xl font-semibold text-white pt-4">Report an issue</h2>
        <p>If a deal link is broken or a price looks wrong, let us know. Accuracy matters to us and we fix issues fast.</p>
      </div>
    </div>
  );
}
