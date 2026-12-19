export const dynamic = 'force-dynamic';
import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import SubTabNav from '@/components/SubTabNav';
import { OrgJsonLd, ServiceJsonLd, BreadcrumbJsonLd, FaqPageJsonLd } from '@/components/JsonLd';
import { hreflang, localeUrl, openGraphMeta } from '@/lib/seo';
import { getSeoMeta } from '@/lib/getSeoMeta';
import { getWhatsappNumber, getPageFaqs } from '@/lib/cached';

import {
  ClientTypeBox, EnquirySection, FaqBlock, GroupTitle, Lead, OverviewCard, PageHero, ProcessBar, SectionHead, SvcItem, WaCta,
  localeHref, tri, waLink, type IconName, type Locale,
} from '@/components/ServiceUI';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';
  const isSc = locale === 'zh-Hans';
  const lk = isEn ? 'en' : isSc ? 'sc' : 'tc';
  const { title, description, keywords } = await getSeoMeta('mso', lk, {
    title: isEn ? 'MSO Licence Application Hong Kong' : isSc ? 'MSO牌照申请香港' : 'MSO牌照申請香港',
    description: isEn
      ? 'Hong Kong MSO licence support: new applications, renewals, transfers and AML/CFT systems. Documents and Customs liaison; Customs decides approval.'
      : isSc
      ? '提供香港MSO（金钱服务经营者）牌照申请、续期及相关变更支持，包括文件准备、海关联络及AML/CFT系统设置。审批由香港海关决定。'
      : '提供香港MSO（金錢服務經營者）牌照申請、續期及相關變更支援，包括文件準備、海關聯絡及AML/CFT系統設置。審批由香港海關決定。',
    keywords: ['MSO牌照', '金錢服務經營者', 'MSO申請', 'AML合規系統', '匯款牌照', '海關MSO', 'MSO牌照費用', 'MSO licensing Hong Kong', 'money service operator Hong Kong', 'MSO application', 'AMLO compliance', 'customs MSO licence'],
  });
  return {
    title,
    description,
    keywords,
    alternates: hreflang('/mso', locale),
    openGraph: openGraphMeta(title, description, '/mso', locale),
    twitter: { card: 'summary_large_image', title, description },
  };
}

type Text = [tc: string, en: string, sc: string];
type Service = { icon: IconName; title: Text; sub: string; desc: Text };

const TABS: { key: string; label: Text }[] = [
  { key: 'overview', label: ['服務概覽', 'Overview', '服务概览'] },
  { key: 'new-application', label: ['新牌申請', 'New Application', '新牌申请'] },
  { key: 'renewal', label: ['牌照續期', 'Renewal', '牌照续期'] },
  { key: 'transfer', label: ['收購及轉讓', 'Acquisition', '收购及转让'] },
  { key: 'system', label: ['AML 系統', 'AML System', 'AML 系统'] },
];

