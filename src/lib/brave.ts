export interface BraveResult {
  title: string;
  url: string;
  description: string;
  age?: string;
}

const AU_RETAILERS = [
  "jbhifi.com.au",
  "harveynorman.com.au",
  "officeworks.com.au",
  "amazon.com.au",
  "costco.com.au",
  "theiconic.com.au",
  "mwave.com.au",
  "scorptec.com.au",
];

export async function searchDeals(query: string, category: string): Promise<BraveResult[]> {
  const siteFilter = AU_RETAILERS.map((s) => `site:${s}`).join(" OR ");
  const searchQuery = `EOFY deal 2026 Australia ${category} ${query} (${siteFilter})`;

  const url = new URL("https://api.search.brave.com/res/v1/web/search");
  url.searchParams.set("q", searchQuery);
  url.searchParams.set("count", "20");
  url.searchParams.set("country", "AU");
  url.searchParams.set("search_lang", "en");
  url.searchParams.set("freshness", "pm"); // past month

  const res = await fetch(url.toString(), {
    headers: {
      Accept: "application/json",
      "Accept-Encoding": "gzip",
      "X-Subscription-Token": process.env.BRAVE_API_KEY!,
    },
  });

  if (!res.ok) throw new Error(`Brave API error: ${res.status}`);
  const data = await res.json();

  return (data.web?.results ?? []).map((r: { title: string; url: string; description: string; age?: string }) => ({
    title: r.title,
    url: r.url,
    description: r.description,
    age: r.age,
  }));
}
