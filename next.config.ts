import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '8088',
        pathname: '/storage/app/public/**',
      },
      {
        protocol: 'https',
        hostname: 'eduplanconsultants.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'api.epcsecure.in',
        pathname: '/**',
      },
    ],
  },
  // Trailing slash for SEO parity with Laravel
  trailingSlash: false,
  // Hide the floating dev indicator (the "N" + status badge in the corner)
  devIndicators: false,
  // Mirror the Laravel route `/MBBS-In-{country}` → internal `/mbbs/country/{country}`.
  // Required because Next.js doesn't support folder names with a static prefix
  // AND dynamic segment in the same name (e.g. `MBBS-In-[country]`).
  async rewrites() {
    return [
      {
        source: '/MBBS-In-:country',
        destination: '/mbbs/country/:country',
      },
      {
        source: '/MBBS-In-:country/:university',
        destination: '/mbbs/country/:country/:university',
      },
    ]
  },
  // CMS pages moved from /page/:slug to /:slug (lowercase). Keep old links working.
  async redirects() {
    return [
      {
        source: '/page/:slug',
        destination: '/:slug',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
