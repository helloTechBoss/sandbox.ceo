export const revalidate = 300;
import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { prisma } from '@/lib/prisma';
import { getPublishedArticles } from '@/lib/articles';
import { setRequestLocale } from 'next-intl/server';
import { OrgJsonLd, WebSiteJsonLd } from '@/components/JsonLd';
import { hreflang, openGraphMeta } from '@/lib/seo';

import { mentionsAudit } from '@/lib/content-filter';
import { getSeoMeta } from '@/lib/getSeoMeta';
import { getWhatsappNumber } from '@/lib/cached';
import { EnquirySection, HeroActions, Icon, SectionHead, localeHref, tri, waLink, type IconName, type Locale } from '@/components/ServiceUI';

const HOME_DEFAULTS = {
  tc: { title: 'Sandbox Group | 香港企業合規與牌照申請專家', description: 'Sandbox Group 為企業提供 MSO 牌照申請、SFC 牌照、AML 合規、公司秘書及合規科技方案。由前金融機構合規主管領導，助您高效取牌、持續合規。' },
  en: { title: 'Sandbox Group | Hong Kong Compliance & Licensing Specialists', description: 'Sandbox Group provides MSO licensing, SFC licensing, AML compliance, corporate services and RegTech solutions. Led by former banking compliance officers.' },
  sc: { title: 'Sandbox Group | 香港企业合规与牌照申请专家', description: 'Sandbox Group 为企业提供 MSO 牌照申请、SFC 牌照、AML 合规、公司秘书及合规科技方案。由前金融机构合规主管领导。' },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const lk = locale === 'zh-Hant' ? 'tc' : locale === 'en' ? 'en' : 'sc';
  const { title, description, keywords } = await getSeoMeta('home', lk, {
    ...HOME_DEFAULTS[lk],
    keywords: ['Sandbox Group', 'MSO牌照香港', 'SFC牌照申請', 'AML合規', '公司秘書', 'RegTech', '合規顧問香港', 'MSO licensing Hong Kong', 'SFC licence', 'AML compliance Hong Kong', 'company secretary Hong Kong', 'compliance consultant', 'sandbox.ceo'],
  });
  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: hreflang('/', locale),
    openGraph: openGraphMeta(title, description, '/', locale),
    twitter: { card: 'summary_large_image', title, description },
  };
}

