import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "orbital-os.space",
        pathname: "/case/**"
      }
    ]
  }
};

export default nextConfig;
