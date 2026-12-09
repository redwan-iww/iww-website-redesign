import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // URLs end with "/" (plan §6); /about redirects to /about/
  trailingSlash: true,
  cacheComponents: true,
  // US spelling (user decision 2026-12-09): the Customize & Develop page moved from its old slug.
  async redirects() {
    return [{ source: "/services/customise-develop/", destination: "/services/customize-develop/", permanent: true }];
  },
  partialPrefetching: true,
  // Images from Sanity's CDN (step 7.10).
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
};

export default nextConfig;
