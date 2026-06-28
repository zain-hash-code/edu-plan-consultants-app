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
      // lowercase (new canonical form)
      { source: '/mbbs-in-:country', destination: '/mbbs/country/:country' },
      { source: '/mbbs-in-:country/:university', destination: '/mbbs/country/:country/:university' },
      // uppercase legacy (keeps old Google-indexed URLs working)
      { source: '/MBBS-In-:country', destination: '/mbbs/country/:country' },
      { source: '/MBBS-In-:country/:university', destination: '/mbbs/country/:country/:university' },
    ]
  },
  // CMS pages moved from /page/:slug to /:slug (lowercase). Keep old links working.
  async redirects() {
    return [
      { source: '/page/:slug', destination: '/:slug', permanent: true },
      // Student Corner — old /student-corner/* URLs → new top-level routes
      { source: '/student-corner/scholarships',   destination: '/scholarships',   permanent: true },
      { source: '/student-corner/Scholarships',   destination: '/scholarships',   permanent: true },
      { source: '/student-corner/study-material', destination: '/study-material', permanent: true },
      { source: '/student-corner/Study-Material', destination: '/study-material', permanent: true },
      { source: '/student-corner/jobs',           destination: '/jobs',           permanent: true },
      { source: '/student-corner/Jobs',           destination: '/jobs',           permanent: true },
      { source: '/student-corner/result',         destination: '/result',         permanent: true },
      { source: '/student-corner/Result',         destination: '/result',         permanent: true },
      { source: '/student-corner/notifications',  destination: '/notifications',  permanent: true },
      { source: '/student-corner/Notifications',  destination: '/notifications',  permanent: true },
      { source: '/student-corner/edu-news',       destination: '/edu-news',       permanent: true },
      { source: '/student-corner/Edu-News',       destination: '/edu-news',       permanent: true },
    ]
  },
}

export default nextConfig
