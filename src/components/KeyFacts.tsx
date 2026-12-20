import { KEY_FACTS, REVIEWED } from '@/content/key-facts';
import { localeUrl } from '@/lib/seo';

type Locale = 'zh-Hant' | 'en' | 'zh-Hans';

const sans = "'Noto Sans TC',sans-serif";

/** Comparison table, official quotation and sources, shown above the enquiry form. */
export default function KeyFacts({ topic, path, locale, inset = false }: {
  topic: keyof typeof KEY_FACTS; path: string; locale: Locale; inset?: boolean;
}) {
  const facts = KEY_FACTS[topic];
  const i = locale === 'en' ? 1 : locale === 'zh-Hans' ? 2 : 0;
  const tx = (v: [string, string, string] | string) => (typeof v === 'string' ? v : v[i]);
  const t = (tc: string, en: string, sc: string) => [tc, en, sc][i];
  const link = (url: string) => url
    .replace('{SFC}', i === 1 ? 'en' : 'TC')
    .replace('{CR}', ['tc', 'en', 'sc'][i])
    .replace('{IRD}', i === 1 ? 'eng' : 'chi');
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: tx(facts.title),
    url: localeUrl(path, locale),
    inLanguage: locale,
    dateModified: REVIEWED,
    lastReviewed: REVIEWED,
    citation: facts.sources.map(([, url]) => link(url)),
  };

  const body = (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <h2 style={{ fontFamily: sans, fontWeight: 700, fontSize: '1.3rem', color: '#0F2557' }}>{tx(facts.title)}</h2>
      <div style={{ width: 44, height: 3, background: '#C9A84C', margin: '12px 0 16px' }} />
      <p style={{ fontFamily: sans, fontSize: '.9rem', color: '#334155', lineHeight: 1.8, marginBottom: 20 }}>{tx(facts.intro)}</p>
      {facts.head.length > 2 && (
        <p className="sm:hidden" style={{ fontFamily: sans, fontSize: '.78rem', color: '#64748B', marginBottom: 8 }}>
          {t('← 左右滑動查看整個表格 →', '← Swipe to see the full table →', '← 左右滑动查看整个表格 →')}
        </p>
      )}
      <div role="region" aria-label={tx(facts.title)} tabIndex={0} style={{ overflowX: 'auto', border: '1px solid #E2E8F0', marginBottom: 24 }}>
        <table style={{ width: '100%', minWidth: facts.head.length > 2 ? 560 : undefined, borderCollapse: 'collapse', fontFamily: sans, fontSize: '.85rem', lineHeight: 1.6 }}>
          <thead>
            <tr>
              {facts.head.map((h, c) => (
                <th key={c} scope="col" style={{ background: '#0F2557', color: '#fff', fontWeight: 700, textAlign: 'left', padding: '12px 16px' }}>{tx(h)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {facts.rows.map((row, r) => (
              <tr key={r} style={{ background: r % 2 ? '#F8FAFC' : '#fff' }}>
                <th scope="row" style={{ textAlign: 'left', fontWeight: 700, color: '#0F2557', padding: '12px 16px', borderTop: '1px solid #E2E8F0', verticalAlign: 'top' }}>{tx(row[0])}</th>
                {row.slice(1).map((cell, c) => (
                  <td key={c} style={{ color: '#334155', padding: '12px 16px', borderTop: '1px solid #E2E8F0', verticalAlign: 'top' }}>{tx(cell)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <blockquote cite={link(facts.quote.url)} style={{ margin: '0 0 24px', padding: '4px 0 4px 20px', borderLeft: '3px solid #EF4444', fontFamily: sans }}>
        <p style={{ fontSize: '.92rem', color: '#0F2557', lineHeight: 1.8 }}>{t('「', '“', '“')}{tx(facts.quote.text)}{t('」', '”', '”')}</p>
        <footer style={{ fontSize: '.8rem', color: '#64748B', marginTop: 6 }}>
          {t('來源：', 'Source: ', '来源：')}
          <a href={link(facts.quote.url)} target="_blank" rel="noopener noreferrer" style={{ color: '#0F2557', textDecoration: 'underline' }}>{tx(facts.quote.by)}</a>
        </footer>
      </blockquote>
      <p style={{ fontFamily: sans, fontSize: '.8rem', color: '#64748B', lineHeight: 1.9 }}>
        {t('官方資料：', 'Official sources: ', '官方资料：')}
        {facts.sources.map(([label, url], n) => (
          <span key={url}>
            {n > 0 && t('、', ', ', '、')}
            <a href={link(url)} target="_blank" rel="noopener noreferrer" style={{ color: '#0F2557', textDecoration: 'underline' }}>{tx(label)}</a>
          </span>
        ))}
        <br />
        {t('最後核對：', 'Last reviewed: ', '最后核对：')}<time dateTime={REVIEWED}>{REVIEWED}</time>
        {t('｜Sandbox Group（Tech Boss Limited，TCSP 牌照 TC011116），WhatsApp +852 9231 8254', ' | Sandbox Group (Tech Boss Limited, TCSP licence TC011116), WhatsApp +852 9231 8254', '｜Sandbox Group（Tech Boss Limited，TCSP 牌照 TC011116），WhatsApp +852 9231 8254')}
      </p>
    </>
  );

  if (inset) return <div style={{ marginBottom: 40, minWidth: 0 }}>{body}</div>;
  return (
    <section style={{ background: '#fff', borderTop: '1px solid #E2E8F0', padding: '64px 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>{body}</div>
    </section>
  );
}
