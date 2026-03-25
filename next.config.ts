// next.config.ts
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.jogumancdn.com',
        pathname: '/images/**',
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: '/api/cdn/:path*',
        destination: 'https://cdn.jogumancdn.com/:path*',
      },
    ]
  },
}

export default nextConfig
