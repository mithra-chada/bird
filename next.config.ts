import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "cms.vantara.in" },
      { protocol: "https", hostname: "vantara.in" },
    ],
  },
};

export default nextConfig;
