import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.jbhifi.com.au" },
      { protocol: "https", hostname: "**.harveynorman.com.au" },
      { protocol: "https", hostname: "**.officeworks.com.au" },
      { protocol: "https", hostname: "**.amazon.com.au" },
      { protocol: "https", hostname: "**.costco.com.au" },
      { protocol: "https", hostname: "images-na.ssl-images-amazon.com" },
      { protocol: "https", hostname: "m.media-amazon.com" },
    ],
  },
};

export default nextConfig;
