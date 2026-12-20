export const revalidate = 300;
import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { prisma } from '@/lib/prisma';
import { OrgJsonLd, BreadcrumbJsonLd } from '@/components/JsonLd';
import { hreflang, localeUrl, openGraphMeta } from '@/lib/seo';
import { getSeoMeta } from '@/lib/getSeoMeta';
import { getWhatsappNumber } from '@/lib/cached';

import { correctTeamBio } from '@/lib/content-filter';
import { EnquirySection, OverviewCard, PageHero, SectionHead, localeHref, tri, waLink, type Locale } from '@/components/ServiceUI';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';
  const isSc = locale === 'zh-Hans';
  const lk = isEn ? 'en' : isSc ? 'sc' : 'tc';
  const { title, description, keywords } = await getSeoMeta('about', lk, {
    title: isEn ? 'About Us: Former Bank Compliance Officers' : isSc ? '关于我们 | 前银行合规主任' : '關於我們 | 前銀行合規主任',
    description: isEn
      ? 'Founded by former banking compliance officers and MLROs, Sandbox Group supports MSOs, fund managers and fintech firms with Hong Kong licensing and AML.'
      : isSc
      ? 'Sandbox Group由前银行合规主任及MLRO创立，在SFC、HKMA及海关合规领域深耕逾十年，为MSO、基金经理及金融科技公司提供机构级合规支持。'
      : 'Sandbox Group由前銀行合規主任及MLRO創立，在SFC、HKMA及海關合規領域深耕逾十年，為MSO、基金經理及金融科技公司提供機構級合規支援。',
    keywords: ['Sandbox Group', '香港合規顧問', 'MLRO', '前銀行合規主任', 'compliance consultant Hong Kong', 'AML specialist', 'licensed compliance officer', 'Sandbox CEO'],
  });
  return {
    title,
    description,
    keywords,
    alternates: hreflang('/about', locale),
    openGraph: openGraphMeta(title, description, '/about', locale),
    twitter: { card: 'summary_large_image', title, description },
  };
}

type Text = Record<string, string> | null;

