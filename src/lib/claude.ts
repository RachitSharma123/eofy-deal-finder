import type { BraveResult } from "./brave";

export interface Deal {
  title: string;
  retailer: string;
  retailerLogo: string;
  price: number | null;
  wasPrice: number | null;
  discountPct: number | null;
  url: string;
  taxDeductible: boolean;
  taxNote: string;
  summary: string;
  valueScore: number; // 1-10
}

const RETAILER_LOGOS: Record<string, string> = {
  "jbhifi.com.au": "🔴 JB Hi-Fi",
  "harveynorman.com.au": "🟡 Harvey Norman",
  "officeworks.com.au": "🔵 Officeworks",
  "amazon.com.au": "🟠 Amazon AU",
  "costco.com.au": "🔴 Costco AU",
  "mwave.com.au": "⚪ Mwave",
  "scorptec.com.au": "⚪ Scorptec",
};

function getRetailer(url: string): string {
  for (const domain of Object.keys(RETAILER_LOGOS)) {
    if (url.includes(domain)) return domain;
  }
  return new URL(url).hostname.replace("www.", "");
}

async function callDeepSeek(prompt: string): Promise<string> {
  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "https://www.eofy.bargains",
    },
    body: JSON.stringify({
      model: "deepseek/deepseek-chat",
      max_tokens: 2000,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!res.ok) throw new Error(`OpenRouter error: ${res.status}`);
  const data = await res.json();
  return data.choices[0].message.content as string;
}

export async function rankDeals(
  results: BraveResult[],
  query: string,
  category: string
): Promise<{ deals: Deal[]; summary: string }> {
  const prompt = `You are an Australian EOFY (End of Financial Year, June 30) deal analyst.

User searched for: "${query}" in category: "${category}"

Here are search results from Australian retailers:
${results.map((r, i) => `[${i + 1}] ${r.title}\nURL: ${r.url}\nSnippet: ${r.description}\n`).join("\n")}

For each result that is an actual product deal (skip blog posts, category pages, non-deals):
1. Extract product name, retailer, price (AUD), was-price if mentioned, discount %
2. Determine if tax deductible (laptops, monitors, phones, tablets, software, office furniture, printers = yes for business)
3. Score value 1-10 (price vs features vs discount)
4. Write a 1-line summary of why it's a good deal

Return ONLY valid JSON in this exact shape (no markdown fences):
{
  "deals": [
    {
      "title": "string",
      "retailer": "domain.com.au",
      "price": 999 or null,
      "wasPrice": 1299 or null,
      "discountPct": 23 or null,
      "url": "full url",
      "taxDeductible": true,
      "taxNote": "Deductible as business equipment under ATO instant asset write-off",
      "summary": "Why this is a good deal in one sentence",
      "valueScore": 8
    }
  ],
  "summary": "2-3 sentence overview of the best deals found for this search"
}

Only include real product pages with identifiable prices. If price not visible in snippet, set price to null but still include if it looks like a good deal page.`;

  const text = await callDeepSeek(prompt);

  let parsed: { deals: Deal[]; summary: string };
  try {
    parsed = JSON.parse(text);
  } catch {
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return { deals: [], summary: "No deals found for this search." };
    parsed = JSON.parse(jsonMatch[0]);
  }

  const deals = (parsed.deals ?? []).map((d) => ({
    ...d,
    retailerLogo: RETAILER_LOGOS[d.retailer] ?? `🏪 ${d.retailer}`,
  }));

  deals.sort((a, b) => (b.valueScore ?? 0) - (a.valueScore ?? 0));

  return { deals, summary: parsed.summary ?? "" };
}
