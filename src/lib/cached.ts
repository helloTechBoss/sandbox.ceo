import { unstable_cache } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { publicFaqs } from '@/lib/content-filter';

export const PUBLIC_CACHE_TAG = 'public-content';
export const PUBLIC_CACHE_TTL = 604800; // 7 days — /admin saves invalidate immediately via revalidatePublicContent().
const FALLBACK_WHATSAPP = '+85292318254';

const cachedSettingValue = unstable_cache(
  async (key: string): Promise<string> => {
    const row = await prisma.setting.findUnique({ where: { key } });
    return row?.value ?? '';
  },
  ['setting-value-v2'],
  { revalidate: PUBLIC_CACHE_TTL, tags: [PUBLIC_CACHE_TAG] },
);

export async function getSettingValue(key: string): Promise<string> {
  try {
    return await cachedSettingValue(key);
  } catch {
    return '';
  }
}

const cachedWhatsappNumber = unstable_cache(
  async () => {
    const row = await prisma.setting.findUnique({ where: { key: 'whatsapp_number' } });
    return row?.value || FALLBACK_WHATSAPP;
  },
  ['setting-whatsapp-number-v2'],
  { revalidate: PUBLIC_CACHE_TTL, tags: [PUBLIC_CACHE_TAG] },
);

export async function getWhatsappNumber(): Promise<string> {
  try {
    return await cachedWhatsappNumber();
  } catch {
    return FALLBACK_WHATSAPP;
  }
}

const cachedPageSectionMap = unstable_cache(
  async (pageSlug: string, key: string): Promise<Record<string, string> | null> => {
    const page = await prisma.page.findUnique({
      where: { slug: pageSlug },
      include: { sections: { where: { key } } },
    });
    return (page?.sections[0]?.translations as Record<string, string> | undefined) ?? null;
  },
  ['page-section-map-v2'],
  { revalidate: PUBLIC_CACHE_TTL, tags: [PUBLIC_CACHE_TAG] },
);

export async function getPageSectionMap(
  pageSlug: string,
  key: string,
): Promise<Record<string, string> | null> {
  try {
    return await cachedPageSectionMap(pageSlug, key);
  } catch {
    return null;
  }
}

const cachedPageFaqs = unstable_cache(
  async (pageSlug: string) =>
    prisma.faq.findMany({ where: { pageSlug }, orderBy: { order: 'asc' } }),
  ['page-faqs-v2'],
  { revalidate: PUBLIC_CACHE_TTL, tags: [PUBLIC_CACHE_TAG] },
);

const cachedSeoMetaRow = unstable_cache(
  async (slug: string) =>
    prisma.seoMeta.findFirst({ where: { page: { slug } } }),
  ['seo-meta-row-v2'],
  { revalidate: PUBLIC_CACHE_TTL, tags: [PUBLIC_CACHE_TAG] },
);

export async function getSeoMetaRow(slug: string) {
  try {
    return await cachedSeoMetaRow(slug);
  } catch {
    return null;
  }
}

const cachedPageFaqsBySubTab = unstable_cache(
  async (pageSlug: string) =>
    prisma.faq.findMany({ where: { pageSlug }, orderBy: [{ subTab: 'asc' }, { order: 'asc' }] }),
  ['page-faqs-by-subtab-v2'],
  { revalidate: PUBLIC_CACHE_TTL, tags: [PUBLIC_CACHE_TAG] },
);

export async function getPageFaqs(pageSlug: string) {
  try {
    return publicFaqs(await cachedPageFaqs(pageSlug));
  } catch {
    return [];
  }
}

export async function getPageFaqsBySubTab(pageSlug: string) {
  try {
    return publicFaqs(await cachedPageFaqsBySubTab(pageSlug));
  } catch {
    return [];
  }
}

const cachedAllPackagesWithFeatures = unstable_cache(
  async () =>
    prisma.package.findMany({
      orderBy: [{ group: 'asc' }, { order: 'asc' }],
      include: { features: { where: { enabled: true }, orderBy: { order: 'asc' } } },
    }),
  ['packages-with-features-v2'],
  { revalidate: PUBLIC_CACHE_TTL, tags: [PUBLIC_CACHE_TAG] },
);

export async function getAllPackagesWithFeatures() {
  try {
    return await cachedAllPackagesWithFeatures();
  } catch {
    return [];
  }
}

const cachedQuotationPackages = unstable_cache(
  async () =>
    prisma.package.findMany({
      where: { group: { in: ['A', 'B', 'C', 'E', 'F', 'G', 'H'] } },
      orderBy: [{ group: 'asc' }, { order: 'asc' }],
      select: {
        id: true,
        group: true,
        name: true,
        price: true,
        featured: true,
        stripeAmount: true,
        order: true,
      },
    }),
  ['quotation-packages-v2'],
  { revalidate: PUBLIC_CACHE_TTL, tags: [PUBLIC_CACHE_TAG] },
);

export async function getQuotationPackages() {
  try {
    return await cachedQuotationPackages();
  } catch {
    return [];
  }
}

const cachedPublishedCptCourses = unstable_cache(
  async () =>
    prisma.cptCourse.findMany({
      where: { published: true },
      orderBy: [{ featured: 'desc' }, { order: 'asc' }, { createdAt: 'desc' }],
    }),
  ['published-cpt-courses-v2'],
  { revalidate: PUBLIC_CACHE_TTL, tags: [PUBLIC_CACHE_TAG] },
);

export async function getPublishedCptCourses() {
  try {
    return await cachedPublishedCptCourses();
  } catch {
    return [];
  }
}

// Look up from the cached published list so unknown/bot-probed IDs never wake Neon.
export async function getCptCourseById(id: string) {
  const courses = await getPublishedCptCourses();
  return courses.find(c => c.id === id) ?? null;
}

const cachedActiveTeamMembers = unstable_cache(
  async () =>
    prisma.teamMember.findMany({ where: { active: true }, orderBy: { order: 'asc' } }),
  ['active-team-members-v2'],
  { revalidate: PUBLIC_CACHE_TTL, tags: [PUBLIC_CACHE_TAG] },
);

export async function getActiveTeamMembers() {
  try {
    return await cachedActiveTeamMembers();
  } catch {
    return [];
  }
}

const cachedPublishedDbArticles = unstable_cache(
  async () => prisma.article.findMany({ where: { published: true } }),
  ['published-db-articles-v2'],
  { revalidate: PUBLIC_CACHE_TTL, tags: [PUBLIC_CACHE_TAG] },
);

export async function getPublishedDbArticles() {
  try {
    return await cachedPublishedDbArticles();
  } catch {
    return [];
  }
}

// Cached slug list for unpublished DB rows preserves draft suppression of code articles without per-slug queries.
const cachedUnpublishedDbArticleSlugs = unstable_cache(
  async (): Promise<string[]> => {
    const rows = await prisma.article.findMany({
      where: { published: false },
      select: { slug: true },
    });
    return rows.map(r => r.slug);
  },
  ['unpublished-db-article-slugs-v2'],
  { revalidate: PUBLIC_CACHE_TTL, tags: [PUBLIC_CACHE_TAG] },
);

export async function getUnpublishedDbArticleSlugs(): Promise<string[]> {
  try {
    return await cachedUnpublishedDbArticleSlugs();
  } catch {
    return [];
  }
}
