import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  basePath: "/AppleSite",
  assetPrefix: "/AppleSite/",
};

export default nextConfig;
