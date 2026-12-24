import { getPublishedArticles } from '@/lib/articles';

export const revalidate = 604800;

const BASE = 'https://www.sandbox.ceo';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const articles = (await getPublishedArticles())
    .filter(a => a.publishedAt)
    .sort((a, b) => b.publishedAt!.getTime() - a.publishedAt!.getTime());

  const lastBuildDate = (articles[0]?.publishedAt ?? new Date()).toUTCString();

  const items = articles
    .map(a => {
      const title = escapeXml((a.title.en || a.title.tc || '').trim());
      const desc = escapeXml((a.excerpt.en || a.excerpt.tc || '').trim());
      const cat = escapeXml((a.category.en || a.category.tc || '').trim());
      const link = `${BASE}/en/insights/${a.slug}`;
      const pubDate = a.publishedAt!.toUTCString();
      return `    <item>
      <title>${title}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${pubDate}</pubDate>
      ${cat ? `<category>${cat}</category>` : ''}
      <description>${desc}</description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Sandbox Group — Hong Kong Compliance &amp; Licensing Insights</title>
    <link>${BASE}/en/insights</link>
    <description>Regulatory updates, MSO/SFC licensing guides and AML/CFT compliance insights from Sandbox Group (Hong Kong).</description>
    <language>en-hk</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${BASE}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
