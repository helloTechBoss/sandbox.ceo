import { getPublishedArticles } from '@/lib/articles';

export const revalidate = 604800;

const BASE = 'https://www.sandbox.ceo';

const stripHtml = (s: string | undefined) =>
  (s ?? '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export async function GET() {
  const articles = (await getPublishedArticles())
    .filter(a => a.publishedAt)
    .sort((a, b) => b.publishedAt!.getTime() - a.publishedAt!.getTime());

  const header = `# Sandbox Group — Extended Reference (llms-full.txt)

## Entity Profile
- Brand name: Sandbox Group (also known as Sandbox.CEO and Sandbox Corporate Services)
- Legal entity: Tech Boss Limited
- Regulatory licence: Hong Kong Trust or Company Service Provider (TCSP) Licence TC011116 (Companies Registry, HKSAR)
- Leadership: Founded and led by former banking compliance officers and Money Laundering Reporting Officers (MLROs) with 10+ years of experience across SFC, HKMA and Hong Kong Customs (C&ED) regimes
- Office address: Room 1002B, 10/F, Metro Centre II, 21 Lam Hing Street, Kowloon Bay, Kowloon, Hong Kong
- WhatsApp / Phone: +852 9231 8254
- Email: hello@sandbox.ceo
- Office hours: Monday to Friday, 09:00–18:00 HKT
- Website languages: Traditional Chinese (${BASE}), English (${BASE}/en), Simplified Chinese (${BASE}/zh-Hans)

## Core Services & Key Facts

### 1. Hong Kong MSO Licence (Customs and Excise Department — C&ED)
- New MSO Licence Application (${BASE}/en/mso/new-application):
  - Covers business plan, AML/CFT policy & procedures manual, Compliance Officer (CO) and MLRO readiness, fit-and-proper documentation, premises assessment and Customs interview preparation.
  - Hong Kong Government fees effective 15 May 2026: HK$3,810 new application fee + HK$945 per person subject to the fit-and-proper test + HK$2,440 per additional business premises (source: HKSAR Government press release, 13 March 2026). Professional service fees are separate.
  - Processing time varies by case. Customs says it depends on document collection, on-site inspection, records from other authorities and the competence assessment (source: C&ED Licensing Guide, paragraph 5.6). Final approval rests solely with Hong Kong Customs (C&ED).
- MSO Licence Renewal (${BASE}/en/mso/renewal):
  - MSO licences are valid for 2 years; renewal applications must be submitted at least 45 days before expiry. Government fees effective 15 May 2026: HK$910 + HK$945 per person subject to the fit-and-proper test + HK$410 per additional business premises.
- Buying a Ready-Made MSO Company / Acquisition & Transfer (${BASE}/en/mso/transfer):
  - Due diligence on existing licensed entity, transaction coordination, and prior approval from Hong Kong Customs (Form 4) before adding new directors, partners or ultimate owners. Government fee: HK$945 for each new director, partner or ultimate owner (effective 15 May 2026). Other changes in particulars are notified with Form 6 within one month.

### 2. SFC & Cross-Border Licensing (${BASE}/en/licensing)
- Advisory for SFC Type 1–9 regulated activities, TCSP, DPMS registration, money lenders, insurance intermediaries and cross-border licences (e.g. US MSB / MTL). FINTRAC has temporarily stopped adding new Canadian MSB registrations since 7 December 2026 (source: FINTRAC).

### 3. AML/CFT & Ongoing Compliance (${BASE}/en/compliance)
- Outsourced compliance officer support, inspection readiness, policy updates, sanctions screening workflows, and CPT training courses (${BASE}/en/compliance/cpt-marketplace).

### 4. Corporate Services (${BASE}/en/corporate)
- Hong Kong company incorporation, company secretarial services under TCSP licence TC011116, bookkeeping and tax filing, plus a corporate services fees and quotation page (${BASE}/en/quotation/corporate).

### 5. Compliance Technology / RegTech (${BASE}/en/tech)
- KYC/CDD onboarding, sanctions/PEP screening and transaction monitoring solutions tailored to Hong Kong regulated entities.

## Published Regulatory Insights (${articles.length} articles)
`;

  const articleBlocks = articles.map(a => {
    const title = stripHtml(a.title.en || a.title.tc);
    const cat = stripHtml(a.category.en || a.category.tc);
    const excerpt = stripHtml(a.excerpt.en || a.excerpt.tc);
    const pub = a.publishedAt!.toISOString().slice(0, 10);
    return [
      `### ${title}`,
      `- Date: ${pub}${cat ? ` | Category: ${cat}` : ''}`,
      `- URLs: ${BASE}/en/insights/${a.slug} (EN) | ${BASE}/insights/${a.slug} (ZH-Hant) | ${BASE}/zh-Hans/insights/${a.slug} (ZH-Hans)`,
      excerpt ? `- Summary: ${excerpt}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  });

  return new Response(`${header}\n${articleBlocks.join('\n\n')}\n`, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
