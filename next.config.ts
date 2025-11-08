import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.farkas.ai',
      },
      {
        protocol: 'https',
        hostname: 'www.reviewbomb.me',
      },
      {
        protocol: 'https',
        hostname: 'shopfluence.vercel.app',
      },
      {
        protocol: 'https',
        hostname: 'jordane-chat-support.vercel.app',
      },
      {
        protocol: 'https',
        hostname: 'www.lettersfromacoder.com',
      },
      {
        protocol: 'https',
        hostname: 'jordane.com',
      },
      {
        protocol: 'https',
        hostname: 'media.licdn.com',
      },
    ],
  },
};

export default nextConfig;
