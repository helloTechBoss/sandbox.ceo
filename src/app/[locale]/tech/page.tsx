export const revalidate = 300;
import type { Metadata } from 'next';
import { getWhatsappNumber } from '@/lib/cached';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { OrgJsonLd, ServiceJsonLd, BreadcrumbJsonLd } from '@/components/JsonLd';
import { hreflang, localeUrl, openGraphMeta } from '@/lib/seo';
import { getSeoMeta } from '@/lib/getSeoMeta';

import { EnquirySection, Icon, Lead, PageHero, SectionHead, localeHref, tri, waLink, type IconName, type Locale } from '@/components/ServiceUI';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';
  const isSc = locale === 'zh-Hans';
  const lk = isEn ? 'en' : isSc ? 'sc' : 'tc';
  const { title, description, keywords } = await getSeoMeta('tech', lk, {
    title: isEn ? 'AML System & RegTech Solutions Hong Kong' : isSc ? 'AML系统及合规科技方案香港' : 'AML系統及合規科技方案香港',
    description: isEn
      ? 'AML systems, KYC/CDD platforms, transaction monitoring and STR reporting tools for Hong Kong MSOs, SFC-licensed firms and banks.'
      : isSc
      ? '为香港MSO、SFC持牌机构及银行提供AML合规系统、KYC/CDD平台、交易监控及可疑交易申报工具，一体化合规科技解决方案。'
      : '為香港MSO、SFC持牌機構及銀行提供AML合規系統、KYC/CDD平台、交易監控及可疑交易申報工具，一體化合規科技解決方案。',
    keywords: ['RegTech', 'AML系統', 'KYC平台', '合規科技', '交易監控', '監管申報', '可疑交易申報', 'regtech Hong Kong', 'AML system Hong Kong', 'KYC platform', 'compliance technology', 'transaction monitoring', 'STR system', 'regulatory reporting'],
  });
  return {
    title,
    description,
    keywords,
    alternates: hreflang('/tech', locale),
    openGraph: openGraphMeta(title, description, '/tech', locale),
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function TechPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = (tc: string, en: string, sc: string) => tri(locale, tc, en, sc);
  const waNumber = await getWhatsappNumber();
  const waHref = waLink(waNumber, t('Hi，我想查詢RegTech合規系統', 'Hi, I would like to ask about RegTech systems', 'Hi，我想咨询RegTech合规系统'));

  const solutions: { icon: IconName; title: string; desc: string; points: string[] }[] = [
    {
      icon: 'shield', title: t('AML 合規系統', 'AML Compliance System', 'AML 合规系统'),
      desc: t('把客戶審查、交易監控及可疑交易記錄放在同一系統，切合香港海關對 MSO 的要求。', 'Customer checks, transaction monitoring and suspicious transaction records in one system, set up around Hong Kong Customs’ requirements for MSOs.', '把客户审查、交易监控及可疑交易记录放在同一系统，切合香港海关对 MSO 的要求。'),
      points: [t('風險評級', 'Customer risk rating', '风险评级'), t('交易警示', 'Transaction alerts', '交易警示'), t('處理記錄', 'Case records', '处理记录')],
    },
    {
      icon: 'user', title: t('eKYC 客戶核實平台', 'eKYC Platform', 'eKYC 客户核实平台'),
      desc: t('以數碼方式核實客戶身份，支援護照、身份證及公司文件。', 'Checks customer identity digitally, with support for passports, identity cards and company documents.', '以数码方式核实客户身份，支持护照、身份证及公司文件。'),
      points: [t('個人及公司客戶', 'Individuals and companies', '个人及公司客户'), t('文件收集', 'Document collection', '文件收集'), t('定期覆核提示', 'Periodic review reminders', '定期复核提示')],
    },
    {
      icon: 'search', title: t('制裁名單篩查', 'Sanctions Screening', '制裁名单筛查'),
      desc: t('按聯合國、OFAC、HMT 等名單篩查客戶及交易對手，標示需要跟進的配對。', 'Screens customers and counterparties against UN, OFAC, HMT and other lists, and flags matches for follow-up.', '按联合国、OFAC、HMT 等名单筛查客户及交易对手，标示需要跟进的配对。'),
      points: [t('開戶時篩查', 'Screening at onboarding', '开户时筛查'), t('名單更新後重新篩查', 'Rescreening when lists change', '名单更新后重新筛查'), t('配對處理記錄', 'Match decisions on record', '配对处理记录')],
    },
    {
      icon: 'chart', title: t('監管報告', 'Regulatory Reporting', '监管报告'),
      desc: t('由系統資料整理報告，減少人手抄寫及格式錯誤。遞交前由您的合規主任審核。', 'Builds reports from system data, which cuts down on retyping and formatting errors. Your compliance officer reviews them before submission.', '由系统资料整理报告，减少人手抄写及格式错误。递交前由您的合规主任审核。'),
      points: [t('可疑交易報告草擬', 'Draft suspicious transaction reports', '可疑交易报告草拟'), t('交易統計', 'Transaction summaries', '交易统计'), t('記錄匯出', 'Record exports', '记录导出')],
    },
  ];

  const benefits = [
    { title: t('減少人手錯誤', 'Fewer manual errors', '减少人手错误'), desc: t('資料輸入一次，用於審查、監控及報告。', 'Data is entered once, then used for checks, monitoring and reports.', '资料输入一次，用于审查、监控及报告。') },
    { title: t('節省重複工作', 'Less repeated work', '节省重复工作'), desc: t('系統處理例行篩查，團隊專注需要判斷的個案。', 'Routine screening runs in the system, so your team can focus on cases that need judgement.', '系统处理例行筛查，团队专注需要判断的个案。') },
    { title: t('記錄齊備', 'Records in one place', '记录齐备'), desc: t('客戶檔案及決定有跡可尋，監管機構查閱時更易提供。', 'Customer files and decisions can be traced, so they are easier to produce when a regulator asks.', '客户档案及决定有迹可循，监管机构查阅时更易提供。') },
  ];

  const steps = [
    { title: t('了解現況', 'Review your current process', '了解现况'), desc: t('檢視現有流程、客戶類型及交易量。', 'We look at your workflow, customer types and transaction volume.', '检视现有流程、客户类型及交易量。') },
    { title: t('建議方案', 'Recommend a set-up', '建议方案'), desc: t('按業務風險選擇功能，並提供報價。', 'We choose functions to fit your risks and give you a quotation.', '按业务风险选择功能，并提供报价。') },
    { title: t('設定及測試', 'Configure and test', '设定及测试'), desc: t('設定規則，以您的業務情境測試。', 'We set the rules and test them against your own scenarios.', '设定规则，以您的业务情境测试。') },
    { title: t('培訓及支援', 'Train and support', '培训及支援'), desc: t('培訓員工，並按法規變更調整設定。', 'We train your staff and adjust the settings when the rules change.', '培训员工，并按法规变更调整设定。') },
  ];

  return (
    <>
      <OrgJsonLd />
      <ServiceJsonLd
        name={t('AML系統及合規科技方案香港', 'AML System & RegTech Solutions Hong Kong', 'AML系统及合规科技方案香港')}
        description={t('AML系統、KYC平台及合規科技方案。', 'AML systems, KYC platforms and compliance technology for Hong Kong licensed institutions.', 'AML系统、KYC平台及合规科技方案。')}
        url="/tech"
      />
      <BreadcrumbJsonLd items={[
        { name: t('主頁', 'Home', '主页'), item: localeUrl('/', locale) },
        { name: t('合規科技', 'RegTech Solutions', '合规科技'), item: localeUrl('/tech', locale) },
      ]} />
      <SiteHeader locale={locale} waNumber={waNumber} />
      <main>
        <PageHero
          locale={locale}
          eyebrow="Sandbox RegTech"
          title={t('合規科技方案', 'Compliance Technology', '合规科技方案')}
          intro={t('為 MSO 及持牌機構設置 AML、KYC、制裁篩查及報告系統，並培訓團隊使用。', 'We set up AML, KYC, sanctions screening and reporting systems for MSOs and licensed firms, and train the team to use them.', '为 MSO 及持牌机构设置 AML、KYC、制裁筛查及报告系统，并培训团队使用。')}
          image="https://images.unsplash.com/photo-1507941097613-9f2157b69235?w=1600&q=80"
          waHref={waHref}
        />
        <section className="sg-section">
          <div className="sg-wrap">
            <SectionHead title={t('四項核心方案', 'Four core solutions', '四项核心方案')} intro={t('可以單獨採用，也可以一併設置。', 'Use one on its own, or set them up together.', '可以单独采用，也可以一并设置。')} />
            <div className="sg-grid sg-grid--2">
              {solutions.map(s => (
                <div key={s.title} className="sg-card">
                  <span className="sg-card__icon"><Icon name={s.icon} size={22} /></span>
                  <h3 className="sg-card__title">{s.title}</h3>
                  <p className="sg-card__desc">{s.desc}</p>
                  <ul className="sg-card__list">{s.points.map(x => <li key={x}>{x}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="sg-section sg-section--navy">
          <div className="sg-wrap">
            <SectionHead title={t('對日常工作的幫助', 'How it helps day to day', '对日常工作的帮助')} />
            <div className="sg-grid sg-grid--3">
              {benefits.map(b => <div key={b.title} className="sg-point"><h3>{b.title}</h3><p>{b.desc}</p></div>)}
            </div>
          </div>
        </section>
        <section className="sg-section">
          <div className="sg-wrap">
            <SectionHead title={t('設置流程', 'How set-up works', '设置流程')} />
            <ol className="sg-steps sg-steps--4">
              {steps.map((s, i) => <li key={s.title}><span className="sg-steps__num">{i + 1}</span><h3>{s.title}</h3><p>{s.desc}</p></li>)}
            </ol>
            <Lead>
              {t('系統須配合書面政策及人員安排。如需一併處理，請參考', 'A system works alongside written policies and trained people. For help with those, see ', '系统须配合书面政策及人员安排。如需一并处理，请参考')}
              <a href={localeHref(locale, '/compliance')} className="sg-link">{t('持續合規服務', 'our compliance services', '持续合规服务')}</a>{t('。', '.', '。')}
            </Lead>
          </div>
        </section>
        <EnquirySection locale={locale} sourcePage="tech" waNumber={waNumber} />
      </main>
      <SiteFooter locale={locale} waNumber={waNumber} />
    </>
  );
}
