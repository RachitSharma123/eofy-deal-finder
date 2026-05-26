import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.eofy.bargains";
  const now = new Date();

  return [
    { url: base,                                      lastModified: now, changeFrequency: "daily",   priority: 1.0 },
    { url: `${base}/eofy-laptop-deals`,               lastModified: now, changeFrequency: "daily",   priority: 0.9 },
    { url: `${base}/eofy-phone-deals`,                lastModified: now, changeFrequency: "daily",   priority: 0.9 },
    { url: `${base}/eofy-monitor-deals`,              lastModified: now, changeFrequency: "daily",   priority: 0.9 },
    { url: `${base}/eofy-tv-deals`,                   lastModified: now, changeFrequency: "daily",   priority: 0.9 },
    { url: `${base}/eofy-office-furniture-deals`,     lastModified: now, changeFrequency: "daily",   priority: 0.9 },
    { url: `${base}/eofy-software-deals`,             lastModified: now, changeFrequency: "daily",   priority: 0.9 },
    { url: `${base}/about`,                           lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/contact`,                         lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/privacy`,                         lastModified: now, changeFrequency: "yearly",  priority: 0.3 },
    { url: `${base}/terms`,                           lastModified: now, changeFrequency: "yearly",  priority: 0.3 },
  ];
}
