import { prisma } from '@/lib/prisma';
import { getPublishedDbArticles, getUnpublishedDbArticleSlugs } from '@/lib/cached';
import codeArticles from '@/content/insights-articles.json';

type Tri = Record<string, string>;

export type SiteArticle = {
  id: string;
  slug: string;
  category: Tri;
  categoryColor: string | null;
  title: Tri;
  excerpt: Tri;
  body: Tri | null;
  ctaLabel: Tri;
  ctaWhatsappMessage: string | null;
  publishedAt: Date | null;
  updatedAt: Date;
  order: number;
};

// Articles maintained in code (src/content/insights-articles.json). A database
// article with the same slug, created in /admin, takes precedence.
const CODE_ARTICLES: SiteArticle[] = codeArticles.map(a => {
  const publishedAt = new Date(`${a.publishedAt}T09:00:00+08:00`);
  const rawUpdated = (a as { updatedAt?: string }).updatedAt
    ? new Date(`${(a as { updatedAt?: string }).updatedAt}T09:00:00+08:00`)
    : publishedAt;
  return {
    id: `code-${a.slug}`,
    slug: a.slug,
    category: a.category,
    categoryColor: a.categoryColor,
    title: a.title,
    excerpt: a.excerpt,
    body: a.body,
    ctaLabel: a.ctaLabel,
    ctaWhatsappMessage: a.ctaWhatsappMessage,
    publishedAt,
    updatedAt: rawUpdated < publishedAt ? publishedAt : rawUpdated,
    order: 0,
  };
});

// Corrects a known factual error in a legacy database article: Hong Kong Customs is
// the Customs and Excise Department (C&ED), not "關稅及邊境保護局 (CSTB)".
const CORRECTIONS: [RegExp, string][] = [
  [/(香港海關|香港海关)\s*[（(]\s*CSTB\s*[)）]/g, '$1 (C&ED)'],
  [/關稅及邊境保護局\s*[（(]\s*CSTB\s*[)）]/g, '香港海關 (C&ED)'],
  [/关税及边境保护局\s*[（(]\s*CSTB\s*[)）]/g, '香港海关 (C&ED)'],
  [/關稅及邊境保護局/g, '香港海關'],
  [/关税及边境保护局/g, '香港海关'],
  [/Customs\s+and\s+Border\s+Protection\s+(Bureau|Agency)/gi, 'Customs and Excise Department'],
  [/\bCSTB\b/g, 'C&ED'],
];

function correct(text: string): string {
  return CORRECTIONS.reduce((s, [re, to]) => s.replace(re, to), text);
}

function correctTri(t: unknown): Tri {
  const src = (t ?? {}) as Tri;
  return Object.fromEntries(Object.entries(src).map(([k, v]) => [k, typeof v === 'string' ? correct(v) : v]));
}

type DbArticle = Awaited<ReturnType<typeof prisma.article.findMany>>[number];

function toDate(v: Date | string | null | undefined): Date | null {
  if (!v) return null;
  return v instanceof Date ? v : new Date(v);
}

function fromDb(a: DbArticle): SiteArticle {
  const pub = toDate(a.publishedAt as Date | string | null);
  const rawUpd = toDate(a.updatedAt as Date | string | null) ?? pub ?? new Date();
  return {
    id: a.id,
    slug: a.slug,
    category: correctTri(a.category),
    categoryColor: a.categoryColor,
    title: correctTri(a.title),
    excerpt: correctTri(a.excerpt),
    body: a.body ? correctTri(a.body) : null,
    ctaLabel: correctTri(a.ctaLabel),
    ctaWhatsappMessage: a.ctaWhatsappMessage,
    publishedAt: pub,
    updatedAt: pub && rawUpd < pub ? pub : rawUpd,
    order: a.order,
  };
}

function byOrderThenDate(a: SiteArticle, b: SiteArticle) {
  if (a.order !== b.order) return a.order - b.order;
  return (b.publishedAt?.getTime() ?? 0) - (a.publishedAt?.getTime() ?? 0);
}

export async function getPublishedArticles(take?: number): Promise<SiteArticle[]> {
  const db = await getPublishedDbArticles();
  const dbSlugs = new Set(db.map(a => a.slug));
  const all = [...db.map(fromDb), ...CODE_ARTICLES.filter(a => !dbSlugs.has(a.slug))].sort(byOrderThenDate);
  return take ? all.slice(0, take) : all;
}

export async function getArticleBySlug(slug: string): Promise<SiteArticle | null> {
  const [published, unpublishedSlugs] = await Promise.all([
    getPublishedDbArticles(),
    getUnpublishedDbArticleSlugs(),
  ]);
  const db = published.find(a => a.slug === slug);
  if (db) return fromDb(db);
  if (unpublishedSlugs.includes(slug)) return null;
  return CODE_ARTICLES.find(a => a.slug === slug) ?? null;
}
