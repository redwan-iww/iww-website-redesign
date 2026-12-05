import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // URLs end with "/" (plan §6); /about redirects to /about/
  trailingSlash: true,
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
