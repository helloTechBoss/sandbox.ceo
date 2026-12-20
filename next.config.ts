import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  experimental: {
    globalNotFound: true,
  },
  async redirects() {
    return [
      // Default locale prefix normalization (308 permanent instead of 307 temporary)
      { source: '/zh-Hant', destination: '/', permanent: true },
      { source: '/zh-Hant/:path*', destination: '/:path*', permanent: true },

      // Compliance tab renamed to Inspection Readiness
      { source: '/compliance', has: [{ type: 'query', key: 'tab', value: 'audit' }], destination: '/compliance?tab=readiness', permanent: true },
      { source: '/:locale(en|zh-Hans)/compliance', has: [{ type: 'query', key: 'tab', value: 'audit' }], destination: '/:locale/compliance?tab=readiness', permanent: true },

      // Old corporate sub-pages are now tabs
      { source: '/corporate/incorporation', destination: '/corporate?tab=incorporation', permanent: true },
      { source: '/en/corporate/incorporation', destination: '/en/corporate?tab=incorporation', permanent: true },
      { source: '/zh-Hans/corporate/incorporation', destination: '/zh-Hans/corporate?tab=incorporation', permanent: true },
      { source: '/corporate/secretarial', destination: '/corporate?tab=comsec', permanent: true },
      { source: '/en/corporate/secretarial', destination: '/en/corporate?tab=comsec', permanent: true },
      { source: '/zh-Hans/corporate/secretarial', destination: '/zh-Hans/corporate?tab=comsec', permanent: true },
      { source: '/corporate/accounting', destination: '/corporate?tab=accounting', permanent: true },
      { source: '/en/corporate/accounting', destination: '/en/corporate?tab=accounting', permanent: true },
      { source: '/zh-Hans/corporate/accounting', destination: '/zh-Hans/corporate?tab=accounting', permanent: true },
      { source: '/corporate/hr', destination: '/corporate?tab=hr', permanent: true },
      { source: '/en/corporate/hr', destination: '/en/corporate?tab=hr', permanent: true },
      { source: '/zh-Hans/corporate/hr', destination: '/zh-Hans/corporate?tab=hr', permanent: true },

      // Legacy TCSP URLs
      { source: '/tcsp', destination: '/corporate', permanent: true },
      { source: '/en/tcsp', destination: '/en/corporate', permanent: true },
      { source: '/zh-Hans/tcsp', destination: '/zh-Hans/corporate', permanent: true },

      // Legacy 404 slugs detected in Google Search Console
      { source: '/mso-licence', destination: '/mso', permanent: true },
      { source: '/mso-licence/cost', destination: '/mso/new-application', permanent: true },
      { source: '/mso-licence/requirements', destination: '/mso/new-application', permanent: true },
      { source: '/mso-licence/application', destination: '/mso/new-application', permanent: true },
      { source: '/mso-licence/renewal', destination: '/mso/renewal', permanent: true },
      { source: '/sfc-licence', destination: '/licensing', permanent: true },
      { source: '/corporate-services', destination: '/corporate', permanent: true },
      { source: '/aml-compliance', destination: '/compliance', permanent: true },
      { source: '/professional-insights', destination: '/insights', permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**.vercel-storage.com' },
    ],
  },
};

export default withNextIntl(nextConfig);
