import { unstable_cache } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { publicFaqs } from '@/lib/content-filter';

const FALLBACK_WHATSAPP = '+85292318254';

export const getWhatsappNumber = unstable_cache(
  async () => {
    const row = await prisma.setting.findUnique({ where: { key: 'whatsapp_number' } }).catch(() => null);
    return row?.value || FALLBACK_WHATSAPP;
  },
  ['setting-whatsapp-number'],
  { revalidate: 300 },
);

const cachedPageFaqs = unstable_cache(
  async (pageSlug: string) =>
    prisma.faq.findMany({ where: { pageSlug }, orderBy: { order: 'asc' } }).catch(() => []),
  ['page-faqs'],
  { revalidate: 300 },
);

export const getSeoMetaRow = unstable_cache(
  async (slug: string) => prisma.seoMeta.findFirst({ where: { page: { slug } } }),
  ['seo-meta-row'],
  { revalidate: 300 },
);

const cachedPageFaqsBySubTab = unstable_cache(
  async (pageSlug: string) =>
    prisma.faq.findMany({ where: { pageSlug }, orderBy: [{ subTab: 'asc' }, { order: 'asc' }] }).catch(() => []),
  ['page-faqs-by-subtab'],
  { revalidate: 300 },
);

export const getPageFaqs = async (pageSlug: string) => publicFaqs(await cachedPageFaqs(pageSlug));

export const getPageFaqsBySubTab = async (pageSlug: string) => publicFaqs(await cachedPageFaqsBySubTab(pageSlug));
