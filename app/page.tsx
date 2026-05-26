"use client";
import { useState, useCallback } from "react";
import Link from "next/link";
import Countdown from "@/components/Countdown";
import CategoryPills from "@/components/CategoryPills";
import DealCard from "@/components/DealCard";
import type { Deal } from "@/lib/claude";

const EXAMPLE_QUERIES = [
  "laptop for work under $1500",
  "4K monitor bargain",
  "best iPhone deal right now",
  "standing desk under $400",
  "accounting software for small biz",
  "noise cancelling headphones",
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [deals, setDeals] = useState<Deal[]>([]);
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  const search = useCallback(
    async (q?: string, cat?: string) => {
      const searchQuery = q ?? query;
      const searchCat = cat ?? category;
      if (!searchQuery.trim()) return;

      setLoading(true);
      setError("");
      setDeals([]);
      setSummary("");
      setSearched(true);

      try {
        const res = await fetch("/api/deals", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: searchQuery, category: searchCat }),
        });
        const data = await res.json();
        if (data.error) throw new Error(data.error);
        setDeals(data.deals ?? []);
        setSummary(data.summary ?? "");
      } catch (e) {
        setError(e instanceof Error ? e.message : "Search failed");
      } finally {
        setLoading(false);
      }
    },
    [query, category]
  );

  const handleExample = (ex: string) => {
    setQuery(ex);
    search(ex, category);
  };

  const handleCategoryChange = (cat: string) => {
    setCategory(cat);
    if (searched && query) search(query, cat);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar */}
      <div className="bg-eofy-dark border-b border-slate-700 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-eofy-gold font-bold text-lg">💰 EOFY Deals AU</span>
          <span className="text-xs text-slate-500 hidden sm:block">AI-powered deal finder</span>
        </div>
        <Countdown />
      </div>

      {/* Hero */}
      <div className="bg-gradient-to-b from-eofy-dark to-eofy-navy px-4 py-12 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-block bg-eofy-gold/10 border border-eofy-gold/30 rounded-full px-4 py-1 text-eofy-gold text-sm font-medium mb-4">
            🇦🇺 EOFY 2026 ends June 30
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-3 leading-tight">
            Stop overpaying at <span className="text-eofy-gold">EOFY</span>
          </h1>
          <p className="text-slate-400 mb-8 text-lg">
            We scan JB Hi-Fi, Harvey Norman, Officeworks, Amazon AU and more so you don&apos;t have to. Just tell us what you need.
          </p>

          {/* Search */}
          <div className="flex gap-2 max-w-2xl mx-auto mb-4">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && search()}
              placeholder="What are you looking for? e.g. laptop under $1500..."
              className="flex-1 bg-eofy-dark border border-slate-600 rounded-xl px-4 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:border-eofy-gold text-base"
            />
            <button
              onClick={() => search()}
              disabled={loading || !query.trim()}
              className="bg-eofy-gold hover:bg-yellow-400 disabled:opacity-50 text-black font-bold px-6 py-3.5 rounded-xl transition-colors whitespace-nowrap"
            >
              {loading ? "Searching..." : "Find Deals"}
            </button>
          </div>

          {/* Example queries */}
          {!searched && (
            <div className="flex flex-wrap gap-2 justify-center mb-6">
              {EXAMPLE_QUERIES.map((ex) => (
                <button
                  key={ex}
                  onClick={() => handleExample(ex)}
                  className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-full border border-slate-700 transition-colors"
                >
                  {ex}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Category landing pages */}
      {!searched && (
        <div className="bg-eofy-navy border-b border-slate-800 px-4 py-8">
          <div className="max-w-5xl mx-auto">
            <p className="text-slate-500 text-xs uppercase tracking-widest mb-4">Browse by category</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                { href: "/eofy-laptop-deals",           label: "💻 Laptops" },
                { href: "/eofy-phone-deals",             label: "📱 Phones" },
                { href: "/eofy-monitor-deals",           label: "🖥️ Monitors" },
                { href: "/eofy-tv-deals",                label: "📺 TVs" },
                { href: "/eofy-office-furniture-deals",  label: "🪑 Office" },
                { href: "/eofy-software-deals",          label: "💾 Software" },
              ].map((c) => (
                <Link
                  key={c.href}
                  href={c.href}
                  className="bg-eofy-dark border border-slate-700 hover:border-eofy-gold/50 hover:bg-slate-800 text-white text-sm font-medium rounded-xl px-4 py-3 text-center transition-colors"
                >
                  {c.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Filter pills */}
      <div className="bg-eofy-navy border-b border-slate-800 px-4 py-4">
        <div className="max-w-5xl mx-auto">
          <CategoryPills selected={category} onChange={handleCategoryChange} />
        </div>
      </div>

      {/* Results */}
      <div className="flex-1 px-4 py-8 max-w-6xl mx-auto w-full">
        {loading && (
          <div className="text-center py-20">
            <div className="text-4xl mb-4 animate-pulse-slow">🔍</div>
            <p className="text-slate-400 text-lg">Hunting down the best deals...</p>
            <p className="text-slate-600 text-sm mt-2">This usually takes a few seconds</p>
          </div>
        )}

        {error && (
          <div className="text-center py-12">
            <p className="text-red-400">{error}</p>
          </div>
        )}

        {!loading && searched && deals.length === 0 && !error && (
          <div className="text-center py-20">
            <div className="text-4xl mb-4">🤷</div>
            <p className="text-slate-400">Nothing came up. Try something a bit broader.</p>
          </div>
        )}

        {!loading && deals.length > 0 && (
          <>
            {summary && (
              <div className="bg-eofy-dark border border-slate-700 rounded-xl p-4 mb-6 max-w-3xl">
                <p className="text-sm text-slate-300 leading-relaxed">
                  <span className="text-eofy-gold font-semibold">AI Summary: </span>
                  {summary}
                </p>
              </div>
            )}
            <p className="text-slate-500 text-sm mb-4">Found {deals.length} deals, best value first</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {deals.map((deal, i) => (
                <DealCard key={i} deal={deal} />
              ))}
            </div>
          </>
        )}

        {!searched && (
          <div className="text-center py-16 text-slate-600">
            <div className="text-5xl mb-4">💰</div>
            <p className="text-lg">Type what you need and we&apos;ll find the best deal</p>
            <p className="text-sm mt-2">Tax-deductible items get flagged automatically</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800 px-4 py-6 text-center text-xs text-slate-600">
        <p>
          Some links on this site are affiliate links. We earn a small commission if you buy, at no extra cost to you.
          Prices change fast, so always double-check before purchasing. For tax advice, talk to your accountant.
        </p>
        <p className="mt-2 flex flex-wrap gap-4 justify-center">
          <Link href="/about" className="hover:text-slate-400 transition-colors">About</Link>
          <Link href="/contact" className="hover:text-slate-400 transition-colors">Contact</Link>
          <Link href="/privacy" className="hover:text-slate-400 transition-colors">Privacy</Link>
          <Link href="/terms" className="hover:text-slate-400 transition-colors">Terms</Link>
        </p>
        <p className="mt-2 flex flex-wrap gap-4 justify-center text-slate-700">
          <Link href="/eofy-laptop-deals" className="hover:text-slate-500 transition-colors">Laptop Deals</Link>
          <Link href="/eofy-phone-deals" className="hover:text-slate-500 transition-colors">Phone Deals</Link>
          <Link href="/eofy-monitor-deals" className="hover:text-slate-500 transition-colors">Monitor Deals</Link>
          <Link href="/eofy-tv-deals" className="hover:text-slate-500 transition-colors">TV Deals</Link>
          <Link href="/eofy-office-furniture-deals" className="hover:text-slate-500 transition-colors">Office Furniture</Link>
          <Link href="/eofy-software-deals" className="hover:text-slate-500 transition-colors">Software Deals</Link>
        </p>
        <p className="mt-1">© 2026 EOFY Deals AU</p>
      </footer>
    </div>
  );
}