async function getSection(pageSlug: string, key: string, locale: Locale): Promise<string> {
  const lk = locale === 'zh-Hant' ? 'tc' : locale === 'en' ? 'en' : 'sc';
  try {
    const page = await prisma.page.findUnique({ where: { slug: pageSlug }, include: { sections: { where: { key } } } });
    const t = page?.sections[0]?.translations as Record<string, string> | undefined;
    const text = t?.[lk] ?? '';
    return mentionsAudit(text) ? '' : text;
  } catch { return ''; }
}

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const lk = locale === 'zh-Hant' ? 'tc' : locale === 'en' ? 'en' : 'sc';
  const t = (tc: string, en: string, sc: string) => tri(locale, tc, en, sc);
  const [waNumber, articles, heroTagline, heroDesc] = await Promise.all([
    getWhatsappNumber(),
    getPublishedArticles(3),
    getSection('home', 'hero_tagline', locale),
    getSection('home', 'hero_description', locale),
  ]);
  const waHref = waLink(waNumber, t('Hi，我想查詢合規及牌照服務', 'Hi, I would like to ask about compliance and licensing', 'Hi，我想咨询合规及牌照服务'));

  const quickLinks = [
    { href: '/mso?tab=new-application', label: t('申請 MSO 牌照', 'Apply for an MSO licence', '申请 MSO 牌照') },
    { href: '/mso?tab=renewal', label: t('MSO 牌照續期', 'Renew an MSO licence', 'MSO 牌照续期') },
    { href: '/licensing?tab=sfc', label: t('申請 SFC 牌照', 'Apply for an SFC licence', '申请 SFC 牌照') },
    { href: '/compliance?tab=ongoing', label: t('外判合規主任', 'Outsource a compliance officer', '外判合规主任') },
    { href: '/corporate?tab=incorporation', label: t('成立香港公司', 'Set up a Hong Kong company', '成立香港公司') },
  ];

  const services: { icon: IconName; href: string; title: string; desc: string; points: string[] }[] = [
    { icon: 'transfer', href: '/mso', title: t('MSO 牌照', 'MSO Licensing', 'MSO 牌照'), desc: t('為匯款及貨幣兌換公司處理香港海關的牌照事宜。', 'Hong Kong Customs licensing for remittance companies and money changers.', '为汇款及货币兑换公司处理香港海关的牌照事宜。'), points: [t('新牌申請', 'New applications', '新牌申请'), t('牌照續期', 'Renewals', '牌照续期'), t('收購持牌公司', 'Buying a licensed company', '收购持牌公司')] },
    { icon: 'chart', href: '/licensing', title: t('SFC 及其他牌照', 'SFC and Other Licences', 'SFC 及其他牌照'), desc: t('香港及北美的金融牌照與登記。', 'Financial licences and registrations in Hong Kong and North America.', '香港及北美的金融牌照与登记。'), points: [t('SFC 第 1 至 9 類', 'SFC Types 1 to 9', 'SFC 第 1 至 9 类'), t('DPMS、保險、放債人', 'DPMS, insurance, money lending', 'DPMS、保险、放债人'), t('美國 MSB／MTL', 'US MSB and MTL', '美国 MSB／MTL')] },
    { icon: 'shield', href: '/compliance', title: t('持續合規', 'Ongoing Compliance', '持续合规'), desc: t('為持牌公司提供日常合規支援及培訓。', 'Day-to-day compliance support and training for licensed firms.', '为持牌公司提供日常合规支援及培训。'), points: [t('外判合規主任', 'Outsourced compliance officer', '外判合规主任'), t('AML 政策更新', 'AML policy updates', 'AML 政策更新'), t('CPT 培訓', 'CPT training', 'CPT 培训')] },
    { icon: 'building', href: '/corporate', title: t('企業服務', 'Corporate Services', '企业服务'), desc: t('由持牌 TCSP 處理公司設立及年度事務。', 'Company set-up and annual filings, handled by a licensed TCSP.', '由持牌 TCSP 处理公司设立及年度事务。'), points: [t('公司註冊', 'Incorporation', '公司注册'), t('公司秘書', 'Company secretary', '公司秘书'), t('會計及稅務', 'Accounting and tax', '会计及税务')] },
    { icon: 'users', href: '/corporate?tab=hr', title: t('人才及簽證', 'HR and Visas', '人才及签证'), desc: t('合規人才招聘及香港工作簽證申請。', 'Compliance recruitment and Hong Kong work visa applications.', '合规人才招聘及香港工作签证申请。'), points: [t('招聘及獵頭', 'Recruitment and search', '招聘及猎头'), t('工作簽證', 'Work visas', '工作签证'), t('人才入境計劃', 'Talent admission schemes', '人才入境计划')] },
    { icon: 'cpu', href: '/tech', title: t('合規科技', 'RegTech', '合规科技'), desc: t('設置 AML 及 KYC 系統，並培訓團隊。', 'AML and KYC systems, with training for your team.', '设置 AML 及 KYC 系统，并培训团队。'), points: [t('交易監控', 'Transaction monitoring', '交易监控'), t('客戶審查', 'Customer due diligence', '客户审查'), t('制裁篩查', 'Sanctions screening', '制裁筛查')] },
  ];

  const reasons = [
    { title: t('曾在銀行負責合規', 'We have run compliance at banks', '曾在银行负责合规'), desc: t('團隊成員曾任金融機構的合規主任及洗錢報告主任。', 'Our team includes former compliance officers and MLROs from financial institutions.', '团队成员曾任金融机构的合规主任及洗钱报告主任。') },
    { title: t('一個團隊跟進', 'One team throughout', '一个团队跟进'), desc: t('牌照、公司秘書、合規及系統互相配合，不用重複交代資料。', 'Licensing, company secretarial work, compliance and systems fit together, so you explain things once.', '牌照、公司秘书、合规及系统互相配合，不用重复交代资料。') },
    { title: t('切合實際業務', 'Built around your business', '切合实际业务'), desc: t('政策及程序按您的客戶、交易及人手編寫。', 'Policies and procedures are written for your customers, transactions and staff.', '政策及程序按您的客户、交易及人手编写。') },
    { title: t('費用事先列明', 'Fees set out first', '费用事先列明'), desc: t('開始前確認服務範圍及收費，政府費用分開列出。', 'We confirm the scope and fee before we start, with government fees listed separately.', '开始前确认服务范围及收费，政府费用分开列出。') },
  ];

  const steps = [
    { title: t('免費初步諮詢', 'Free consultation', '免费初步咨询'), desc: t('透過 WhatsApp 或表格說明您的業務。', 'Tell us about your business by WhatsApp or the form.', '通过 WhatsApp 或表格说明您的业务。') },
    { title: t('評估資格', 'Eligibility check', '评估资格'), desc: t('檢視公司架構、人員及 AML 安排。', 'We review your structure, people and AML arrangements.', '检视公司架构、人员及 AML 安排。') },
    { title: t('準備文件', 'Document preparation', '准备文件'), desc: t('編寫 AML 手冊、業務計劃及申請表格。', 'We write the AML manual, business plan and application forms.', '编写 AML 手册、业务计划及申请表格。') },
    { title: t('監管機構跟進', 'Regulator follow-up', '监管机构跟进'), desc: t('協助您回覆海關（C&ED）、SFC 等機構的查詢。', 'We help you answer questions from Customs (C&ED), the SFC and others.', '协助您回复海关（C&ED）、SFC 等机构的查询。') },
    { title: t('獲批後支援', 'After approval', '获批后支援'), desc: t('持續合規、年度申報及員工培訓。', 'Ongoing compliance, annual filings and staff training.', '持续合规、年度申报及员工培训。') },
  ];

  return (
    <>
      <OrgJsonLd />
      <WebSiteJsonLd />
      <SiteHeader locale={locale} waNumber={waNumber} />
      <main>
        <section className="sg-hero sg-hero--home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://images.unsplash.com/photo-1507941097613-9f2157b69235?w=1600&q=80" alt="" aria-hidden="true" className="sg-hero__img" />
          <div className="sg-hero__shade" />
          <div className="sg-wrap sg-hero__body sg-hero__grid">
            <div>
              <p className="sg-eyebrow sg-eyebrow--light">{heroTagline || t('您的合規與業務增長夥伴', 'Your compliance and growth partner', '您的合规与业务增长伙伴')}</p>
              <h1 className="sg-hero__title">{t('香港 MSO、SFC 牌照及 AML 合規服務', 'Hong Kong MSO and SFC Licensing and AML Compliance', '香港 MSO、SFC 牌照及 AML 合规服务')}</h1>
              <p className="sg-hero__intro">{heroDesc || t('由前金融機構合規主任及洗錢報告主任帶領，協助您申請牌照、維持合規及處理公司事務。', 'Led by former compliance officers and MLROs from financial institutions. We help you get licensed, stay compliant and run your company.', '由前金融机构合规主任及洗钱报告主任带领，协助您申请牌照、维持合规及处理公司事务。')}</p>
              <HeroActions locale={locale} waHref={waHref} />
              <ul className="sg-trust">
                <li>{t('10+ 年行業經驗', '10+ years in the industry', '10+ 年行业经验')}</li>
                <li>{t('TCSP 牌照 TC011116', 'TCSP licence TC011116', 'TCSP 牌照 TC011116')}</li>
                <li>{t('九龍灣辦公室', 'Kowloon Bay office', '九龙湾办公室')}</li>
              </ul>
            </div>
            <nav className="sg-quick" aria-label={t('常用服務', 'Popular services', '常用服务')}>
              <h2>{t('您想處理甚麼？', 'What do you need to do?', '您想处理什么？')}</h2>
              {quickLinks.map(l => <a key={l.href} href={localeHref(locale, l.href)}>{l.label}<span aria-hidden="true">→</span></a>)}
            </nav>
          </div>
        </section>

        <section className="sg-section">
          <div className="sg-wrap">
            <SectionHead title={t('我們的服務', 'Our services', '我们的服务')} intro={t('由公司成立、申請牌照到日常合規，按您目前的階段選擇。', 'From setting up a company to getting licensed and staying compliant. Choose by the stage you are at.', '由公司成立、申请牌照到日常合规，按您目前的阶段选择。')} />
            <div className="sg-grid sg-grid--3">
              {services.map(s => (
                <a key={s.href} href={localeHref(locale, s.href)} className="sg-card">
                  <span className="sg-card__icon"><Icon name={s.icon} size={22} /></span>
                  <h3 className="sg-card__title">{s.title}</h3>
                  <p className="sg-card__desc">{s.desc}</p>
                  <ul className="sg-card__list">{s.points.map(x => <li key={x}>{x}</li>)}</ul>
                  <span className="sg-card__more">{t('了解更多', 'Learn more', '了解更多')} →</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="sg-section sg-section--navy">
          <div className="sg-wrap">
            <SectionHead title={t('為何選擇 Sandbox Group', 'Why Sandbox Group', '为何选择 Sandbox Group')} />
            <div className="sg-grid sg-grid--2">
              {reasons.map(r => <div key={r.title} className="sg-point"><h3>{r.title}</h3><p>{r.desc}</p></div>)}
            </div>
            <a href={localeHref(locale, '/about')} className="sg-btn sg-btn--ghost" style={{ marginTop: 32 }}>{t('認識我們的團隊', 'Meet our team', '认识我们的团队')}</a>
          </div>
        </section>

        <section className="sg-section">
          <div className="sg-wrap">
            <SectionHead title={t('牌照申請的五個步驟', 'Five steps to a licence application', '牌照申请的五个步骤')} intro={t('審批時間及結果由監管機構決定。', 'The regulator decides the timing and the outcome.', '审批时间及结果由监管机构决定。')} />
            <ol className="sg-steps">
              {steps.map((s, i) => <li key={s.title}><span className="sg-steps__num">{i + 1}</span><h3>{s.title}</h3><p>{s.desc}</p></li>)}
            </ol>
          </div>
        </section>

        {articles.length > 0 && (
          <section className="sg-section sg-section--tint">
            <div className="sg-wrap">
              <SectionHead title={t('監管動向', 'Regulatory updates', '监管动向')} />
              <div className="sg-grid sg-grid--3">
                {articles.map(art => {
                  const pick = (v: unknown) => (v as Record<string, string>)?.[lk] ?? '';
                  return (
                    <a key={art.id} href={localeHref(locale, `/insights/${art.slug}`)} className="sg-card">
                      <span className="sg-card__label">{pick(art.category)}</span>
                      <h3 className="sg-card__title">{pick(art.title)}</h3>
                      {art.publishedAt && (
                        <time className="sg-card__date" dateTime={new Date(art.publishedAt).toISOString().slice(0, 10)}>
                          {new Date(art.publishedAt).toLocaleDateString(locale === 'en' ? 'en-HK' : locale === 'zh-Hans' ? 'zh-CN' : 'zh-HK', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'Asia/Hong_Kong' })}
                        </time>
                      )}
                      <p className="sg-card__desc">{pick(art.excerpt)}</p>
                      <span className="sg-card__more">{t('閱讀全文', 'Read the article', '阅读全文')} →</span>
                    </a>
                  );
                })}
              </div>
              <a href={localeHref(locale, '/insights')} className="sg-btn sg-btn--line" style={{ marginTop: 28 }}>{t('全部文章', 'All articles', '全部文章')}</a>
            </div>
          </section>
        )}

        <EnquirySection locale={locale} sourcePage="home" waNumber={waNumber} />
      </main>
      <SiteFooter locale={locale} waNumber={waNumber} />
    </>
  );
}