const CONTENT: Record<string, { wa: Text; lead: Text; heading: Text; services: Service[]; clients: Text[]; steps: Text[] }> = {
  'new-application': {
    wa: ['Hi，我想查詢MSO新牌照申請', 'Hi, I would like to ask about a new MSO licence', 'Hi，我想咨询MSO新牌照申请'],
    lead: [
      '申請新 MSO 牌照須向香港海關遞交表格 1，連同 AML/CFT 政策、業務計劃及關鍵人員的適當人選資料。我們協助準備文件及回覆海關查詢，審批由海關決定。',
      'A new MSO application means submitting Form 1 to Hong Kong Customs (C&ED) with AML/CFT policies, a business plan and fit-and-proper information on key people. We help prepare the documents and answer Customs\' questions. Customs makes the decision.',
      '申请新 MSO 牌照须向香港海关递交表格 1，连同 AML/CFT 政策、业务计划及关键人员的适当人选资料。我们协助准备文件及回复海关查询，审批由海关决定。'],
    heading: ['服務範疇', 'What is included', '服务范畴'],
    services: [
      { icon: 'doc', sub: 'Document preparation', title: ['申請文件準備', 'Application Documents', '申请文件准备'], desc: ['整理全套申請文件，包括公司架構圖、業務流程、股東資料及董事履歷。', 'The full application set, including the structure chart, business flow, shareholder details and directors\' CVs.', '整理全套申请文件，包括公司架构图、业务流程、股东资料及董事履历。'] },
      { icon: 'shield', sub: 'AML/CFT policy', title: ['AML/CFT 政策撰寫', 'AML/CFT Policy', 'AML/CFT 政策撰写'], desc: ['撰寫切合業務的反洗錢及反恐融資政策，涵蓋 KYC、交易監控及可疑交易報告。', 'A policy written for your business, covering KYC, transaction monitoring and suspicious transaction reports.', '撰写切合业务的反洗钱及反恐融资政策，涵盖 KYC、交易监控及可疑交易报告。'] },
      { icon: 'user', sub: 'Fit and proper', title: ['適當人選資料準備', 'Fit-and-Proper Information', '适当人选资料准备'], desc: ['協助董事、最終擁有人及負責人員準備表格及證明文件，並為面談作準備。', 'Helping directors, ultimate owners and key staff with their forms and evidence, and preparing them for interview.', '协助董事、最终拥有人及负责人员准备表格及证明文件，并为面谈作准备。'] },
      { icon: 'chart', sub: 'Business plan', title: ['業務計劃書', 'Business Plan', '业务计划书'], desc: ['說明目標客戶、服務地區、收費及風險管理安排。', 'Setting out your target customers, service areas, pricing and risk controls.', '说明目标客户、服务地区、收费及风险管理安排。'] },
      { icon: 'chat', sub: 'Customs liaison', title: ['海關跟進', 'Customs Follow-up', '海关跟进'], desc: ['跟進申請進度，並協助您回覆海關的補充要求。', 'Tracking the application and helping you answer requests for more information.', '跟进申请进度，并协助您回复海关的补充要求。'] },
    ],
    clients: [['初創匯款公司', 'New remittance companies', '初创汇款公司'], ['現有業務擴展', 'Existing businesses adding money services', '现有业务扩展'], ['進入香港的海外公司', 'Overseas companies entering Hong Kong', '进入香港的海外公司'], ['金融科技公司', 'Fintech companies', '金融科技公司']],
    steps: [['初步評估', 'First assessment', '初步评估'], ['準備文件', 'Prepare documents', '准备文件'], ['遞交申請', 'Submit the application', '递交申请'], ['跟進海關查詢', 'Follow up with Customs', '跟进海关查询'], ['海關作出決定', 'Customs decision', '海关作出决定']],
  },
  renewal: {
    wa: ['Hi，我想查詢MSO牌照續期服務', 'Hi, I would like to ask about MSO licence renewal', 'Hi，我想咨询MSO牌照续期服务'],
    lead: [
      'MSO 牌照有效期為 2 年。持牌人應於牌照屆滿前不少於 45 日申請續期，我們建議提前約 3 個月準備。牌照失效後須停止經營金錢服務。',
      'An MSO licence lasts 2 years. You should apply for renewal no later than 45 days before it expires, and we suggest starting about 3 months ahead. Once a licence lapses, the money service must stop.',
      'MSO 牌照有效期为 2 年。持牌人应于牌照届满前不少于 45 日申请续期，我们建议提前约 3 个月准备。牌照失效后须停止经营金钱服务。'],
    heading: ['續期服務', 'Renewal services', '续期服务'],
    services: [
      { icon: 'calendar', sub: 'Renewal timetable', title: ['續期時間表', 'Renewal Timetable', '续期时间表'], desc: ['按到期日訂立準備時間表，列出每個階段需要的文件。', 'A timetable built back from your expiry date, showing what is needed at each stage.', '按到期日订立准备时间表，列出每个阶段需要的文件。'] },
      { icon: 'shield', sub: 'Compliance update', title: ['合規文件更新', 'Compliance Update', '合规文件更新'], desc: ['檢視並更新 AML/CFT 政策、風險評估及客戶盡職審查程序。', 'Reviewing and updating your AML/CFT policy, risk assessment and customer due diligence procedures.', '检视并更新 AML/CFT 政策、风险评估及客户尽职审查程序。'] },
      { icon: 'doc', sub: 'Renewal application', title: ['續期申請', 'Renewal Application', '续期申请'], desc: ['準備續期表格及所需文件，並跟進海關的查詢。', 'Preparing the renewal form and supporting documents, and following up on Customs\' questions.', '准备续期表格及所需文件，并跟进海关的查询。'] },
      { icon: 'refresh', sub: 'Business changes', title: ['業務變更申報', 'Business Changes', '业务变更申报'], desc: ['如地址、服務或董事有變更，一併處理所需的通知或批准。', 'If your address, services or directors have changed, we handle the notices or approvals needed.', '如地址、服务或董事有变更，一并处理所需的通知或批准。'] },
    ],
    clients: [['現有 MSO 持牌人', 'Current MSO licensees', '现有 MSO 持牌人'], ['牌照將於數月內到期', 'Licences expiring in the coming months', '牌照将于数月内到期'], ['業務或人員有變更', 'Firms with changes to business or people', '业务或人员有变更']],
    steps: [['提前 3 個月準備', 'Start 3 months ahead', '提前 3 个月准备'], ['更新合規文件', 'Update compliance documents', '更新合规文件'], ['遞交續期申請', 'Submit the renewal', '递交续期申请'], ['跟進海關查詢', 'Follow up with Customs', '跟进海关查询'], ['海關作出決定', 'Customs decision', '海关作出决定']],
  },
  transfer: {
    wa: ['Hi，我想查詢MSO收購服務', 'Hi, I would like to ask about buying an MSO company', 'Hi，我想咨询MSO收购服务'],
    lead: [
      '除申請新牌外，也可收購已持牌的公司。買方須先完成盡職調查；新增董事、合夥人或最終擁有人前，須先取得香港海關批准。',
      'Buying a company that already holds a licence is an alternative to a new application. The buyer should complete due diligence first, and Customs must approve new directors, partners or ultimate owners before they join.',
      '除申请新牌外，也可收购已持牌的公司。买方须先完成尽职调查；新增董事、合伙人或最终拥有人前，须先取得香港海关批准。'],
    heading: ['收購及轉讓服務', 'Acquisition services', '收购及转让服务'],
    services: [
      { icon: 'search', sub: 'Due diligence', title: ['目標公司盡職調查', 'Due Diligence', '目标公司尽职调查'], desc: ['檢視目標公司的合規記錄、牌照狀況、業務歷史及潛在風險。', 'Looking at the target\'s compliance record, licence status, business history and possible risks.', '检视目标公司的合规记录、牌照状况、业务历史及潜在风险。'] },
      { icon: 'doc', sub: 'Sale and purchase agreement', title: ['買賣協議協調', 'Sale Agreement Coordination', '买卖协议协调'], desc: ['與您的律師協調買賣協議，確保條款配合海關批准的安排。', 'Working with your solicitor so the agreement fits the Customs approval process.', '与您的律师协调买卖协议，确保条款配合海关批准的安排。'] },
      { icon: 'briefcase', sub: 'Customs approval', title: ['海關批准申請', 'Customs Approval', '海关批准申请'], desc: ['為新董事及最終擁有人準備申請及適當人選資料。', 'Preparing the application and fit-and-proper information for new directors and ultimate owners.', '为新董事及最终拥有人准备申请及适当人选资料。'] },
      { icon: 'refresh', sub: 'After completion', title: ['收購後合規更新', 'Compliance After Completion', '收购后合规更新'], desc: ['協助新東主更新 AML 政策、安排合規人員及員工培訓。', 'Helping the new owner update the AML policy, arrange compliance staff and train the team.', '协助新东主更新 AML 政策、安排合规人员及员工培训。'] },
    ],
    clients: [['計劃收購 MSO 的買方', 'Buyers looking for an MSO company', '计划收购 MSO 的买方'], ['計劃出售公司的持牌人', 'Licensees planning to sell', '计划出售公司的持牌人'], ['集團重組', 'Groups restructuring', '集团重组']],
    steps: [['盡職調查', 'Due diligence', '尽职调查'], ['商議買賣協議', 'Agree the sale terms', '商议买卖协议'], ['向海關申請批准', 'Apply for Customs approval', '向海关申请批准'], ['海關作出決定', 'Customs decision', '海关作出决定'], ['完成交易及更新文件', 'Complete and update documents', '完成交易及更新文件']],
  },
  system: {
    wa: ['Hi，我想查詢AML合規系統', 'Hi, I would like to ask about AML systems', 'Hi，我想咨询AML合规系统'],
    lead: [
      'MSO 持牌人須設有有效的 AML/CFT 措施，包括客戶盡職審查、交易監控及制裁篩查。我們按您的規模配置系統，並培訓員工使用。',
      'MSO licensees must have effective AML/CFT measures, including customer due diligence, transaction monitoring and sanctions screening. We set up a system to suit your size and train your staff to use it.',
      'MSO 持牌人须设有有效的 AML/CFT 措施，包括客户尽职审查、交易监控及制裁筛查。我们按您的规模配置系统，并培训员工使用。'],
    heading: ['AML 系統服務', 'AML system services', 'AML 系统服务'],
    services: [
      { icon: 'cpu', sub: 'AML system set-up', title: ['AML 系統設置', 'AML System Set-up', 'AML 系统设置'], desc: ['涵蓋客戶身份核實（eKYC）、交易監控及可疑交易記錄。', 'Covering customer identity checks (eKYC), transaction monitoring and suspicious transaction records.', '涵盖客户身份核实（eKYC）、交易监控及可疑交易记录。'] },
      { icon: 'search', sub: 'Sanctions screening', title: ['制裁名單篩查', 'Sanctions Screening', '制裁名单筛查'], desc: ['按聯合國、OFAC 等制裁名單篩查客戶及交易。', 'Screening customers and transactions against UN, OFAC and other sanctions lists.', '按联合国、OFAC 等制裁名单筛查客户及交易。'] },
      { icon: 'chart', sub: 'Transaction monitoring', title: ['交易監控規則', 'Transaction Monitoring Rules', '交易监控规则'], desc: ['按您的業務風險設定監控條件及處理程序。', 'Setting the triggers and follow-up steps to match your business risks.', '按您的业务风险设定监控条件及处理程序。'] },
      { icon: 'book', sub: 'Staff training', title: ['員工 AML 培訓', 'Staff AML Training', '员工 AML 培训'], desc: ['面授或線上培訓及測驗，並保存培訓記錄。', 'Classroom or online training with a test, and records kept on file.', '面授或线上培训及测验，并保存培训记录。'] },
    ],
    clients: [['MSO 持牌人', 'MSO licensees', 'MSO 持牌人'], ['準備申請 MSO 的公司', 'Companies preparing to apply', '准备申请 MSO 的公司'], ['匯款業務公司', 'Remittance businesses', '汇款业务公司']],
    steps: [['了解需要', 'Understand your needs', '了解需要'], ['系統設置', 'Set up the system', '系统设置'], ['員工培訓', 'Train staff', '员工培训'], ['測試', 'Test', '测试'], ['持續支援', 'Ongoing support', '持续支援']],
  },
};

