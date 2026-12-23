// Case studies used to live at numbered addresses.
const oldPortfolioPaths = {
  1: 'taxall',
  2: 'tradeneeti',
  3: 'chilli-restaurant',
  4: 'maa-ahilya-bai-hospital',
  5: 'skin-cancer-classification',
  6: 'speaking-warrior',
  7: 'ms-video',
  8: 'manglam-event',
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    deviceSizes: [640, 828, 1200, 1600],
    imageSizes: [160, 384],
    minimumCacheTTL: 2678400,
  },
  async redirects() {
    return [
      ...Object.entries(oldPortfolioPaths).map(([id, slug]) => ({
        source: `/portfolio/${id}`,
        destination: `/portfolio/${slug}`,
        permanent: true,
      })),
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.nikosta.in',
          },
        ],
        destination: 'https://nikosta.in/:path*',
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ]
  },
}

export default nextConfig
