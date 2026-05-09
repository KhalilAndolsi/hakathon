import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["10.26.31.197"],
  images: {
    remotePatterns: [
      // Generic pattern for any domain
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  }
};

export default nextConfig;
