import { unstable_cache } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { publicFaqs } from '@/lib/content-filter';

export const PUBLIC_CACHE_TAG = 'public-content';
export const PUBLIC_CACHE_TTL = 21600; // 6 hours — lets Neon Free scale to zero cleanly between refreshes.
const FALLBACK_WHATSAPP = '+85292318254';

export const getSettingValue = unstable_cache(
  async (key: string): Promise<string> => {
    const row = await prisma.setting.findUnique({ where: { key } }).catch(() => null);
    return row?.value ?? '';
  },
  ['setting-value-v1'],
  { revalidate: PUBLIC_CACHE_TTL, tags: [PUBLIC_CACHE_TAG] },
);

export const getWhatsappNumber = unstable_cache(
  async () => {
    const row = await prisma.setting.findUnique({ where: { key: 'whatsapp_number' } }).catch(() => null);
    return row?.value || FALLBACK_WHATSAPP;
  },
  ['setting-whatsapp-number-v1'],
  { revalidate: PUBLIC_CACHE_TTL, tags: [PUBLIC_CACHE_TAG] },
);

export const getPageSectionMap = unstable_cache(
  async (pageSlug: string, key: string): Promise<Record<string, string> | null> => {
    try {
      const page = await prisma.page.findUnique({
        where: { slug: pageSlug },
        include: { sections: { where: { key } } },
      });
      return (page?.sections[0]?.translations as Record<string, string> | undefined) ?? null;
    } catch {
      return null;
    }
  },
  ['page-section-map-v1'],
  { revalidate: PUBLIC_CACHE_TTL, tags: [PUBLIC_CACHE_TAG] },
);

const cachedPageFaqs = unstable_cache(
  async (pageSlug: string) =>
    prisma.faq.findMany({ where: { pageSlug }, orderBy: { order: 'asc' } }).catch(() => []),
  ['page-faqs-v1'],
  { revalidate: PUBLIC_CACHE_TTL, tags: [PUBLIC_CACHE_TAG] },
);

export const getSeoMetaRow = unstable_cache(
  async (slug: string) =>
    prisma.seoMeta.findFirst({ where: { page: { slug } } }).catch(() => null),
  ['seo-meta-row-v1'],
  { revalidate: PUBLIC_CACHE_TTL, tags: [PUBLIC_CACHE_TAG] },
);

const cachedPageFaqsBySubTab = unstable_cache(
  async (pageSlug: string) =>
    prisma.faq.findMany({ where: { pageSlug }, orderBy: [{ subTab: 'asc' }, { order: 'asc' }] }).catch(() => []),
  ['page-faqs-by-subtab-v1'],
  { revalidate: PUBLIC_CACHE_TTL, tags: [PUBLIC_CACHE_TAG] },
);

export const getPageFaqs = async (pageSlug: string) => publicFaqs(await cachedPageFaqs(pageSlug));

export const getPageFaqsBySubTab = async (pageSlug: string) => publicFaqs(await cachedPageFaqsBySubTab(pageSlug));

export const getAllPackagesWithFeatures = unstable_cache(
  async () =>
    prisma.package
      .findMany({
        orderBy: [{ group: 'asc' }, { order: 'asc' }],
        include: { features: { where: { enabled: true }, orderBy: { order: 'asc' } } },
      })
      .catch(() => []),
  ['packages-with-features-v1'],
  { revalidate: PUBLIC_CACHE_TTL, tags: [PUBLIC_CACHE_TAG] },
);

export const getQuotationPackages = unstable_cache(
  async () =>
    prisma.package
      .findMany({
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
      })
      .catch(() => []),
  ['quotation-packages-v1'],
  { revalidate: PUBLIC_CACHE_TTL, tags: [PUBLIC_CACHE_TAG] },
);

export const getPublishedCptCourses = unstable_cache(
  async () =>
    prisma.cptCourse
      .findMany({
        where: { published: true },
        orderBy: [{ featured: 'desc' }, { order: 'asc' }, { createdAt: 'desc' }],
      })
      .catch(() => []),
  ['published-cpt-courses-v1'],
  { revalidate: PUBLIC_CACHE_TTL, tags: [PUBLIC_CACHE_TAG] },
);

export const getCptCourseById = unstable_cache(
  async (id: string) =>
    prisma.cptCourse.findUnique({ where: { id } }).catch(() => null),
  ['cpt-course-by-id-v1'],
  { revalidate: PUBLIC_CACHE_TTL, tags: [PUBLIC_CACHE_TAG] },
);

export const getActiveTeamMembers = unstable_cache(
  async () =>
    prisma.teamMember.findMany({ where: { active: true }, orderBy: { order: 'asc' } }).catch(() => []),
  ['active-team-members-v1'],
  { revalidate: PUBLIC_CACHE_TTL, tags: [PUBLIC_CACHE_TAG] },
);

export const getPublishedDbArticles = unstable_cache(
  async () =>
    prisma.article.findMany({ where: { published: true } }).catch(() => []),
  ['published-db-articles-v1'],
  { revalidate: PUBLIC_CACHE_TTL, tags: [PUBLIC_CACHE_TAG] },
);

export const getDbArticleBySlug = unstable_cache(
  async (slug: string) =>
    prisma.article.findUnique({ where: { slug } }).catch(() => null),
  ['db-article-by-slug-v1'],
  { revalidate: PUBLIC_CACHE_TTL, tags: [PUBLIC_CACHE_TAG] },
);
