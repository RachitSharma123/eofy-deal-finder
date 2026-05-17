// Wrap outbound links with affiliate tracking.
// Register at:
//   Amazon AU: https://affiliate-program.amazon.com.au
//   Commission Factory: https://www.commissionfactory.com
// Replace env vars in .env.local once approved.

export function affiliateUrl(originalUrl: string): string {
  try {
    const u = new URL(originalUrl);

    if (u.hostname.includes("amazon.com.au")) {
      const tag = process.env.AMAZON_AFFILIATE_TAG;
      if (tag) {
        u.searchParams.set("tag", tag);
        return u.toString();
      }
    }

    // Commission Factory click tracking (replace YOUR_CF_ID once registered)
    const cfId = process.env.AFFILIATE_CF_ID;
    if (cfId && cfId !== "YOUR_CF_ID") {
      return `https://www.commissionfactory.com/affiliates/track?afcid=${cfId}&url=${encodeURIComponent(originalUrl)}`;
    }

    return originalUrl;
  } catch {
    return originalUrl;
  }
}
