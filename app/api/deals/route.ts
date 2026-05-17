import { NextRequest, NextResponse } from "next/server";
import { searchDeals } from "@/lib/brave";
import { rankDeals } from "@/lib/claude";
import { affiliateUrl } from "@/lib/affiliate";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(req: NextRequest) {
  try {
    const { query, category = "all" } = await req.json();

    if (!query || typeof query !== "string" || query.trim().length < 2) {
      return NextResponse.json({ error: "Query too short" }, { status: 400 });
    }

    const results = await searchDeals(query.trim(), category);

    if (results.length === 0) {
      return NextResponse.json({ deals: [], summary: "No results found. Try a broader search term." });
    }

    const { deals, summary } = await rankDeals(results, query, category);

    const dealsWithAffiliates = deals.map((d) => ({
      ...d,
      url: affiliateUrl(d.url),
    }));

    return NextResponse.json({ deals: dealsWithAffiliates, summary });
  } catch (err) {
    console.error("Deals API error:", err);
    return NextResponse.json({ error: "Search failed. Please try again." }, { status: 500 });
  }
}
