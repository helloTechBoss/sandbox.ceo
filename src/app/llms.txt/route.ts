import { getPublishedArticles } from '@/lib/articles';

export const revalidate = 3600;

const BASE = 'https://www.sandbox.ceo';

const HEADER = `# Sandbox Group (sandbox.ceo)

> Hong Kong compliance, licensing and corporate services provider (also listed on Google Business Profile as Sandbox Corporate Services). Legal entity listed on the website: Tech Boss Limited (Hong Kong TCSP licence TC011116). Services include Money Service Operator (MSO) licence applications, renewals and ready-made MSO acquisition/Form 4 approvals with Hong Kong Customs and Excise Department (C&ED), SFC licensing support, AML/CFT compliance and independent audits, company secretarial and corporate services, and RegTech solutions. Pages are available in Traditional Chinese (default at ${BASE}), English (${BASE}/en) and Simplified Chinese (${BASE}/zh-Hans).

## Full reference & feeds
- [Extended Markdown summary](${BASE}/llms-full.txt): detailed company facts, MSO fee schedule (effective 15 May 2026), FAQs and full regulatory insights index
- [XML Sitemap](${BASE}/sitemap.xml)
- [RSS Feed](${BASE}/feed.xml)

## MSO licensing (English)
- [MSO licensing overview](${BASE}/en/mso): services, requirements and FAQs for Hong Kong money service operators
- [MSO new licence application](${BASE}/en/mso/new-application): process, documents and current government fees (effective 15 May 2026)
- [MSO licence renewal](${BASE}/en/mso/renewal): 2-year validity, 45-day renewal deadline, renewal fees
- [Buying a ready-made MSO company](${BASE}/en/mso/transfer): acquisition due diligence and Customs approval of new directors and ultimate owners (Form 4)

## Other services (English)
- [SFC & cross-border licensing](${BASE}/en/licensing)
- [AML & ongoing compliance](${BASE}/en/compliance)
- [Compliance training (CPT) marketplace](${BASE}/en/compliance/cpt-marketplace)
- [Corporate services](${BASE}/en/corporate): company incorporation, company secretarial and accounting
- [Corporate services fee calculator](${BASE}/en/quotation/corporate)
- [Service packages](${BASE}/en/packages)
- [Compliance technology (RegTech)](${BASE}/en/tech)
`;

const FOOTER = `
## About and contact (English)
- [About Sandbox Group](${BASE}/en/about)
- [Insights](${BASE}/en/insights)
- [Contact](${BASE}/en/contact): Room 1002B, 10/F, Metro Centre II, 21 Lam Hing Street, Kowloon Bay, Hong Kong | WhatsApp +852 9231 8254 | hello@sandbox.ceo
- [Privacy policy](${BASE}/en/privacy)
- [Terms of use](${BASE}/en/terms)

## Language versions
- Traditional Chinese (default): ${BASE}
- English: ${BASE}/en
- Simplified Chinese: ${BASE}/zh-Hans
`;

const oneLine = (s: string | undefined) => (s ?? '').replace(/\s+/g, ' ').trim();

export async function GET() {
  const articles = (await getPublishedArticles())
    .filter(a => a.publishedAt)
    .sort((a, b) => b.publishedAt!.getTime() - a.publishedAt!.getTime());
  const latest = articles[0]?.publishedAt?.toISOString().slice(0, 10);
  const lines = articles.map(a => {
    const title = oneLine(a.title.en || a.title.tc);
    const excerpt = oneLine(a.excerpt.en || a.excerpt.tc);
    const date = a.publishedAt!.toISOString().slice(0, 10);
    return `- [${title}](${BASE}/en/insights/${a.slug}) (${date})${excerpt ? `: ${excerpt}` : ''}`;
  });
  const insights = lines.length
    ? `\n## Regulatory insights${latest ? ` (${articles.length} articles, most recent ${latest})` : ''}\n${lines.join('\n')}\n`
    : '';
  return new Response(HEADER + insights + FOOTER, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