const REQUIREMENTS: { title: Text; items: Text[] }[] = [
  { title: ['經營者及地址', 'Applicant and premises', '经营者及地址'], items: [['個人、合夥或公司均可申請', 'Individuals, partnerships and companies can apply', '个人、合伙或公司均可申请'], ['須有合適的香港營業地點', 'Suitable business premises in Hong Kong', '须有合适的香港营业地点'], ['每個營業地點須列於牌照', 'Every premises must be listed on the licence', '每个营业地点须列于牌照'], ['持牌前不得經營金錢服務', 'No money service before the licence is granted', '持牌前不得经营金钱服务']] },
  { title: ['人員', 'People', '人员'], items: [['合規主任及洗錢報告主任', 'Compliance Officer and MLRO', '合规主任及洗钱报告主任'], ['董事及最終擁有人為適當人選', 'Fit-and-proper directors and ultimate owners', '董事及最终拥有人为适当人选'], ['相關業務知識及經驗', 'Relevant knowledge and experience', '相关业务知识及经验']] },
  { title: ['系統', 'Systems', '系统'], items: [['客戶盡職審查', 'Customer due diligence', '客户尽职审查'], ['交易監控', 'Transaction monitoring', '交易监控'], ['制裁名單篩查', 'Sanctions screening', '制裁名单筛查'], ['可疑交易報告機制', 'Suspicious transaction reporting', '可疑交易报告机制']] },
  { title: ['政策文件', 'Policy documents', '政策文件'], items: [['AML/CFT 政策手冊', 'AML/CFT policy manual', 'AML/CFT 政策手册'], ['客戶盡職審查程序', 'Customer due diligence procedures', '客户尽职审查程序'], ['記錄保存政策', 'Record-keeping policy', '记录保存政策'], ['員工培訓計劃', 'Staff training plan', '员工培训计划']] },
];

