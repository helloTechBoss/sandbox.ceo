import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  experimental: {
    globalNotFound: true,
  },
  async redirects() {
    return [
      { source: '/tcsp', destination: '/corporate', permanent: true },
      { source: '/en/tcsp', destination: '/en/corporate', permanent: true },
      { source: '/zh-Hans/tcsp', destination: '/zh-Hans/corporate', permanent: true },
      { source: '/zh-Hant/tcsp', destination: '/corporate', permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**.vercel-storage.com' },
    ],
  },
};

export default withNextIntl(nextConfig);
