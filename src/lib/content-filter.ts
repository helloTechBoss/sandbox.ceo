/**
 * Public-content rules applied when data leaves the database.
 *
 * Sandbox Group does not offer audit services. Products, FAQs and SEO copy stored
 * in the database may still mention them, so they are filtered here and stay
 * untouched in the database, where past orders still refer to them.
 */
type Tri = { tc?: string | null; en?: string | null; sc?: string | null };
type Lk = 'tc' | 'en' | 'sc';

const AUDIT_TEXT = /audit|審計|审计|核數|核数/i;

export function mentionsAudit(value: unknown): boolean {
  if (value === null || value === undefined) return false;
  return AUDIT_TEXT.test(typeof value === 'string' ? value : JSON.stringify(value));
}

export function isAuditPackage(pkg: { group: string; name: unknown }): boolean {
  return pkg.group === 'D' || pkg.group === 'audit' || mentionsAudit(pkg.name);
}

export function isQuoteOnlyPackage(pkg: { name: unknown }): boolean {
  return /monthly bookkeeping|每月簿記|每月记账/i.test(JSON.stringify(pkg.name ?? ''));
}

/** Online purchase of CPT courses is paused; visitors enquire instead. */
export const CPT_PURCHASE_ENABLED = false;

export function publicPackages<F extends { label: unknown }, P extends {
  group: string; name: unknown; price: string; stripeAmount: number | null; features?: F[];
}>(packages: P[]): P[] {
  return packages.filter(pkg => !isAuditPackage(pkg)).map(pkg => {
    const quoteOnly = isQuoteOnlyPackage(pkg);
    return {
      ...pkg,
      name: correctServiceName(pkg.name),
      price: quoteOnly ? '詢價' : pkg.price,
      stripeAmount: quoteOnly ? null : pkg.stripeAmount,
      ...(pkg.features ? { features: pkg.features.filter(f => !mentionsAudit(f.label)) } : {}),
    };
  });
}

/** IANG is the scheme for non-local graduates; mainland talents apply under ASMTP. */
export function correctServiceName(name: unknown): Tri {
  const value = (name ?? {}) as Tri;
  if (!/IANG/.test(JSON.stringify(value)) || !/mainland|內地|内地/i.test(JSON.stringify(value))) return value;
  return {
    tc: '輸入內地人才計劃（ASMTP）',
    en: 'Admission Scheme for Mainland Talents and Professionals (ASMTP)',
    sc: '输入内地人才计划（ASMTP）',
  };
}

/**
 * Stored FAQ answers we cannot support: a 60–80% savings figure, the CPT-hours rule
 * the SFC replaced in 2022, a blanket "yes" on outsourced officers, and a Canadian
 * registration time that no longer holds.
 */
const UNSUPPORTED_FAQ = /60\s*[–-]\s*80\s*%|at least 5 hours of qualifying CPT|Are outsourced compliance officers recognised by the SFC|FINTRAC MSB registration generally takes/i;

export function publicFaqs<T extends { question: unknown; answer: unknown; subTab?: string | null }>(faqs: T[]): T[] {
  return faqs.filter(f => f.subTab !== 'audit'
    && !mentionsAudit(f.question) && !mentionsAudit(f.answer)
    && !UNSUPPORTED_FAQ.test(JSON.stringify([f.question, f.answer])));
}

export function localisePrice(price: string, lk: Lk): string {
  let p = price.trim();
  if (p === '詢價' || p === '询价') return lk === 'en' ? 'Get a quote' : lk === 'sc' ? '询价' : '詢價';
  if (lk !== 'en') return p;
  const from = p.endsWith('起');
  if (from) p = p.slice(0, -1);
  p = p.replace(/\/月/, '/month').replace(/\/年/, '/year').replace(/\/[天日]/, '/day');
  return from ? `From ${p}` : p;
}

/** Removes the client count from team bios: there is no record to support it. */
export function correctTeamBio(bio: string): string {
  return bio
    .replace(/,\s*having assisted over 100 companies[^.]*/i, '')
    .replace(/，曾協助逾百家企業[^。]*/, '')
    .replace(/，曾协助逾百家企业[^。]*/, '');
}
