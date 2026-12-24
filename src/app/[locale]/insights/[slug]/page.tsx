export const revalidate = 604800;
import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { getWhatsappNumber } from '@/lib/cached';
import InquiryForm from '@/components/InquiryForm';
import { ArticleJsonLd, BreadcrumbJsonLd, OrgJsonLd } from '@/components/JsonLd';
import { hreflang, localeUrl, ogLocale } from '@/lib/seo';
import { getArticleBySlug, getPublishedArticles } from '@/lib/articles';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';

type Locale = 'zh-Hant' | 'en' | 'zh-Hans';

export async function generateStaticParams() {
  const articles = await getPublishedArticles();
  return articles.map(a => ({ slug: a.slug }));
}

function snippet(text: string, max = 155) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const sentence = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('。'));
  if (sentence > max * 0.6) return cut.slice(0, sentence + 1);
  const space = cut.lastIndexOf(' ');
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[,;:，、]$/, '')}…`;
}

// Concise <=60-char <title> overrides for long English article headlines (visible H1, og:title & JSON-LD stay unchanged).
const EN_SEO_TITLES: Record<string, string> = {
  'hk-fund-fihv-carried-interest-tax-ordinance-2026': 'HK Fund, Family Office & Carried Interest Tax Law (2026)',
  'hk-beneficial-ownership-transparency-consultation-2026': 'HK Beneficial Ownership Consultation: Companies & Trusts',
  'hong-kong-gold-processing-dpms-registration-2026': 'HK Customs Gold Processing: When Must DPMS Register?',
  'central-african-republic-sanctions-november-2026-mso': 'HK CAR Sanctions Update: MSO Screening & Reporting',
  'ensemble-tokenised-deposits-round-the-clock-settlement-2026': 'HKMA Ensemble: 24/7 Tokenised Deposits & Compliance',
  'fatf-october-2026-grey-list-virtual-assets': 'FATF Oct 2026 Grey List & Virtual Asset Updates',
  'hk-policy-address-2026-compliance-impact': 'HK Policy Address 2026: MSO, TCSP & VA Compliance',
  'hk-virtual-asset-dealing-custody-licensing-bill-2026': 'HK Virtual Asset Dealing & Custody Licensing Bill (2026)',
  'hk-stablecoin-licences-2026-what-it-means': 'HK First Stablecoin Licences: Payment & MSO Takeaways',
  'mso-compliance-reminder-h2-2026': 'HK MSO Compliance H2 2026: Fees, Enforcement & Sanctions',
  'hkma-art-ai-framework-compliance-2026': 'HKMA ART AI Framework: Compliance Team Guide (2026)',
  'sfc-2026-compliance-update': 'SFC 2026 Compliance Focus for Licensed Corporations',
  'cstb-mso-2026-inspection-trends': 'HK Customs (C&ED) MSO 2026 Inspection & Rule Trends',
  'fatf-2025-26-recommendations-hong-kong': 'FATF 2025/26 Updates: Impact on HK Financial Firms',
  'global-vasp-regulatory-comparison-2026': 'Global VASP Regulation 2026: HK, SG, EU & US',
  'ia-insurance-aml-2026-update': 'HK Insurance Authority (IA) 2026 AML Update',
  'dpms-moneylenders-compliance-2026': 'HK DPMS & Money Lender Compliance Guidelines (2026)',
};

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const lk = locale === 'zh-Hant' ? 'tc' : locale === 'en' ? 'en' : 'sc';
  const article = await getArticleBySlug(slug);
  if (!article) return { title: 'Article Not Found', robots: { index: false } };
  const title = article.title[lk] ?? '';
  const description = article.excerpt[lk] ?? '';
  const { locale: ogLoc, alternateLocale } = ogLocale(locale);
  const effectiveModified =
    article.publishedAt && article.updatedAt < article.publishedAt
      ? article.publishedAt
      : article.updatedAt;
  return {
    title: (locale === 'en' && EN_SEO_TITLES[slug]) ? { absolute: EN_SEO_TITLES[slug] } : (title.length > 44 ? { absolute: title } : title),
    description: snippet(description),
    alternates: hreflang(`/insights/${slug}`, locale),
    openGraph: {
      type: 'article',
      siteName: 'Sandbox Group',
      locale: ogLoc,
      alternateLocale,
      title,
      description,
      url: localeUrl(`/insights/${slug}`, locale),
      publishedTime: article.publishedAt?.toISOString(),
      modifiedTime: effectiveModified.toISOString(),
      authors: ['Sandbox Group Compliance Team'],
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const isEn = locale === 'en';
  const isSc = locale === 'zh-Hans';
  const lk = locale === 'zh-Hant' ? 'tc' : locale === 'en' ? 'en' : 'sc';

  const waNumber = await getWhatsappNumber();
  const waBase = `https://wa.me/${waNumber.replace(/\D/g, '')}`;
  const waContact = `${waBase}?text=${encodeURIComponent(isEn ? 'Hi, I would like to ask about your compliance and licensing services' : isSc ? 'Hi，我想咨询合规及牌照服务' : 'Hi，我想查詢合規及牌照服務')}`;

  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const t = (tc: string, en: string, sc?: string) => isEn ? en : isSc ? (sc ?? tc) : tc;

  const title = article.title[lk] ?? '';
  const body = article.body?.[lk] ?? '';
  const cat = article.category[lk] ?? '';
  const catColor = article.categoryColor === 'gold' ? '#C9A84C' : article.categoryColor === 'navy' ? '#0F2557' : '#EF4444';

  // Detect if body looks like HTML
  const isHtml = body.trim().startsWith('<');

  const excerpt = article.excerpt[lk] ?? '';
  const dateLocale = locale === 'en' ? 'en-HK' : 'zh-HK';
  const fmt = (d: Date) => new Date(d).toLocaleDateString(dateLocale, { year: 'numeric', month: 'long', day: 'numeric' });
  const showUpdated = article.publishedAt && fmt(article.updatedAt) !== fmt(article.publishedAt);

  return (
    <>
      <OrgJsonLd />
      <BreadcrumbJsonLd items={[
        { name: isEn ? 'Home' : isSc ? '主页' : '主頁', item: localeUrl('/', locale) },
        { name: isEn ? 'Insights' : isSc ? '专业见解' : '專業見解', item: localeUrl('/insights', locale) },
        { name: title, item: localeUrl(`/insights/${slug}`, locale) },
      ]} />
      <ArticleJsonLd title={title} description={excerpt} slug={slug} publishedAt={article.publishedAt} modifiedAt={article.updatedAt} url={localeUrl(`/insights/${slug}`, locale)} inLanguage={locale} section={cat} />
      <SiteHeader locale={locale} waNumber={waNumber} />
      <main>
        {/* ── ARTICLE HEADER ── */}
        <section style={{ background: '#0F2557', padding: '80px 0 60px' }}>
          <div style={{ maxWidth: 860, margin: '0 auto', padding: '0 24px' }}>
            <a href={`${locale === 'zh-Hant' ? '' : `/${locale}`}/insights`} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: "'Montserrat',sans-serif", fontSize: '.75rem', fontWeight: 600, color: '#C9A84C', textDecoration: 'none', marginBottom: 24, letterSpacing: '.05em', textTransform: 'uppercase' }}>
              ← {t('返回 Insights', 'Back to Insights', '返回 Insights')}
            </a>
            {cat && (
              <div style={{ marginBottom: 16 }}>
                <span style={{
                  fontFamily: "'Montserrat',sans-serif", fontSize: '.62rem', fontWeight: 700,
                  letterSpacing: '.12em', textTransform: 'uppercase', color: '#fff',
                  background: catColor, padding: '5px 14px', display: 'inline-block',
                }}>{cat}</span>
              </div>
            )}
            <h1 style={{ fontFamily: "'Noto Sans TC',sans-serif", fontWeight: 700, fontSize: 'clamp(1.5rem,3.5vw,2.2rem)', color: '#fff', lineHeight: 1.45, marginBottom: 20 }}>
              {title}
            </h1>
            <div style={{ fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.8rem', fontWeight: 600, color: '#94A3B8', display: 'flex', flexWrap: 'wrap', gap: '6px 18px' }}>
              <span>{t('作者：Sandbox Group 合規團隊', 'By the Sandbox Group Compliance Team', '作者：Sandbox Group 合规团队')}</span>
              {article.publishedAt && (
                <time dateTime={article.publishedAt.toISOString()}>{t('發布：', 'Published: ', '发布：')}{fmt(article.publishedAt)}</time>
              )}
              {showUpdated && (
                <time dateTime={article.updatedAt.toISOString()}>{t('更新：', 'Updated: ', '更新：')}{fmt(article.updatedAt)}</time>
              )}
            </div>
          </div>
        </section>

        {/* ── ARTICLE BODY ── */}
        <section style={{ padding: '60px 0 80px' }}>
          <div style={{ maxWidth: 860, margin: '0 auto', padding: '0 24px' }}>
            {isHtml ? (
              <>
                <style>{`
                  .article-body h2{font-size:1.25rem;font-weight:700;color:#0F2557;margin:2em 0 .6em;line-height:1.5}
                  .article-body h3{font-size:1.05rem;font-weight:700;color:#0F2557;margin:1.6em 0 .5em}
                  .article-body p{margin:0 0 1em}
                  .article-body ul,.article-body ol{margin:0 0 1.2em;padding-left:1.4em}
                  .article-body ul{list-style:disc}.article-body ol{list-style:decimal}
                  .article-body li{margin:.3em 0}
                  .article-body a{color:#C0392B;text-decoration:underline;text-underline-offset:2px}
                  .article-body em{color:#64748B}
                `}</style>
                <div
                  className="article-body"
                  style={{ fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.95rem', color: '#334155', lineHeight: 1.95 }}
                  dangerouslySetInnerHTML={{ __html: body }}
                />
              </>
            ) : (
              <div style={{ fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.95rem', color: '#334155', lineHeight: 1.95, whiteSpace: 'pre-wrap' }}>
                {body}
              </div>
            )}

            {/* ── WA CTA BOX ── */}
            <div style={{ background: '#0F2557', padding: '36px 32px', marginTop: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
              <div>
                <h3 style={{ fontFamily: "'Noto Sans TC',sans-serif", fontWeight: 700, fontSize: '1.05rem', color: '#fff', marginBottom: 6 }}>
                  {t('有任何問題？立即聯絡我們。', 'Have questions? Contact us now.', '有任何问题？立即联络我们。')}
                </h3>
                <p style={{ fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.85rem', color: 'rgba(255,255,255,.6)' }}>
                  {t('我們的專家團隊提供免費初步諮詢。', 'Our expert team offers a free initial consultation.', '我们的专家团队提供免费初步咨询。')}
                </p>
              </div>
              <a href={waContact} target="_blank" rel="noopener noreferrer" style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: '#EF4444', color: '#fff', padding: '12px 24px',
                fontFamily: "'Noto Sans TC',sans-serif", fontWeight: 700, fontSize: '.9rem',
                textDecoration: 'none', whiteSpace: 'nowrap', flexShrink: 0,
              }}>
                <WaIcon /> {t('WhatsApp 查詢', 'WhatsApp Enquiry', 'WhatsApp 查询')}
              </a>
            </div>
          </div>
        </section>

        {/* ── INQUIRY FORM ── */}
        <section style={{ padding: '80px 0', background: '#F8FAFC' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
              <span style={sectionLabel}>{t('發送查詢', 'Get in Touch', '发送查询')}</span>
              <h2 style={sectionTitle}>{t('聯絡我們', 'Contact Us', '联络我们')}</h2>
              <div style={{ ...goldBar, margin: '12px auto 36px' }} />
            </div>
            <div style={{ maxWidth: 680, margin: '0 auto' }}>
              <InquiryForm locale={locale} sourcePage="insights" waNumber={waNumber} />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} waNumber={waNumber} />
    </>
  );
}

/* ── Shared styles ── */
const sectionLabel: React.CSSProperties = {
  fontFamily: "'Montserrat',sans-serif", fontSize: '.68rem', fontWeight: 700,
  letterSpacing: '.18em', color: '#C9A84C', textTransform: 'uppercase',
  marginBottom: 8, display: 'block',
};
const sectionTitle: React.CSSProperties = {
  fontFamily: "'Noto Sans TC',sans-serif", fontWeight: 700,
  fontSize: 'clamp(1.5rem,3vw,2rem)', color: '#0F2557', marginBottom: 6,
};
const goldBar: React.CSSProperties = { width: 44, height: 3, background: '#C9A84C', margin: '12px 0 36px' };

function WaIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  );
}
