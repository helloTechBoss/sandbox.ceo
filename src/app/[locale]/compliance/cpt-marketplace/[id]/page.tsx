export const dynamic = 'force-dynamic';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import Link from 'next/link';
import { WaIcon } from '@/components/ServiceUI';
import { getWhatsappNumber } from '@/lib/cached';
import { hreflang } from '@/lib/seo';

type Locale = 'zh-Hant' | 'en' | 'zh-Hans';
type LK = 'tc' | 'en' | 'sc';

function lk(locale: Locale): LK { return locale === 'en' ? 'en' : locale === 'zh-Hans' ? 'sc' : 'tc'; }
function lp(locale: Locale, path: string) { return locale === 'zh-Hant' ? path : `/${locale}${path}`; }
function t(locale: Locale, tc: string, en: string, sc: string) { return locale === 'en' ? en : locale === 'zh-Hans' ? sc : tc; }

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; id: string }> }) {
  const { locale, id } = await params;
  const course = await prisma.cptCourse.findUnique({ where: { id } }).catch(() => null);
  if (!course || !course.published) return {};
  const name = course.name as Record<string, string>;
  const description = course.description as Record<string, string>;
  return {
    title: name[lk(locale)] || name.tc,
    description: (description[lk(locale)] || description.tc || '').slice(0, 155) || undefined,
    alternates: hreflang(`/compliance/cpt-marketplace/${id}`, locale),
  };
}

export default async function CptCoursePage({ params }: { params: Promise<{ locale: Locale; id: string }> }) {
  const { locale, id } = await params;
  const k = lk(locale);

  const [course, waNumber] = await Promise.all([
    prisma.cptCourse.findUnique({ where: { id } }),
    getWhatsappNumber(),
  ]);

  if (!course || !course.published) notFound();

  const name = (course.name as Record<string, string>)[k] || (course.name as Record<string, string>).tc;
  const desc = (course.description as Record<string, string>)[k] || '';

  return (
    <>
      <SiteHeader locale={locale} waNumber={waNumber} />

      {/* Breadcrumb */}
      <div style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', padding: '10px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', fontSize: '.78rem', color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Link href={lp(locale, '/compliance')} style={{ color: '#64748B', textDecoration: 'none' }}>{t(locale, '持續合規', 'Compliance', '持续合规')}</Link>
          <span>›</span>
          <Link href={lp(locale, '/compliance/cpt-marketplace')} style={{ color: '#64748B', textDecoration: 'none' }}>{t(locale, 'CPT 課程', 'CPT Courses', 'CPT 课程')}</Link>
          <span>›</span>
          <span style={{ color: '#0F2557', fontWeight: 600 }}>{name}</span>
        </div>
      </div>

      <div style={{ background: '#F8FAFC', padding: '48px 0 72px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'grid', gridTemplateColumns: '1fr 320px', gap: 32, alignItems: 'start' }} className="course-detail-grid">

          {/* Left: video preview + description */}
          <div>
            {/* Video preview (teaser / thumbnail) */}
            <div style={{ background: '#0F2557', aspectRatio: '16/9', position: 'relative', overflow: 'hidden', marginBottom: 28 }}>
              {course.thumbnailUrl ? (
                <img src={course.thumbnailUrl} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 12 }}>
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="rgba(255,255,255,.2)"><path d="M8 5v14l11-7z"/></svg>
                </div>
              )}
            </div>

            {/* Description card */}
            <div style={{ background: '#fff', border: '1px solid #E2E8F0', padding: '28px' }}>
              <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: '.65rem', fontWeight: 700, letterSpacing: '.15em', color: '#C9A84C', textTransform: 'uppercase', marginBottom: 14 }}>
                {t(locale, '課程詳情', 'Course Details', '课程详情')}
              </div>
              <h1 style={{ fontFamily: "'Noto Sans TC',sans-serif", fontWeight: 800, fontSize: '1.4rem', color: '#0F2557', lineHeight: 1.3, marginBottom: 16 }}>{name}</h1>
              {desc && (
                <p style={{ fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.93rem', color: '#475569', lineHeight: 1.85, whiteSpace: 'pre-wrap' }}>{desc}</p>
              )}
            </div>
          </div>

          <div className="sg-side">
            <div className="sg-cta">
              <p className="sg-cta__title">{t(locale, '查詢及報名', 'Enquire and enrol', '咨询及报名')}</p>
              <p style={{ fontWeight: 800, fontSize: '1.7rem', margin: '4px 0 8px' }}>HK${course.price.toLocaleString()}</p>
              <p>{t(locale, '網上付款暫停。請先 WhatsApp 我們，確認課程安排及付款方法。', 'Online payment is paused. Please WhatsApp us first to confirm the course arrangements and how to pay.', '网上付款暂停。请先 WhatsApp 我们，确认课程安排及付款方法。')}</p>
              <a
                href={`https://wa.me/${waNumber.replace(/\D/g, '')}?text=${encodeURIComponent(t(locale, `Hi，我想查詢 CPT 課程：${name}`, `Hi, I would like to ask about the CPT course: ${name}`, `Hi，我想咨询 CPT 课程：${name}`))}`}
                target="_blank" rel="noopener noreferrer" className="sg-btn sg-btn--white"
              >
                <WaIcon /> {t(locale, 'WhatsApp 查詢課程', 'WhatsApp us', 'WhatsApp 咨询课程')}
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:768px){.course-detail-grid{grid-template-columns:1fr!important}}
      `}</style>
      <SiteFooter locale={locale} waNumber={waNumber} />
    </>
  );
}
