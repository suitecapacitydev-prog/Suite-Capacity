import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: 10 * 1024 * 1024, // 10 MB
    },
  },
  async redirects() {
    return [
      {
        source: '/long-beach-island-beach-haven-airbnb-management',
        destination: '/long-beach-island-airbnb-management',
        permanent: true,
      },
      {
        source: '/wildwood-cape-may-airbnb-management',
        destination: '/wildwood-airbnb-management',
        permanent: true,
      },
      {
        source: '/case-studies/1112-ne-central-seaside-park',
        destination: '/case-studies/seaside-park-beach-home',
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'hostaway-platform.s3.us-west-2.amazonaws.com',
      }
    ],
  },
};

export default nextConfig;
