import InquiryForm from '@/components/InquiryForm';
import FaqAccordion from '@/components/FaqAccordion';

export type Locale = 'zh-Hant' | 'en' | 'zh-Hans';

export const tri = (locale: Locale, tc: string, en: string, sc: string) =>
  locale === 'en' ? en : locale === 'zh-Hans' ? sc : tc;

export const localeHref = (locale: Locale, path: string) =>
  locale === 'zh-Hant' ? path : `/${locale}${path === '/' ? '' : path}`;

export const waLink = (waNumber: string, message: string) =>
  `https://wa.me/${waNumber.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;

const ICONS = {
  doc: <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><path d="M14 2v6h6M8 13h8M8 17h5" /></>,
  shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21v-1a6 6 0 016-6h4a6 6 0 016 6v1" /></>,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2 20v-1a5 5 0 015-5h4a5 5 0 015 5v1M16 4.5a3.5 3.5 0 010 7M18 14.5a5 5 0 014 4.5v1" /></>,
  chart: <><path d="M3 3v18h18" /><path d="M7 15l4-5 3 3 5-7" /></>,
  refresh: <><path d="M21 12a9 9 0 11-2.6-6.4L21 8" /><path d="M21 3v5h-5" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></>,
  book: <><path d="M4 19.5A2.5 2.5 0 016.5 17H20V2H6.5A2.5 2.5 0 004 4.5z" /><path d="M4 19.5A2.5 2.5 0 006.5 22H20v-5" /></>,
  building: <><rect x="4" y="2" width="16" height="20" rx="1" /><path d="M9 22v-4h6v4M8 6h2M14 6h2M8 10h2M14 10h2M8 14h2M14 14h2" /></>,
  calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
  transfer: <><path d="M17 3l4 4-4 4M3 7h18M7 21l-4-4 4-4M21 17H3" /></>,
  briefcase: <><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2M2 13h20" /></>,
  globe: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 010 20 15 15 0 010-20z" /></>,
  chat: <path d="M21 11.5a8.4 8.4 0 01-12.3 7.4L3 21l2.1-5.7A8.5 8.5 0 1121 11.5z" />,
  cpu: <><rect x="5" y="5" width="14" height="14" rx="1" /><path d="M9 9h6v6H9zM9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4" /></>,
};
export type IconName = keyof typeof ICONS;

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

export function WaIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export function HeroActions({ locale, waHref, formHref = '#enquiry' }: { locale: Locale; waHref: string; formHref?: string }) {
  return (
    <div className="sg-actions">
      <a href={waHref} target="_blank" rel="noopener noreferrer" className="sg-btn sg-btn--red">
        <WaIcon /> {tri(locale, 'WhatsApp 查詢', 'WhatsApp us', 'WhatsApp 咨询')}
      </a>
      <a href={formHref} className="sg-btn sg-btn--ghost">
        {tri(locale, '填寫查詢表格', 'Send an enquiry', '填写咨询表格')}
      </a>
    </div>
  );
}

export function PageHero({ locale, eyebrow, title, subtitle, intro, image, waHref, children }: {
  locale: Locale; eyebrow: string; title: string; subtitle?: string; intro: string; image?: string; waHref: string; children?: React.ReactNode;
}) {
  return (
    <section className="sg-hero">
      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt="" aria-hidden="true" className="sg-hero__img" />
      )}
      <div className="sg-hero__shade" />
      <div className="sg-wrap sg-hero__body">
        <p className="sg-eyebrow sg-eyebrow--light">{eyebrow}</p>
        <h1 className="sg-hero__title">{title}</h1>
        {subtitle && <p className="sg-hero__subtitle">{subtitle}</p>}
        <p className="sg-hero__intro">{intro}</p>
        <HeroActions locale={locale} waHref={waHref} />
        {children}
      </div>
    </section>
  );
}

export function SectionHead({ label, title, intro, center }: { label?: string; title: string; intro?: string; center?: boolean }) {
  return (
    <div className={`sg-head${center ? ' sg-head--center' : ''}`}>
      {label && <p className="sg-eyebrow">{label}</p>}
      <h2 className="sg-h2">{title}</h2>
      <div className="sg-rule" />
      {intro && <p className="sg-head__intro">{intro}</p>}
    </div>
  );
}

export function Lead({ children }: { children: React.ReactNode }) {
  return <p className="sg-lead">{children}</p>;
}

export function GroupTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="sg-group">{children}</h2>;
}

/** The English sub-label only helps beside a Chinese title, so it is dropped on English pages. */
const isChinese = (s: string) => /[\u4e00-\u9fff]/.test(s);

export function SvcItem({ title, enSub, desc, icon = 'doc' }: { title: string; enSub?: string; desc: string; icon?: IconName }) {
  return (
    <div className="sg-svc">
      <div className="sg-svc__icon"><Icon name={icon} /></div>
      <div>
        <h3 className="sg-svc__title">{title}</h3>
        {enSub && isChinese(title) && <div className="sg-svc__sub" lang="en">{enSub}</div>}
        <p className="sg-svc__desc">{desc}</p>
      </div>
    </div>
  );
}

export function ProcessBar({ steps, locale }: { steps: string[]; locale: Locale }) {
  return (
    <div className="sg-process">
      <h2 className="sg-process__head">{tri(locale, '服務流程', 'How it works', '服务流程')}</h2>
      <ol>
        {steps.map((step, i) => (
          <li key={step}><span className="sg-process__num">{i + 1}</span><span>{step}</span></li>
        ))}
      </ol>
    </div>
  );
}

export function ClientTypeBox({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="sg-box">
      <h2 className="sg-box__head">{title}</h2>
      <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
    </div>
  );
}

export function WaCta({ href, label, locale }: { href: string; label: string; locale: Locale }) {
  return (
    <div className="sg-cta">
      <p className="sg-cta__title">{tri(locale, '免費初步諮詢', 'Free initial consultation', '免费初步咨询')}</p>
      <p>{tri(locale, '簡單說明您的業務，我們會告訴您下一步需要準備甚麼。', 'Tell us briefly about your business and we will explain what you need to prepare next.', '简单说明您的业务，我们会告诉您下一步需要准备什么。')}</p>
      <a href={href} target="_blank" rel="noopener noreferrer" className="sg-btn sg-btn--white"><WaIcon /> {label}</a>
    </div>
  );
}

export function OverviewCard({ title, enTitle, desc, href, locale, icon = 'doc' }: {
  title: string; enTitle: string; desc: string; href: string; locale: Locale; icon?: IconName;
}) {
  return (
    <a href={href} className="sg-card">
      <span className="sg-card__icon"><Icon name={icon} size={22} /></span>
      {isChinese(title) && <span className="sg-card__label" lang="en">{enTitle}</span>}
      <h3 className="sg-card__title">{title}</h3>
      <p className="sg-card__desc">{desc}</p>
      <span className="sg-card__more">{tri(locale, '了解更多', 'Learn more', '了解更多')} →</span>
    </a>
  );
}

export function PkgCard({ name, price, features, highlight, locale }: { name: string; price: string; features: string[]; highlight?: boolean; locale: Locale }) {
  return (
    <div className={`sg-price${highlight ? ' sg-price--on' : ''}`}>
      {highlight && <span className="sg-price__tag">{tri(locale, '推薦', 'Recommended', '推荐')}</span>}
      <h3 className="sg-price__name">{name}</h3>
      <p className="sg-price__amount">{price}</p>
      <ul>{features.map(f => <li key={f}>{f}</li>)}</ul>
    </div>
  );
}

export function FaqBlock({ faqs, locale }: { faqs?: { question: string; answer: string }[]; locale: Locale }) {
  if (!faqs?.length) return null;
  return (
    <div className="sg-box">
      <h2 className="sg-box__head">{tri(locale, '常見問題', 'Frequently asked questions', '常见问题')}</h2>
      <FaqAccordion faqs={faqs} />
    </div>
  );
}

export function EnquirySection({ locale, sourcePage, waNumber }: { locale: Locale; sourcePage: string; waNumber: string }) {
  const points = [
    tri(locale, '講解適用的牌照或服務', 'Which licence or service applies to you', '讲解适用的牌照或服务'),
    tri(locale, '列出需要準備的文件', 'The documents you need to prepare', '列出需要准备的文件'),
    tri(locale, '說明程序及服務費報價', 'The process and a fee quotation', '说明程序及服务费报价'),
  ];
  return (
    <section id="enquiry" className="sg-enquiry">
      <div className="sg-wrap sg-enquiry__grid">
        <div>
          <SectionHead
            label={tri(locale, '發送查詢', 'Get in touch', '发送咨询')}
            title={tri(locale, '告訴我們您的需要', 'Tell us what you need', '告诉我们您的需要')}
            intro={tri(locale, '初步諮詢免費。我們會先了解您的業務，再與您確認：', 'The first consultation is free. We start with your business, then confirm:', '初步咨询免费。我们会先了解您的业务，再与您确认：')}
          />
          <ul className="sg-checks">{points.map(p => <li key={p}>{p}</li>)}</ul>
        </div>
        <InquiryForm locale={locale} sourcePage={sourcePage} waNumber={waNumber} />
      </div>
    </section>
  );
}
