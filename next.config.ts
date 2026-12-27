import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  compress: true,

  images: {
    formats: ['image/webp'],
    qualities: [75, 85],
    minimumCacheTTL: 86400,
  },

  async redirects() {
    return [
      {
        source: '/',
        destination: '/en',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;