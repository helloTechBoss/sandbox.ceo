import type { Metadata } from "next";

export const siteMetadata: Metadata = {
  metadataBase: new URL('https://www.sandbox.ceo'),
  title: {
    default: 'Sandbox Group | 香港企業合規與牌照申請專家',
    template: '%s | Sandbox Group',
  },
  description: 'Sandbox Group 為企業提供 MSO 牌照申請、SFC 牌照、AML 合規、公司秘書及合規科技方案。由前金融機構合規主管領導，助您高效取牌、持續合規。',
  keywords: ['MSO牌照', 'SFC牌照', 'AML合規', '公司合規', '香港牌照申請', '合規顧問', 'Sandbox Group', 'MSO licensing', 'SFC licensing', 'Hong Kong compliance'],
  authors: [{ name: 'Sandbox Group' }],
  creator: 'Sandbox Group',
  publisher: 'Sandbox Group',
  verification: {
    google: 'm6eXofzH_iaWhoWCixuGiV32NqVNn3uR8J2G0cFWYc4',
  },
  alternates: {
    types: {
      'application/rss+xml': 'https://www.sandbox.ceo/feed.xml',
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
  openGraph: {
    type: 'website',
    locale: 'zh_HK',
    alternateLocale: ['en_HK', 'zh_CN'],
    siteName: 'Sandbox Group',
    title: 'Sandbox Group | 香港企業合規與牌照申請專家',
    description: 'Sandbox Group 為企業提供 MSO 牌照申請、SFC 牌照、AML 合規、公司秘書及合規科技方案。由前金融機構合規主管領導。',
    url: 'https://www.sandbox.ceo',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Sandbox Group — 香港合規與牌照申請專家' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sandbox Group | 香港企業合規與牌照申請專家',
    description: 'Sandbox Group 為企業提供 MSO 牌照申請、SFC 牌照、AML 合規及公司秘書服務。',
    images: ['/opengraph-image'],
  },
};
