import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Seed/demo organization cover photos.
      { protocol: "https", hostname: "images.unsplash.com" },
      // Partner/donor company logos via Clearbit.
      { protocol: "https", hostname: "logo.clearbit.com" },
    ],
  },
};

export default nextConfig;