const FAQ_FALLBACK: Record<string, { q: Text; a: Text }[]> = {
  'new-application': [
    { q: ['申請期間可以開始營業嗎？', 'Can I start business while the application is in progress?', '申请期间可以开始营业吗？'], a: ['不可以。未取得牌照而經營貨幣兌換或匯款服務屬違法。', 'No. Running a money changing or remittance service without a licence is an offence.', '不可以。未取得牌照而经营货币兑换或汇款服务属违法。'] },
    { q: ['MSO 牌照有最低股本要求嗎？', 'Is there a minimum capital requirement?', 'MSO 牌照有最低股本要求吗？'], a: ['《打擊洗錢條例》並無訂明 MSO 牌照的最低實繳股本。實際所需資金應按業務規模評估。', 'The AMLO does not set a minimum paid-up capital for an MSO licence. The funds you need depend on the size of your business.', '《打击洗钱条例》并无订明 MSO 牌照的最低实缴股本。实际所需资金应按业务规模评估。'] },
  ],
  renewal: [
    { q: ['MSO 牌照何時須要續期？', 'When should I renew?', 'MSO 牌照何时须要续期？'], a: ['牌照有效期為兩年。應於屆滿前不少於 45 日申請續期，建議提前約 3 個月準備。', 'The licence lasts two years. Apply no later than 45 days before expiry. We suggest starting about 3 months ahead.', '牌照有效期为两年。应于届满前不少于 45 日申请续期，建议提前约 3 个月准备。'] },
    { q: ['牌照過期後仍可續期嗎？', 'Can I renew after the licence has expired?', '牌照过期后仍可续期吗？'], a: ['不可以。牌照到期後即告失效，須停止營業並重新申請。', 'No. An expired licence is no longer valid. You must stop the service and make a new application.', '不可以。牌照到期后即告失效，须停止营业并重新申请。'] },
  ],
};

