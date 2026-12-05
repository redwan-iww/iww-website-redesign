import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // URLs end with "/" (plan §6); /about redirects to /about/
  trailingSlash: true,
  cacheComponents: true,
  partialPrefetching: true,
  // Images from Sanity's CDN (step 7.10).
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
};

export default nextConfig;