export default async function AboutPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = (tc: string, en: string, sc: string) => tri(locale, tc, en, sc);
  const lk = locale === 'en' ? 'en' : locale === 'zh-Hans' ? 'sc' : 'tc';

  const [waNumber, team] = await Promise.all([
    getWhatsappNumber(),
    prisma.teamMember.findMany({ where: { active: true }, orderBy: { order: 'asc' } }).catch(() => []),
  ]);
  const waHref = waLink(waNumber, t('Hi，我想查詢合規及牌照服務', 'Hi, I would like to ask about compliance and licensing', 'Hi，我想咨询合规及牌照服务'));

  const facts = [
    { num: '10+', label: t('年行業經驗', 'years of industry experience', '年行业经验') },
    { num: 'TC011116', label: t('TCSP 牌照號碼（Tech Boss Limited）', 'TCSP licence number (Tech Boss Limited)', 'TCSP 牌照号码（Tech Boss Limited）') },
    { num: 'HK + GBA', label: t('服務範圍', 'service coverage', '服务范围') },
  ];

  const reasons = [
    { title: t('來自金融機構的經驗', 'Experience from inside banks', '来自金融机构的经验'), desc: t('創辦人曾任銀行合規主任及洗錢報告主任，明白持牌機構的日常運作。', 'Our founders were bank compliance officers and MLROs, so they know how licensed firms run day to day.', '创办人曾任银行合规主任及洗钱报告主任，明白持牌机构的日常运作。') },
    { title: t('由申請到營運', 'From application to operation', '由申请到营运'), desc: t('牌照申請、公司秘書、合規及系統由同一團隊跟進。', 'One team follows your licence application, company secretarial work, compliance and systems.', '牌照申请、公司秘书、合规及系统由同一团队跟进。') },
    { title: t('報價清楚', 'Clear quotations', '报价清楚'), desc: t('開始前列明服務範圍、服務費，以及須另行繳付的政府費用。', 'Before we start, you see the scope, our fee, and any government fees payable separately.', '开始前列明服务范围、服务费，以及须另行缴付的政府费用。') },
    { title: t('直接溝通', 'Direct contact', '直接沟通'), desc: t('可透過 WhatsApp、電郵或到九龍灣辦公室與我們聯絡。', 'Reach us by WhatsApp, by email, or at our Kowloon Bay office.', '可通过 WhatsApp、电邮或到九龙湾办公室与我们联络。') },
  ];

  return (
    <>
      <OrgJsonLd />
      <BreadcrumbJsonLd items={[
        { name: t('主頁', 'Home', '主页'), item: localeUrl('/', locale) },
        { name: t('關於我們', 'About Us', '关于我们'), item: localeUrl('/about', locale) },
      ]} />
      <SiteHeader locale={locale} waNumber={waNumber} />
      <main>
        <PageHero
          locale={locale}
          eyebrow={t('關於我們', 'About us', '关于我们')}
          title="Sandbox Group"
          subtitle={t('香港合規、牌照及企業服務', 'Compliance, licensing and corporate services in Hong Kong', '香港合规、牌照及企业服务')}
          intro={t('由前銀行合規主任及洗錢報告主任創立，協助企業取得牌照，並維持日常合規。', 'Founded by former bank compliance officers and MLROs. We help businesses get licensed and stay compliant.', '由前银行合规主任及洗钱报告主任创立，协助企业取得牌照，并维持日常合规。')}
          image="https://images.unsplash.com/photo-1507941097613-9f2157b69235?w=1600&q=80"
          waHref={waHref}
        />
        <section className="sg-section">
          <div className="sg-wrap sg-split">
            <div>
              <SectionHead label={t('我們的故事', 'Our story', '我们的故事')} title={t('把機構的合規經驗帶給中小企', 'Bringing institutional compliance to smaller firms', '把机构的合规经验带给中小企')} />
              <p className="sg-text">{t('Sandbox Group 團隊在香港金融監管市場工作逾十年，曾任職投資銀行及跨國金融機構。我們看到不少小型持牌機構面對同樣的監管要求，卻沒有相應的合規團隊。', 'The Sandbox Group team has worked in Hong Kong\'s financial regulatory market for over ten years, including at investment banks and multinational institutions. We saw that smaller licensed firms face the same rules without the same compliance teams.', 'Sandbox Group 团队在香港金融监管市场工作逾十年，曾任职投资银行及跨国金融机构。我们看到不少小型持牌机构面对同样的监管要求，却没有相应的合规团队。')}</p>
              <p className="sg-text">{t('我們的目標，是讓不同規模的公司以合理成本獲得專業合規支援，專注發展業務。', 'Our aim is to give companies of any size professional compliance support at a reasonable cost, so they can concentrate on the business.', '我们的目标，是让不同规模的公司以合理成本获得专业合规支援，专注发展业务。')}</p>
            </div>
            <dl className="sg-facts">
              {facts.map(f => <div key={f.num}><dt>{f.num}</dt><dd>{f.label}</dd></div>)}
            </dl>
          </div>
        </section>
        <section className="sg-section sg-section--navy">
          <div className="sg-wrap">
            <SectionHead title={t('與我們合作', 'Working with us', '与我们合作')} />
            <div className="sg-grid sg-grid--2">
              {reasons.map(r => <div key={r.title} className="sg-point"><h3>{r.title}</h3><p>{r.desc}</p></div>)}
            </div>
          </div>
        </section>
        {team.length > 0 && (
          <section className="sg-section">
            <div className="sg-wrap">
              <SectionHead title={t('我們的團隊', 'Our team', '我们的团队')} />
              <div className="sg-grid sg-grid--3">
                {team.map(member => {
                  const title = member.title as Text;
                  const name = member.name as Text;
                  const bio = member.bio as Text;
                  const heading = title?.[lk] || title?.tc || name?.[lk] || name?.tc || '';
                  return (
                    <div key={member.id} className="sg-card">
                      {member.photoUrl && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={member.photoUrl} alt={name?.[lk] || name?.tc || heading} width={64} height={64} style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover', marginBottom: 18 }} />
                      )}
                      <h3 className="sg-card__title">{heading}</h3>
                      <p className="sg-card__desc">{correctTeamBio(bio?.[lk] || bio?.tc || '')}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}
        <section className="sg-section sg-section--tint">
          <div className="sg-wrap">
            <SectionHead title={t('我們的服務', 'What we do', '我们的服务')} />
            <div className="sg-grid">
              <OverviewCard locale={locale} icon="transfer" enTitle="MSO licensing" title={t('MSO 牌照', 'MSO Licensing', 'MSO 牌照')} href={localeHref(locale, '/mso')} desc={t('新牌申請、續期、收購及 AML 系統。', 'New applications, renewals, acquisitions and AML systems.', '新牌申请、续期、收购及 AML 系统。')} />
              <OverviewCard locale={locale} icon="chart" enTitle="Licensing" title={t('SFC 及其他牌照', 'SFC and Other Licences', 'SFC 及其他牌照')} href={localeHref(locale, '/licensing')} desc={t('SFC、DPMS、保險中介人、放債人及海外牌照。', 'SFC, DPMS, insurance, money lending and overseas licences.', 'SFC、DPMS、保险中介人、放债人及海外牌照。')} />
              <OverviewCard locale={locale} icon="shield" enTitle="Compliance" title={t('持續合規', 'Ongoing Compliance', '持续合规')} href={localeHref(locale, '/compliance')} desc={t('外判合規主任、政策更新及員工培訓。', 'Outsourced compliance officers, policy updates and staff training.', '外判合规主任、政策更新及员工培训。')} />
              <OverviewCard locale={locale} icon="building" enTitle="Corporate" title={t('企業服務', 'Corporate Services', '企业服务')} href={localeHref(locale, '/corporate')} desc={t('公司註冊、公司秘書、會計及簽證。', 'Incorporation, company secretary, accounting and visas.', '公司注册、公司秘书、会计及签证。')} />
            </div>
          </div>
        </section>
        <EnquirySection locale={locale} sourcePage="about" waNumber={waNumber} />
      </main>
      <SiteFooter locale={locale} waNumber={waNumber} />
    </>
  );
}
