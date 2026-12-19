export const dynamic = 'force-dynamic';
import type { Metadata } from 'next';
import { getWhatsappNumber, getPageFaqsBySubTab } from '@/lib/cached';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import SubTabNav from '@/components/SubTabNav';
import { OrgJsonLd, ServiceJsonLd, BreadcrumbJsonLd, FaqPageJsonLd } from '@/components/JsonLd';
import { hreflang, localeUrl, openGraphMeta } from '@/lib/seo';
import { getSeoMeta } from '@/lib/getSeoMeta';
import {
  ClientTypeBox, EnquirySection, FaqBlock, GroupTitle, Lead, OverviewCard, PageHero, ProcessBar, SectionHead, SvcItem, WaCta,
  localeHref, tri, waLink, type Locale,
} from '@/components/ServiceUI';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const lk = locale === 'en' ? 'en' : locale === 'zh-Hans' ? 'sc' : 'tc';
  const { title, description, keywords } = await getSeoMeta('compliance', lk, {
    title: tri(locale, '外判合規主任及AML合規支援香港', 'Outsourced Compliance Officer & AML Support HK', '外判合规主任及AML合规支援香港'),
    description: tri(locale,
      '為香港MSO、SFC持牌機構及保險中介人提供外判合規主任支援、內部監控檢視、監管巡查準備、CPT員工培訓及ESG顧問服務。',
      'Outsourced compliance officer support, controls reviews, inspection readiness, CPT staff training and ESG advisory for MSOs and SFC-licensed firms in Hong Kong.',
      '为香港MSO、SFC持牌机构及保险中介人提供外判合规主任支援、内部监控检视、监管巡查准备、CPT员工培训及ESG顾问服务。'),
    keywords: ['AML合規', '持續合規', '外判合規', 'MLRO', 'ESG顧問', 'CPT培訓', '監管巡查', '外判合規主任', 'AML compliance Hong Kong', 'outsourced compliance officer Hong Kong', 'MLRO services', 'inspection readiness', 'CPT training Hong Kong', 'ESG compliance'],
  });
  return {
    title,
    description,
    keywords,
    alternates: hreflang('/compliance', locale),
    openGraph: openGraphMeta(title, description, '/compliance', locale),
    twitter: { card: 'summary_large_image', title, description },
  };
}

const TAB_KEYS = ['overview', 'ongoing', 'readiness', 'training'];

