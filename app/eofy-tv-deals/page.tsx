import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EOFY TV Deals 2026 Australia | Best 4K OLED & QLED Sales",
  description:
    "Best EOFY TV deals in Australia 2026. 65-inch 4K, OLED, QLED. Compare JB Hi-Fi, Harvey Norman & Kogan. Huge discounts before June 30.",
  openGraph: {
    title: "EOFY TV Deals 2026 Australia",
    description: "65-inch 4K, OLED, QLED. JB Hi-Fi, Harvey Norman compared. Best discounts before June 30.",
    url: "https://www.eofy.bargains/eofy-tv-deals",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "EOFY TV Deals Australia 2026" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EOFY TV Deals 2026 Australia",
    description: "65-inch 4K, OLED, QLED. All major retailers compared before June 30.",
    images: ["/opengraph-image.png"],
  },
  alternates: { canonical: "https://www.eofy.bargains/eofy-tv-deals" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Best EOFY TV Deals Australia 2026",
  description: "Curated EOFY TV deals from major Australian retailers",
  url: "https://www.eofy.bargains/eofy-tv-deals",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "65-inch 4K TVs under $1,000", url: "https://www.eofy.bargains/?q=65+inch+4k+tv" },
    { "@type": "ListItem", position: 2, name: "OLED TVs on sale", url: "https://www.eofy.bargains/?q=oled+tv" },
    { "@type": "ListItem", position: 3, name: "QLED TVs from Samsung", url: "https://www.eofy.bargains/?q=samsung+qled" },
    { "@type": "ListItem", position: 4, name: "Budget TVs under $400", url: "https://www.eofy.bargains/?q=budget+tv" },
  ],
};

const PICKS = [
  { name: "65-inch 4K TVs under $1,000", note: "Harvey Norman and JB Hi-Fi compete hard on big screens at EOFY" },
  { name: "OLED TVs on sale", note: "LG and Sony OLED deals are often the biggest discount of the year" },
  { name: "QLED TVs from Samsung", note: "Harvey Norman Samsung bundles often include free delivery and installation" },
  { name: "Budget TVs under $400", note: "Kogan, Hisense, and TCL usually have the lowest EOFY prices" },
];

export default function TvDealsPage() {
  return (
    <div className="min-h-screen bg-eofy-navy text-white px-4 py-12 max-w-4xl mx-auto">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/" className="text-eofy-gold text-sm mb-8 inline-block hover:underline">
        &larr; Search all deals
      </Link>
      <h1 className="text-3xl sm:text-4xl font-bold mb-4">
        EOFY TV Deals Australia 2026
      </h1>
      <p className="text-slate-400 mb-8 text-lg">
        EOFY is one of the best times to buy a TV in Australia. Retailers slash prices on large-screen
        TVs to drive foot traffic and clear stock before the new financial year. If you&apos;ve been
        waiting to upgrade, now is the time.
      </p>

      <h2 className="text-xl font-semibold mb-4 text-eofy-gold">Top EOFY TV picks</h2>
      <ul className="space-y-3 mb-10">
        {PICKS.map((p) => (
          <li key={p.name} className="bg-eofy-dark border border-slate-700 rounded-xl p-4">
            <p className="font-semibold">{p.name}</p>
            <p className="text-slate-400 text-sm mt-1">{p.note}</p>
          </li>
        ))}
      </ul>

      <div className="bg-eofy-dark border border-eofy-gold/30 rounded-xl p-6 text-center">
        <p className="text-slate-300 mb-4">Search live TV deals from all major Australian retailers</p>
        <Link href="/?q=TV" className="bg-eofy-gold hover:bg-yellow-400 text-black font-bold px-8 py-3 rounded-xl inline-block transition-colors">
          Find TV Deals Now
        </Link>
      </div>

      <p className="text-xs text-slate-600 mt-8">
        Prices change frequently. Always verify on the retailer&apos;s site before purchasing. Some links are affiliate links.
      </p>
    </div>
  );
}