export default async function MsoPage({ params, searchParams }: {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  const { locale } = await params;
  const { tab } = await searchParams;
  const t = (tc: string, en: string, sc: string) => tri(locale, tc, en, sc);
  const tx = (text: Text) => tri(locale, ...text);
  const lk = locale === 'en' ? 'en' : locale === 'zh-Hans' ? 'sc' : 'tc';
  const activeTab = TABS.find(item => item.key === tab)?.key ?? 'overview';
  const content = CONTENT[activeTab];

  const [waNumber, dbFaqs] = await Promise.all([getWhatsappNumber(), getPageFaqs('mso')]);
  const currentFeeAnswers: Record<string, string> = {
    en: 'From 15 May 2026, a new MSO licence application costs HK$3,810, plus HK$945 for each person subject to the fit-and-proper test and HK$2,440 for each additional business premises. Professional service fees are separate. Source: HKSAR Government press release, 13 March 2026: https://www.info.gov.hk/gia/general/202603/13/P2026031200616.htm',
    sc: '自2026年5月15日起，新MSO牌照申请政府费用为HK$3,810，另每名须接受适当人选审查的人士加HK$945，每个额外营业地点加HK$2,440。专业服务费另计。来源：香港政府2026年3月13日新闻公报：https://www.info.gov.hk/gia/general/202603/13/P2026031200616.htm',
    tc: '自2026年5月15日起，新MSO牌照申請政府費用為HK$3,810，另每名須接受適當人選審查的人士加HK$945，每個額外營業地點加HK$2,440。專業服務費另計。來源：香港政府2026年3月13日新聞公報：https://www.info.gov.hk/gia/general/202603/13/P2026031200616.htm',
  };
  const processingTimeAnswers: Record<string, string> = {
    en: 'It varies. Customs says the time depends on collecting documents from the applicant, the on-site inspection, records from other authorities for the fit and proper test, and the assessment. Source: C&ED Licensing Guide, section 5.6.',
    sc: '视乎个案。海关指出，处理时间取决于向申请人收集文件、实地视察营业处所、向其他机构索取适当人选测试所需记录，以及完成评核所需的时间。来源：海关《发牌指引》第 5.6 段。',
    tc: '視乎個案。海關指出，處理時間取決於向申請人收集文件、實地視察營業處所、向其他機構索取適當人選測試所需記錄，以及完成評核所需的時間。來源：海關《發牌指引》第 5.6 段。',
  };
  const storedFaqs = dbFaqs.map(f => {
    const q = f.question as Record<string, string>;
    const a = f.answer as Record<string, string>;
    const question = q[lk] || q.tc;
    const answer = a[lk] || a.tc;
    return {
      question,
      answer: /3,?010|2,?770/.test(answer) && /申請|申请|application/i.test(question) ? currentFeeAnswers[lk]
        : /3\s*[–-]\s*6/.test(answer) ? processingTimeAnswers[lk] : answer,
    };
  });
  const fallbackFaqs = (FAQ_FALLBACK[activeTab] ?? FAQ_FALLBACK['new-application']).map(f => ({ question: tx(f.q), answer: tx(f.a) }));
  const faqs = activeTab === 'renewal' ? fallbackFaqs : storedFaqs.length > 0 ? storedFaqs : fallbackFaqs;
  const showFaqs = ['overview', 'new-application', 'renewal'].includes(activeTab);

  const waHref = waLink(waNumber, content ? tx(content.wa) : t('Hi，我想查詢MSO牌照服務', 'Hi, I would like to ask about MSO licensing', 'Hi，我想咨询MSO牌照服务'));
  const guide = { 'new-application': '/mso/new-application', renewal: '/mso/renewal', transfer: '/mso/transfer' }[activeTab];

  return (
    <>
      <OrgJsonLd />
      <ServiceJsonLd
        name={t('MSO牌照申請香港', 'MSO Licence Application Hong Kong', 'MSO牌照申请香港')}
        description={t('MSO 牌照申請、續期、收購及AML合規系統。', 'Hong Kong MSO licensing: new applications, renewals, acquisitions and AML compliance systems.', 'MSO 牌照申请、续期、收购及AML合规系统。')}
        url="/mso"
      />
      <BreadcrumbJsonLd items={[
        { name: t('主頁', 'Home', '主页'), item: localeUrl('/', locale) },
        { name: t('MSO牌照申請', 'MSO Licence Application', 'MSO牌照申请'), item: localeUrl('/mso', locale) },
      ]} />
      {showFaqs && <FaqPageJsonLd faqs={faqs} />}
      <SiteHeader locale={locale} waNumber={waNumber} />
      <main>
        <PageHero
          locale={locale}
          eyebrow="Sandbox MSO"
          title={t('MSO 牌照服務', 'MSO Licensing Services', 'MSO 牌照服务')}
          intro={t(
            '在香港經營貨幣兌換或匯款服務，須持有香港海關簽發的 MSO 牌照。我們協助新牌申請、續期、收購持牌公司及設置 AML 系統。',
            'You need an MSO licence from Hong Kong Customs (C&ED) to run a money changing or remittance service in Hong Kong. We help with new applications, renewals, buying a licensed company, and AML systems.',
            '在香港经营货币兑换或汇款服务，须持有香港海关签发的 MSO 牌照。我们协助新牌申请、续期、收购持牌公司及设置 AML 系统。')}
          image="https://images.unsplash.com/photo-1507941097613-9f2157b69235?w=1600&q=80"
          waHref={waHref}
        />
        <SubTabNav tabs={TABS.map(item => ({ key: item.key, label: tx(item.label) }))} activeTab={activeTab} />

        {!content ? (
          <>
            <section className="sg-section">
              <div className="sg-wrap">
                <SectionHead title={t('您目前處於哪個階段？', 'Where are you now?', '您目前处于哪个阶段？')}
                  intro={t('選擇最接近的情況，查看所需文件及流程。', 'Pick the closest situation to see the documents and steps.', '选择最接近的情况，查看所需文件及流程。')} />
                <div className="sg-grid">
                  <OverviewCard href="?tab=new-application" locale={locale} icon="doc" enTitle="New application" title={t('申請新牌照', 'Apply for a New Licence', '申请新牌照')} desc={t('準備申請文件、AML/CFT 政策及業務計劃，並跟進海關查詢。', 'Application documents, AML/CFT policy and business plan, plus follow-up with Customs.', '准备申请文件、AML/CFT 政策及业务计划，并跟进海关查询。')} />
                  <OverviewCard href="?tab=renewal" locale={locale} icon="refresh" enTitle="Renewal" title={t('牌照續期', 'Renew a Licence', '牌照续期')} desc={t('按到期日安排準備工作，更新合規文件及遞交申請。', 'Plan back from the expiry date, update compliance documents and submit.', '按到期日安排准备工作，更新合规文件及递交申请。')} />
                  <OverviewCard href="?tab=transfer" locale={locale} icon="transfer" enTitle="Acquisition" title={t('收購持牌公司', 'Buy a Licensed Company', '收购持牌公司')} desc={t('盡職調查、協調買賣協議及向海關申請批准。', 'Due diligence, sale agreement coordination and Customs approval.', '尽职调查、协调买卖协议及向海关申请批准。')} />
                  <OverviewCard href="?tab=system" locale={locale} icon="cpu" enTitle="AML system" title={t('AML 合規系統', 'AML System', 'AML 合规系统')} desc={t('客戶審查、交易監控及制裁篩查系統，連員工培訓。', 'Customer checks, transaction monitoring and sanctions screening, with staff training.', '客户审查、交易监控及制裁筛查系统，连员工培训。')} />
                </div>
              </div>
            </section>
            <section className="sg-section sg-section--tint">
              <div className="sg-wrap sg-grid">
                <ClientTypeBox title={t('適用業務', 'Who needs an MSO licence', '适用业务')} items={[t('匯款及電匯服務', 'Remittance and wire transfer services', '汇款及电汇服务'), t('貨幣兌換服務', 'Money changers', '货币兑换服务'), t('跨境支付公司', 'Cross-border payment companies', '跨境支付公司')]} />
                <FaqBlock locale={locale} faqs={faqs} />
              </div>
            </section>
          </>
        ) : (
          <div className="sg-wrap sg-tab">
            <div>
              <Lead>{tx(content.lead)}</Lead>
              <GroupTitle>{tx(content.heading)}</GroupTitle>
              {content.services.map(s => <SvcItem key={s.sub} icon={s.icon} title={tx(s.title)} enSub={s.sub} desc={tx(s.desc)} />)}
              {activeTab === 'new-application' && (
                <>
                  <GroupTitle>{t('主要申請要求', 'Key requirements', '主要申请要求')}</GroupTitle>
                  <div className="sg-grid">
                    {REQUIREMENTS.map(r => <ClientTypeBox key={r.title[1]} title={tx(r.title)} items={r.items.map(tx)} />)}
                  </div>
                </>
              )}
              {guide && (
                <a href={localeHref(locale, guide)} className="sg-btn sg-btn--line" style={{ marginTop: 24 }}>
                  {t('查看完整指南', 'Read the full guide', '查看完整指南')} →
                </a>
              )}
            </div>
            <div className="sg-side">
              <WaCta locale={locale} href={waHref} label={t('WhatsApp 查詢', 'WhatsApp us', 'WhatsApp 咨询')} />
              <ClientTypeBox title={t('適用客戶', 'Who this suits', '适用客户')} items={content.clients.map(tx)} />
              <ProcessBar locale={locale} steps={content.steps.map(tx)} />
              {showFaqs && <FaqBlock locale={locale} faqs={faqs} />}
            </div>
          </div>
        )}

        <EnquirySection locale={locale} sourcePage="mso" waNumber={waNumber} />
      </main>
      <SiteFooter locale={locale} waNumber={waNumber} />
    </>
  );
}
