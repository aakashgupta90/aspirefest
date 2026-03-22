import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "**.supabase.co", 
      },
      {
        protocol: "https",
        hostname: "**.pinterest.com",
      },
      {
        protocol: "https",
        hostname: "**.pinimg.com",
      },
      {
        protocol: "https",
        hostname: "**.bing.com",
      },
      {
        protocol: "https",
        hostname: "**.staticflickr.com",
      },
      {
         protocol: "https",
         hostname: "ui-avatars.com",
      }
    ]
  }
};

export default nextConfig;
