import { getPublishedArticles } from '@/lib/articles';

export const revalidate = 3600;

const BASE = 'https://www.sandbox.ceo';

const HEADER = `# Sandbox Group (sandbox.ceo)

> Hong Kong compliance, licensing and corporate services provider. Company listed on the website: Tech Boss Limited (TCSP licence TC011116). Services include Money Service Operator (MSO) licence applications and renewals with Hong Kong Customs and Excise Department, AML/CFT compliance, other licensing support, company secretarial and corporate services. Pages are available in Traditional Chinese (default), English (/en) and Simplified Chinese (/zh-Hans).

## MSO licensing
- [MSO licensing overview](${BASE}/mso): services, requirements and FAQs for Hong Kong money service operators
- [MSO new licence application](${BASE}/mso/new-application): process, documents and current government fees (effective 15 May 2026)
- [MSO licence renewal](${BASE}/mso/renewal): 2-year validity, 45-day renewal deadline, renewal fees
- [Buying a ready-made MSO company](${BASE}/mso/transfer): acquisition due diligence and Customs approval of new directors and ultimate owners (Form 4)

## Other services
- [Licensing](${BASE}/licensing)
- [Compliance](${BASE}/compliance)
- [Compliance training (CPT) marketplace](${BASE}/compliance/cpt-marketplace)
- [Corporate services](${BASE}/corporate): company incorporation, company secretarial and accounting
- [Corporate services fee calculator](${BASE}/quotation/corporate)
- [Service packages](${BASE}/packages)
- [Compliance technology](${BASE}/tech)
`;

const FOOTER = `
## About and contact
- [About Sandbox Group](${BASE}/about)
- [Insights](${BASE}/insights)
- [Contact](${BASE}/contact)
- [Privacy policy](${BASE}/privacy)
- [Terms of use](${BASE}/terms)

## Language versions
- English: ${BASE}/en
- Simplified Chinese: ${BASE}/zh-Hans
`;

const oneLine = (s: string | undefined) => (s ?? '').replace(/\s+/g, ' ').trim();

export async function GET() {
  const articles = (await getPublishedArticles())
    .filter(a => a.publishedAt)
    .sort((a, b) => b.publishedAt!.getTime() - a.publishedAt!.getTime())
    .slice(0, 12);
  const latest = articles[0]?.publishedAt?.toISOString().slice(0, 10);
  const lines = articles.map(a => {
    const title = oneLine(a.title.en || a.title.tc);
    const excerpt = oneLine(a.excerpt.en || a.excerpt.tc);
    const date = a.publishedAt!.toISOString().slice(0, 10);
    return `- [${title}](${BASE}/en/insights/${a.slug}) (${date})${excerpt ? `: ${excerpt}` : ''}`;
  });
  const insights = lines.length
    ? `\n## Latest regulatory insights${latest ? ` (most recent ${latest})` : ''}\n${lines.join('\n')}\n`
    : '';
  return new Response(HEADER + insights + FOOTER, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400' },
  });
}