export default async function CompliancePage({ params, searchParams }: {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  const { locale } = await params;
  const { tab } = await searchParams;
  const t = (tc: string, en: string, sc: string) => tri(locale, tc, en, sc);
  // Links saved before the tab was renamed still land on the right content.
  const requested = tab === 'audit' ? 'readiness' : tab;
  const activeTab = requested && TAB_KEYS.includes(requested) ? requested : 'overview';

  const lk = locale === 'en' ? 'en' : locale === 'zh-Hans' ? 'sc' : 'tc';
  const [waNumber, dbFaqs] = await Promise.all([getWhatsappNumber(), getPageFaqsBySubTab('compliance')]);
  const waHref = waLink(waNumber, t('Hi，我想查詢合規服務', 'Hi, I would like to ask about compliance services', 'Hi，我想咨询合规服务'));

  const faqsBySubTab: Record<string, { question: string; answer: string }[]> = {};
  for (const f of dbFaqs) {
    const q = f.question as Record<string, string>;
    const a = f.answer as Record<string, string>;
    (faqsBySubTab[f.subTab || 'overview'] ??= []).push({ question: q[lk] || q.tc, answer: a[lk] || a.tc });
  }
  const allFaqs = Object.values(faqsBySubTab).flat();

  const tabs = [
    { key: 'overview', label: t('概覽', 'Overview', '概览') },
    { key: 'ongoing', label: t('持續合規', 'Ongoing Compliance', '持续合规') },
    { key: 'readiness', label: t('監管巡查準備', 'Inspection Readiness', '监管巡查准备') },
    { key: 'training', label: t('培訓及ESG', 'Training & ESG', '培训及ESG') },
  ];

  const clientTypes = [
    t('SFC 持牌法團', 'SFC-licensed corporations', 'SFC 持牌法团'),
    t('MSO 持牌人', 'MSO licensees', 'MSO 持牌人'),
    t('保險中介公司', 'Insurance intermediaries', '保险中介公司'),
    t('放債人持牌人', 'Licensed money lenders', '持牌放债人'),
    t('虛擬資產服務商', 'Virtual asset service providers', '虚拟资产服务商'),
  ];

  return (
    <>
      <OrgJsonLd />
      <ServiceJsonLd
        name={t('外判合規主任及AML合規支援香港', 'Outsourced Compliance Officer & AML Support Hong Kong', '外判合规主任及AML合规支援香港')}
        description={t('外判合規主任、內部監控檢視、監管巡查準備、培訓及ESG顧問服務。', 'Outsourced compliance officer, controls reviews, inspection readiness, training and ESG advisory for Hong Kong licensed institutions.', '外判合规主任、内部监控检视、监管巡查准备、培训及ESG顾问服务。')}
        url="/compliance"
      />
      <BreadcrumbJsonLd items={[
        { name: t('主頁', 'Home', '主页'), item: localeUrl('/', locale) },
        { name: t('AML及持續合規', 'AML & Ongoing Compliance', 'AML及持续合规'), item: localeUrl('/compliance', locale) },
      ]} />
      <FaqPageJsonLd faqs={allFaqs} />
      <SiteHeader locale={locale} waNumber={waNumber} />
      <main>
        <PageHero
          locale={locale}
          eyebrow="Sandbox Compliance"
          title={t('持續合規服務', 'Ongoing Compliance Services', '持续合规服务')}
          intro={t(
            '取得牌照只是開始。我們協助持牌機構維持政策、監控、培訓及記錄，並為監管機構的巡查做好準備，讓您專注業務。',
            'Getting licensed is only the start. We help licensed firms keep their policies, monitoring, training and records in order, and prepare for regulatory inspections, so you can run the business.',
            '取得牌照只是开始。我们协助持牌机构维持政策、监控、培训及记录，并为监管机构的巡查做好准备，让您专注业务。')}
          image="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=80"
          waHref={waHref}
        />
        <SubTabNav tabs={tabs} activeTab={activeTab} />

        {activeTab === 'overview' && (
          <>
            <section className="sg-section">
              <div className="sg-wrap">
                <SectionHead
                  title={t('三項合規支援', 'Three ways we support you', '三项合规支援')}
                  intro={t('可單獨選用，也可按牌照類別及業務規模組合。', 'Use one on its own, or combine them to suit your licence and the size of your business.', '可单独选用，也可按牌照类别及业务规模组合。')}
                />
                <div className="sg-grid">
                  <OverviewCard href="?tab=ongoing" locale={locale} icon="shield" enTitle="Ongoing compliance"
                    title={t('外判合規主任', 'Outsourced Compliance Officer', '外判合规主任')}
                    desc={t('中小型持牌機構毋須聘用全職合規人員，也能獲得定期的專業合規支援。', 'Regular, professional compliance support for small and mid-size licensed firms without a full-time hire.', '中小型持牌机构无需聘用全职合规人员，也能获得定期的专业合规支援。')} />
                  <OverviewCard href="?tab=readiness" locale={locale} icon="search" enTitle="Inspection readiness"
                    title={t('監管巡查準備', 'Inspection Readiness', '监管巡查准备')}
                    desc={t('檢視內部監控、更新合規文件，並在巡查前後提供支援。', 'Controls reviews, updated compliance documents, and support before and after a regulatory visit.', '检视内部监控、更新合规文件，并在巡查前后提供支援。')} />
                  <OverviewCard href="?tab=training" locale={locale} icon="book" enTitle="Training & ESG"
                    title={t('CPT 及 ESG 顧問', 'CPT & ESG Advisory', 'CPT 及 ESG 顾问')}
                    desc={t('為持牌機構員工安排持續培訓，並就 ESG 合規提供意見。', 'Continuing training for staff of licensed firms, and advice on ESG compliance.', '为持牌机构员工安排持续培训，并就 ESG 合规提供意见。')} />
                </div>
              </div>
            </section>
            <section className="sg-section sg-section--tint">
              <div className="sg-wrap sg-grid">
                <ClientTypeBox title={t('服務客戶類型', 'Who we work with', '服务客户类型')} items={clientTypes} />
                <ClientTypeBox title={t('常見需要支援的情況', 'When firms usually call us', '常见需要支援的情况')} items={[
                  t('合規人員離職或未能即時聘請', 'A compliance hire has left or is taking time to fill', '合规人员离职或未能即时聘请'),
                  t('政策文件多年未更新', 'Policies have not been updated for some time', '政策文件多年未更新'),
                  t('收到監管機構的查詢或巡查通知', 'You received a regulator\'s enquiry or visit notice', '收到监管机构的查询或巡查通知'),
                  t('新增服務、地點或管理人員', 'You are adding a service, location or key person', '新增服务、地点或管理人员'),
                ]} />
              </div>
            </section>
          </>
        )}

        {activeTab === 'ongoing' && (
          <div className="sg-wrap sg-tab">
            <div>
              <Lead>{t(
                '外判合規服務讓中小型持牌機構按月獲得合規支援，毋須增加全職人手。顧問團隊由前金融機構合規人員組成。',
                'Our outsourced service gives small and mid-size licensed firms monthly compliance support without adding headcount. The advisory team is made up of former financial-institution compliance staff.',
                '外判合规服务让中小型持牌机构按月获得合规支援，无需增加全职人手。顾问团队由前金融机构合规人员组成。')}</Lead>
              <GroupTitle>{t('合規服務', 'Compliance services', '合规服务')}</GroupTitle>
              <SvcItem icon="building" title={t('持牌法團持續合規服務', 'SFC-Licensed Corporation Support', '持牌法团持续合规服务')} enSub="Licensed Corporation Compliance (SFC)"
                desc={t('為 SFC 持牌法團提供每月合規支援，包括 AML/CFT 監控、監管申報及政策維護。月費按需要報價。', 'Monthly support for SFC-licensed corporations, including AML/CFT monitoring, regulatory filings and policy maintenance. Monthly fee quoted to your needs.', '为 SFC 持牌法团提供每月合规支援，包括 AML/CFT 监控、监管申报及政策维护。月费按需要报价。')} />
              <SvcItem icon="transfer" title={t('MSO 合規支援服務', 'MSO Compliance Support', 'MSO 合规支援服务')} enSub="MSO Compliance Support"
                desc={t('為金錢服務經營者提供交易監控、可疑交易報告，以及向香港海關作出的牌照申報支援。月費按需要報價。', 'Support for Money Service Operators with transaction monitoring, suspicious transaction reports, and licence filings to Hong Kong Customs (C&ED). Monthly fee quoted to your needs.', '为金钱服务经营者提供交易监控、可疑交易报告，以及向香港海关作出的牌照申报支援。月费按需要报价。')} />
              <SvcItem icon="users" title={t('保險中介人合規服務', 'Insurance Intermediary Compliance', '保险中介人合规服务')} enSub="Insurance Intermediary Compliance (IA)"
                desc={t('為受保險業監管局監管的保險代理及經紀提供持續合規服務，包括 CPD 追蹤及政策檢視。月費按需要報價。', 'Ongoing support for insurance agents and brokers regulated by the Insurance Authority, including CPD tracking and policy reviews. Monthly fee quoted to your needs.', '为受保险业监管局监管的保险代理及经纪提供持续合规服务，包括 CPD 追踪及政策检视。月费按需要报价。')} />
            </div>
            <div className="sg-side">
              <WaCta locale={locale} href={waHref} label={t('WhatsApp 查詢合規服務', 'WhatsApp us about compliance', 'WhatsApp 咨询合规服务')} />
              <ClientTypeBox title={t('服務對象', 'Who we serve', '服务对象')} items={clientTypes} />
              <ProcessBar locale={locale} steps={[
                t('初步評估', 'Initial assessment', '初步评估'), t('制定合規計劃', 'Compliance plan', '制定合规计划'),
                t('每月執行', 'Monthly work', '每月执行'), t('定期匯報', 'Regular reporting', '定期汇报'), t('年度檢視', 'Annual review', '年度检视'),
              ]} />
              <FaqBlock locale={locale} faqs={faqsBySubTab['ongoing']} />
            </div>
          </div>
        )}

        {activeTab === 'readiness' && (
          <div className="sg-wrap sg-tab">
            <div>
              <Lead>{t(
                'AML/CFT 措施是否真正執行，是監管機構巡查的重點。我們協助您在巡查前檢視內部監控、補齊文件，並在巡查期間及之後提供支援。',
                'Regulators look at whether your AML/CFT measures work in practice. We help you review controls and complete documents before a visit, and support you during and after it.',
                'AML/CFT 措施是否真正执行，是监管机构巡查的重点。我们协助您在巡查前检视内部监控、补齐文件，并在巡查期间及之后提供支援。')}</Lead>
              <GroupTitle>{t('服務內容', 'What we do', '服务内容')}</GroupTitle>
              <SvcItem icon="search" title={t('內部監控檢視', 'Internal Controls Review', '内部监控检视')} enSub="Internal Controls Review"
                desc={t('檢視交易監控、客戶接納及風險管理程序的運作，列出不足之處及改善建議。', 'We look at how transaction monitoring, client onboarding and risk management work day to day, then list the gaps and recommended fixes.', '检视交易监控、客户接纳及风险管理程序的运作，列出不足之处及改善建议。')} />
              <SvcItem icon="doc" title={t('合規文件定制', 'Compliance Documents', '合规文件定制')} enSub="Compliance Documentation"
                desc={t('按您的業務模式及監管責任，撰寫或更新 AML/CFT 政策、程序及合規手冊。', 'AML/CFT policies, procedures and compliance manuals written or updated for your business model and regulatory duties.', '按您的业务模式及监管责任，撰写或更新 AML/CFT 政策、程序及合规手册。')} />
              <SvcItem icon="shield" title={t('監管巡查支援', 'Regulatory Inspection Support', '监管巡查支援')} enSub="Regulatory Inspection Support"
                desc={t('協助整理文件、準備答問，並跟進監管機構在巡查後提出的事項。可到場或遙距支援。', 'Help with preparing files, practising questions and following up on points raised after the visit. Available on site or remotely.', '协助整理文件、准备答问，并跟进监管机构在巡查后提出的事项。可到场或远程支援。')} />
            </div>
            <div className="sg-side">
              <WaCta locale={locale} href={waLink(waNumber, t('Hi，我想查詢監管巡查準備服務', 'Hi, I would like to ask about inspection readiness', 'Hi，我想咨询监管巡查准备服务'))} label={t('WhatsApp 查詢巡查準備', 'WhatsApp us about readiness', 'WhatsApp 咨询巡查准备')} />
              <ClientTypeBox title={t('檢視範圍', 'Areas we look at', '检视范围')} items={[
                t('AML/CFT 政策及程序', 'AML/CFT policies and procedures', 'AML/CFT 政策及程序'), t('交易監控', 'Transaction monitoring', '交易监控'),
                t('客戶盡職審查', 'Customer due diligence', '客户尽职审查'), t('制裁名單篩查', 'Sanctions screening', '制裁名单筛查'),
                t('可疑交易報告', 'Suspicious transaction reporting', '可疑交易报告'),
              ]} />
              <ProcessBar locale={locale} steps={[
                t('界定範圍', 'Agree the scope', '界定范围'), t('審閱文件', 'Read the documents', '审阅文件'), t('檢視實際運作', 'Check day-to-day practice', '检视实际运作'),
                t('列出改善事項', 'List improvements', '列出改善事项'), t('跟進執行', 'Follow through', '跟进执行'),
              ]} />
              <FaqBlock locale={locale} faqs={faqsBySubTab['readiness']} />
            </div>
          </div>
        )}

        {activeTab === 'training' && (
          <div className="sg-wrap sg-tab">
            <div>
              <Lead>{t(
                '持牌機構須確保員工持續接受培訓並保存記錄。我們安排切合業務的培訓內容，並就 ESG 合規提供意見。',
                'Licensed firms are expected to keep staff trained and to keep records of that training. We arrange sessions that fit your business, and advise on ESG compliance.',
                '持牌机构须确保员工持续接受培训并保存记录。我们安排切合业务的培训内容，并就 ESG 合规提供意见。')}</Lead>
              <GroupTitle>{t('培訓及顧問服務', 'Training and advisory', '培训及顾问服务')}</GroupTitle>
              <SvcItem icon="book" title={t('持續專業培訓（CPT）', 'Continuing Professional Training (CPT)', '持续专业培训（CPT）')} enSub="Continuing Professional Training"
                desc={t('涵蓋 AML/CFT、監管更新、產品知識及合規實務。可線上或面授，並協助保存培訓記錄。', 'Sessions on AML/CFT, regulatory updates, product knowledge and compliance practice. Online or in person, with training records kept for you.', '涵盖 AML/CFT、监管更新、产品知识及合规实务。可线上或面授，并协助保存培训记录。')} />
              <a href={localeHref(locale, '/compliance/cpt-marketplace')} className="sg-btn sg-btn--line" style={{ margin: '4px 0 18px' }}>{t('瀏覽 CPT 課程', 'Browse CPT courses', '浏览 CPT 课程')} →</a>
              <SvcItem icon="globe" title={t('ESG 顧問服務', 'ESG Advisory', 'ESG 顾问服务')} enSub="ESG Advisory"
                desc={t('就 SFC 對基金經理管理氣候相關風險及披露的要求，以及可持續金融實務提供意見。', 'Advice on the SFC\'s requirements for fund managers on climate-related risk and disclosure, and on sustainable finance practice.', '就 SFC 对基金经理管理气候相关风险及披露的要求，以及可持续金融实务提供意见。')} />
            </div>
            <div className="sg-side">
              <WaCta locale={locale} href={waLink(waNumber, t('Hi，我想查詢培訓服務', 'Hi, I would like to ask about training', 'Hi，我想咨询培训服务'))} label={t('WhatsApp 查詢培訓', 'WhatsApp us about training', 'WhatsApp 咨询培训')} />
              <ClientTypeBox title={t('培訓安排', 'Training options', '培训安排')} items={[
                t('線上或面授', 'Online or in person', '线上或面授'), t('小組或個人', 'Group or individual', '小组或个人'),
                t('按牌照類別設計內容', 'Content matched to your licence type', '按牌照类别设计内容'), t('保存培訓記錄', 'Training records kept', '保存培训记录'),
              ]} />
              <ProcessBar locale={locale} steps={[
                t('了解培訓需要', 'Understand your needs', '了解培训需要'), t('設計課程', 'Design the programme', '设计课程'), t('進行培訓', 'Deliver the training', '进行培训'),
                t('保存記錄', 'Keep the records', '保存记录'), t('年度檢視', 'Annual review', '年度检视'),
              ]} />
              <FaqBlock locale={locale} faqs={faqsBySubTab['training']} />
            </div>
          </div>
        )}

        <EnquirySection locale={locale} sourcePage="compliance" waNumber={waNumber} />
      </main>
      <SiteFooter locale={locale} waNumber={waNumber} />
    </>
  );
}
