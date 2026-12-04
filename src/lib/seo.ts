const BASE = 'https://www.sandbox.ceo';

export function localeUrl(path: string, locale: string = 'zh-Hant') {
  const prefix = locale === 'zh-Hant' ? '' : `/${locale}`;
  return `${BASE}${prefix}${path === '/' ? '' : path}`;
}

export function ogLocale(locale: string = 'zh-Hant') {
  if (locale === 'en') return { locale: 'en_HK', alternateLocale: ['zh_HK', 'zh_CN'] };
  if (locale === 'zh-Hans') return { locale: 'zh_CN', alternateLocale: ['zh_HK', 'en_HK'] };
  return { locale: 'zh_HK', alternateLocale: ['en_HK', 'zh_CN'] };
}

export function hreflang(path: string, locale: string = 'zh-Hant') {
  return {
    canonical: localeUrl(path, locale),
    languages: {
      'zh-Hant': `${BASE}${path === '/' ? '' : path}`,
      'en': `${BASE}/en${path === '/' ? '' : path}`,
      'zh-Hans': `${BASE}/zh-Hans${path === '/' ? '' : path}`,
      'x-default': `${BASE}${path === '/' ? '' : path}`,
    },
  };
}

export function openGraphMeta(
  title: string,
  description: string,
  path: string,
  locale: string = 'zh-Hant',
) {
  const { locale: ogLoc, alternateLocale } = ogLocale(locale);
  return {
    type: 'website' as const,
    siteName: 'Sandbox Group',
    locale: ogLoc,
    alternateLocale,
    title,
    description,
    url: localeUrl(path, locale),
    images: ogImage(title),
  };
}

export function ogMeta(title: string, description: string, url: string) {
  return {
    type: 'website' as const,
    siteName: 'Sandbox Group',
    locale: 'zh_HK',
    alternateLocale: ['en_HK', 'zh_CN'],
    title,
    description,
    url: `https://www.sandbox.ceo${url}`,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: title }],
  };
}

export function ogImage(alt: string) {
  return [{ url: '/opengraph-image', width: 1200, height: 630, alt }];
}
