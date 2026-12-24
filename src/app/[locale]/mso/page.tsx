export const dynamic = 'force-dynamic';
import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import SubTabNav from '@/components/SubTabNav';
import FaqAccordion from '@/components/FaqAccordion';
import { OrgJsonLd, ServiceJsonLd, BreadcrumbJsonLd, FaqPageJsonLd } from '@/components/JsonLd';
import { hreflang, localeUrl, openGraphMeta } from '@/lib/seo';
import InquiryForm from '@/components/InquiryForm';
import KeyFacts from '@/components/KeyFacts';
import { getSeoMeta } from '@/lib/getSeoMeta';
import { getWhatsappNumber, getPageFaqs } from '@/lib/cached';

type Locale = 'zh-Hant' | 'en' | 'zh-Hans';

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

const TABS = [
  { key: 'overview', tc: '服務概覽', en: 'Overview', sc: '服务概览' },
  { key: 'new-application', tc: '新牌申請', en: 'New Application', sc: '新牌申请' },
  { key: 'renewal', tc: '牌照續期', en: 'Renewal', sc: '牌照续期' },
  { key: 'transfer', tc: '牌照轉讓', en: 'Transfer', sc: '牌照转让' },
  { key: 'system', tc: 'AML系統', en: 'AML System', sc: 'AML系统' },
];

type Text = [tc: string, en: string, sc: string];
type Service = { icon: string; title: Text; sub: string; desc: Text };
const tri = (isEn: boolean, isSc: boolean, t: Text) => (isEn ? t[1] : isSc ? t[2] : t[0]);

const OVERVIEW_CLIENTS: Text[] = [['匯款及電匯服務', 'Remittance and wire transfer services', '汇款及电汇服务'], ['貨幣兌換服務', 'Money changers', '货币兑换服务'], ['跨境支付公司', 'Cross-border payment companies', '跨境支付公司']];

const CONTENT: Record<string, { wa: Text; lead: Text; heading: Text; services: Service[]; clients: Text[]; steps: Text[] }> = {
  'new-application': {
    wa: ['Hi，我想查詢MSO新牌照申請', 'Hi, I would like to ask about a new MSO licence', 'Hi，我想咨询MSO新牌照申请'],
    lead: [
      '申請新 MSO 牌照須向香港海關遞交表格 1，連同 AML/CFT 政策、業務計劃及關鍵人員的適當人選資料。我們協助準備文件及回覆海關查詢，審批由海關決定。',
      'A new MSO application means submitting Form 1 to Hong Kong Customs (C&ED) with AML/CFT policies, a business plan and fit-and-proper information on key people. We help prepare the documents and answer Customs\' questions. Customs makes the decision.',
      '申请新 MSO 牌照须向香港海关递交表格 1，连同 AML/CFT 政策、业务计划及关键人员的适当人选资料。我们协助准备文件及回复海关查询，审批由海关决定。'],
    heading: ['服務範疇', 'What is included', '服务范畴'],
    services: [
      { icon: '📄', sub: 'Document preparation', title: ['申請文件準備', 'Application Documents', '申请文件准备'], desc: ['整理全套申請文件，包括公司架構圖、業務流程、股東資料及董事履歷。', 'The full application set, including the structure chart, business flow, shareholder details and directors\' CVs.', '整理全套申请文件，包括公司架构图、业务流程、股东资料及董事履历。'] },
      { icon: '🔒', sub: 'AML/CFT policy', title: ['AML/CFT 政策撰寫', 'AML/CFT Policy', 'AML/CFT 政策撰写'], desc: ['撰寫切合業務的反洗錢及反恐融資政策，涵蓋 KYC、交易監控及可疑交易報告。', 'A policy written for your business, covering KYC, transaction monitoring and suspicious transaction reports.', '撰写切合业务的反洗钱及反恐融资政策，涵盖 KYC、交易监控及可疑交易报告。'] },
      { icon: '👤', sub: 'Fit and proper', title: ['適當人選資料準備', 'Fit-and-Proper Information', '适当人选资料准备'], desc: ['協助董事、最終擁有人及負責人員準備表格及證明文件，並為面談作準備。', 'Helping directors, ultimate owners and key staff with their forms and evidence, and preparing them for interview.', '协助董事、最终拥有人及负责人员准备表格及证明文件，并为面谈作准备。'] },
      { icon: '📊', sub: 'Business plan', title: ['業務計劃書', 'Business Plan', '业务计划书'], desc: ['說明目標客戶、服務地區、收費及風險管理安排。', 'Setting out your target customers, service areas, pricing and risk controls.', '说明目标客户、服务地区、收费及风险管理安排。'] },
      { icon: '📋', sub: 'Customs liaison', title: ['海關跟進', 'Customs Follow-up', '海关跟进'], desc: ['跟進申請進度，並協助您回覆海關的補充要求。', 'Tracking the application and helping you answer requests for more information.', '跟进申请进度，并协助您回复海关的补充要求。'] },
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
      { icon: '🗓️', sub: 'Renewal timetable', title: ['續期時間表', 'Renewal Timetable', '续期时间表'], desc: ['按到期日訂立準備時間表，列出每個階段需要的文件。', 'A timetable built back from your expiry date, showing what is needed at each stage.', '按到期日订立准备时间表，列出每个阶段需要的文件。'] },
      { icon: '🔒', sub: 'Compliance update', title: ['合規文件更新', 'Compliance Update', '合规文件更新'], desc: ['檢視並更新 AML/CFT 政策、風險評估及客戶盡職審查程序。', 'Reviewing and updating your AML/CFT policy, risk assessment and customer due diligence procedures.', '检视并更新 AML/CFT 政策、风险评估及客户尽职审查程序。'] },
      { icon: '📄', sub: 'Renewal application', title: ['續期申請', 'Renewal Application', '续期申请'], desc: ['準備續期表格及所需文件，並跟進海關的查詢。', 'Preparing the renewal form and supporting documents, and following up on Customs\' questions.', '准备续期表格及所需文件，并跟进海关的查询。'] },
      { icon: '🔄', sub: 'Business changes', title: ['業務變更申報', 'Business Changes', '业务变更申报'], desc: ['如地址、服務或董事有變更，一併處理所需的通知或批准。', 'If your address, services or directors have changed, we handle the notices or approvals needed.', '如地址、服务或董事有变更，一并处理所需的通知或批准。'] },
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
      { icon: '🔍', sub: 'Due diligence', title: ['目標公司盡職調查', 'Due Diligence', '目标公司尽职调查'], desc: ['檢視目標公司的合規記錄、牌照狀況、業務歷史及潛在風險。', 'Looking at the target\'s compliance record, licence status, business history and possible risks.', '检视目标公司的合规记录、牌照状况、业务历史及潜在风险。'] },
      { icon: '📄', sub: 'Sale and purchase agreement', title: ['買賣協議協調', 'Sale Agreement Coordination', '买卖协议协调'], desc: ['與您的律師協調買賣協議，確保條款配合海關批准的安排。', 'Working with your solicitor so the agreement fits the Customs approval process.', '与您的律师协调买卖协议，确保条款配合海关批准的安排。'] },
      { icon: '📋', sub: 'Customs approval', title: ['海關批准申請', 'Customs Approval', '海关批准申请'], desc: ['為新董事及最終擁有人準備申請及適當人選資料。', 'Preparing the application and fit-and-proper information for new directors and ultimate owners.', '为新董事及最终拥有人准备申请及适当人选资料。'] },
      { icon: '🔄', sub: 'After completion', title: ['收購後合規更新', 'Compliance After Completion', '收购后合规更新'], desc: ['協助新東主更新 AML 政策、安排合規人員及員工培訓。', 'Helping the new owner update the AML policy, arrange compliance staff and train the team.', '协助新东主更新 AML 政策、安排合规人员及员工培训。'] },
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
      { icon: '🛡️', sub: 'AML system set-up', title: ['AML 系統設置', 'AML System Set-up', 'AML 系统设置'], desc: ['涵蓋客戶身份核實（eKYC）、交易監控及可疑交易記錄。', 'Covering customer identity checks (eKYC), transaction monitoring and suspicious transaction records.', '涵盖客户身份核实（eKYC）、交易监控及可疑交易记录。'] },
      { icon: '🔍', sub: 'Sanctions screening', title: ['制裁名單篩查', 'Sanctions Screening', '制裁名单筛查'], desc: ['按聯合國、OFAC 等制裁名單篩查客戶及交易。', 'Screening customers and transactions against UN, OFAC and other sanctions lists.', '按联合国、OFAC 等制裁名单筛查客户及交易。'] },
      { icon: '📊', sub: 'Transaction monitoring', title: ['交易監控規則', 'Transaction Monitoring Rules', '交易监控规则'], desc: ['按您的業務風險設定監控條件及處理程序。', 'Setting the triggers and follow-up steps to match your business risks.', '按您的业务风险设定监控条件及处理程序。'] },
      { icon: '📚', sub: 'Staff training', title: ['員工 AML 培訓', 'Staff AML Training', '员工 AML 培训'], desc: ['面授或線上培訓及測驗，並保存培訓記錄。', 'Classroom or online training with a test, and records kept on file.', '面授或线上培训及测验，并保存培训记录。'] },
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

export default async function MsoPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  const { locale } = await params;
  const { tab } = await searchParams;
  const isEn = locale === 'en';
  const isSc = locale === 'zh-Hans';
  const lk = isEn ? 'en' : isSc ? 'sc' : 'tc';
  const activeTab = TABS.find(t => t.key === tab)?.key ?? 'overview';

  const [waNum, dbFaqs] = await Promise.all([
    getWhatsappNumber().then((value) => ({ value })),
    getPageFaqs('mso'),
  ]);
  const waNumber = waNum?.value || '+85292318254';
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
  const tx = (text: Text) => tri(isEn, isSc, text);
  const content = CONTENT[activeTab];
  const faqItems = dbFaqs.map((f: any) => {
    const question = (f.question as any)[lk] || (f.question as any).tc;
    const answer = (f.answer as any)[lk] || (f.answer as any).tc;
    return {
      question,
      answer: /3,?010|2,?770/.test(answer) && /申請|申请|application/i.test(question)
        ? currentFeeAnswers[lk]
        : /3\s*[–-]\s*6/.test(answer) ? processingTimeAnswers[lk] : answer,
    };
  });
  const fallbackFaqs = (FAQ_FALLBACK[activeTab] ?? FAQ_FALLBACK['new-application']).map(f => ({ question: tx(f.q), answer: tx(f.a) }));
  const faqs = activeTab === 'renewal' || faqItems.length === 0 ? fallbackFaqs : faqItems;
  const waBase = `https://wa.me/${waNumber.replace(/\D/g, '')}`;

  const waLink = `${waBase}?text=${encodeURIComponent(content ? tx(content.wa) : tx(['Hi，我想查詢MSO牌照服務', 'Hi, I would like to ask about MSO licensing', 'Hi，我想咨询MSO牌照服务']))}`;

  const tabs = TABS.map(t => ({ key: t.key, label: lk === 'en' ? t.en : lk === 'sc' ? t.sc : t.tc }));

  return (
    <>
      <OrgJsonLd />
      <ServiceJsonLd
        name={isEn ? 'MSO Licence Application Hong Kong' : isSc ? 'MSO牌照申请香港' : 'MSO牌照申請香港'}
        description={isEn ? 'Hong Kong MSO licensing — new applications, renewals, transfers and AML compliance systems.' : isSc ? 'MSO 牌照申请、续期、转让及AML合规系统。' : 'MSO 牌照申請、續期、轉讓及AML合規系統。'}
        url="/mso"
      />
      <BreadcrumbJsonLd items={[
        { name: isEn ? 'Home' : isSc ? '主页' : '主頁', item: localeUrl('/', locale) },
        { name: isEn ? 'MSO Licence Application' : isSc ? 'MSO牌照申请' : 'MSO牌照申請', item: localeUrl('/mso', locale) },
      ]} />
      <FaqPageJsonLd faqs={faqs} />
      <SiteHeader locale={locale} waNumber={waNumber} />
      <main>
        {/* Hero */}
        <section style={{ background: '#091A3E', padding: '72px 24px 56px', position: 'relative', overflow: 'hidden' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://images.unsplash.com/photo-1507941097613-9f2157b69235?w=1600&q=80" alt="" aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'left 50%', zIndex: 0 }} width={1600} height={985} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(110deg,rgba(9,26,62,.96) 0%,rgba(9,26,62,.9) 50%,rgba(9,26,62,.55) 100%)', zIndex: 1 }} />
          <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 2 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 28, height: 2, background: '#C9A84C' }} />
              <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: '.68rem', fontWeight: 700, letterSpacing: '.2em', color: '#E8D28A', textTransform: 'uppercase' }}>
                SANDBOX MSO
              </span>
            </div>
            <h1 style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: 'clamp(2rem,4.5vw,3.2rem)', color: '#fff', lineHeight: 1.1, marginBottom: 16 }}>
              {isEn ? 'MSO Licensing Services' : isSc ? 'MSO牌照服务' : 'MSO 牌照服務'}
            </h1>
            <p style={{ fontFamily: "'Noto Sans TC',sans-serif", fontSize: '1.05rem', color: 'rgba(255,255,255,.82)', lineHeight: 1.75, maxWidth: 680, marginBottom: 24 }}>
              {isEn
                ? 'Hong Kong Customs requires all Money Service Operators to hold a valid MSO licence. Whether you need a money changer licence or remittance approval, we provide end-to-end MSO licence application support — new filings, renewals, transfers, and AML compliance systems.'
                : isSc
                ? '香港海关要求所有金钱服务经营者持有有效MSO牌照。无论申请找换店牌照或汇款业务，我们提供全面金钱服务经营者牌照申请支持——新牌申请、续期、转让及AML合规系统。'
                : '香港海關要求所有金錢服務經營者持有有效 MSO 牌照。無論申請找換店牌照或匯款業務，我們提供全面金錢服務經營者牌照申請支援——新牌申請、續期、轉讓及 AML 合規系統。'}
            </p>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(201,168,76,.15)', border: '1px solid rgba(201,168,76,.4)', padding: '8px 18px' }}>
              <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: '.75rem', fontWeight: 700, color: '#E8D28A' }}>
                {isEn ? '✓ MSO application and AML/CFT support' : isSc ? '✓ MSO申请及反洗钱合规支持' : '✓ MSO申請及反洗錢合規支援'}
              </span>
            </div>
          </div>
        </section>

        <SubTabNav tabs={tabs} activeTab={activeTab} />

        <style>{`
          .mso-layout { display: grid; grid-template-columns: 2fr 1fr; gap: 40px; }
          .mso-svc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2px; margin-bottom: 32px; }
          .mso-req-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
          @media (max-width: 768px) {
            .mso-layout { grid-template-columns: 1fr; gap: 24px; }
            .mso-svc-grid { grid-template-columns: 1fr; }
            .mso-req-grid { grid-template-columns: 1fr; }
          }
        `}</style>

        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px 80px' }} className="mso-layout">
          {/* Left content */}
          <div>
            {activeTab === 'overview' && <OverviewContent isEn={isEn} isSc={isSc} />}
            {activeTab === 'new-application' && <NewAppContent isEn={isEn} isSc={isSc} />}
            {activeTab === 'renewal' && <RenewalContent isEn={isEn} isSc={isSc} />}
            {activeTab === 'transfer' && <TransferContent isEn={isEn} isSc={isSc} />}
            {activeTab === 'system' && <SystemContent isEn={isEn} isSc={isSc} />}
          </div>

          {/* Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {/* Client types */}
            <div style={{ border: '1px solid #E2E8F0' }}>
              <div style={{ background: '#0F2557', padding: '14px 20px' }}>
                <h3 style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: '.8rem', color: '#fff', letterSpacing: '.08em', textTransform: 'uppercase' }}>
                  {isEn ? 'Who We Serve' : isSc ? '适用客户' : '適用客戶'}
                </h3>
              </div>
              <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {(content ? content.clients : OVERVIEW_CLIENTS).map(tx).map(t => (
                  <div key={t} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                    <span style={{ color: '#EF4444', fontWeight: 700, flexShrink: 0, marginTop: 1 }}>›</span>
                    <span style={{ fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.83rem', color: '#334155', lineHeight: 1.6 }}>{t}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Process bar */}
            {content && (
              <div style={{ background: '#091A3E', padding: '20px' }}>
                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: '.65rem', fontWeight: 700, letterSpacing: '.15em', color: '#C9A84C', textTransform: 'uppercase', marginBottom: 16 }}>
                  {isEn ? 'Process' : isSc ? '申请流程' : '申請流程'}
                </div>
                {content.steps.map(tx).map((step, i) => (
                  <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: i < 4 ? 16 : 0 }}>
                    <div style={{ width: 28, height: 28, background: '#EF4444', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <span style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: '.75rem', color: '#fff' }}>{i + 1}</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                      <span style={{ fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.82rem', color: '#fff', lineHeight: 1.5 }}>{step}</span>
                      {i < 4 && (
                        <div style={{ width: 1, height: 12, background: 'rgba(255,255,255,.2)', marginLeft: -24, marginTop: 4, display: 'none' }} />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* WhatsApp CTA */}
            <div style={{ background: '#EF4444', padding: '20px' }}>
              <div style={{ fontFamily: "'Noto Sans TC',sans-serif", fontWeight: 700, color: '#fff', fontSize: '.9rem', marginBottom: 8 }}>
                {isEn ? 'Free Consultation' : isSc ? '免费初步咨询' : '免費初步諮詢'}
              </div>
              <p style={{ fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.8rem', color: 'rgba(255,255,255,.9)', lineHeight: 1.6, marginBottom: 14 }}>
                {isEn ? 'Contact us on WhatsApp for a no-obligation assessment.' : isSc ? '立即 WhatsApp 我们，获取免费初步评估。' : '立即 WhatsApp 我們，獲取免費初步評估。'}
              </p>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#fff', color: '#EF4444', padding: '10px 18px', fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: '.8rem', textDecoration: 'none' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                WhatsApp
              </a>
            </div>

            {/* FAQ */}
            {(activeTab === 'new-application' || activeTab === 'renewal') && (
              <div style={{ border: '1px solid #E2E8F0' }}>
                <div style={{ background: '#F8FAFC', padding: '14px 20px', borderBottom: '1px solid #E2E8F0' }}>
                  <h3 style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: '.8rem', color: '#0F2557', letterSpacing: '.06em', textTransform: 'uppercase' }}>FAQ</h3>
                </div>
                <FaqAccordion faqs={faqs} />
              </div>
            )}
          </div>
        </div>

        {activeTab === 'overview' && <KeyFacts topic="mso" path="/mso" locale={locale} />}

        {/* Inquiry Form */}
        <section style={{ background: '#F8FAFC', padding: '72px 24px' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <h2 style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: 'clamp(1.5rem,3vw,2.2rem)', color: '#0F2557', marginBottom: 8, textAlign: 'center' }}>
              {isEn ? 'Get a Free Assessment' : isSc ? '获取免费初步评估' : '獲取免費初步評估'}
            </h2>
            <p style={{ fontFamily: "'Noto Sans TC',sans-serif", color: '#64748B', textAlign: 'center', marginBottom: 40 }}>
              {isEn ? 'Tell us about your business and we will advise on the best approach.' : isSc ? '告诉我们您的业务详情，我们将为您提供最佳方案建议。' : '告訴我們您的業務詳情，我們將為您提供最佳方案建議。'}
            </p>
            <InquiryForm locale={locale} sourcePage="mso" waNumber={waNumber} />
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} waNumber={waNumber} />
    </>
  );
}

function SectionIntro({ text }: { text: string }) {
  return (
    <p style={{ fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.93rem', color: '#334155', lineHeight: 1.85, borderLeft: '3px solid #EF4444', paddingLeft: 16, marginBottom: 32 }}>
      {text}
    </p>
  );
}

function CategoryTitle({ text }: { text: string }) {
  return (
    <h2 style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: '1rem', color: '#0F2557', letterSpacing: '.06em', textTransform: 'uppercase', marginBottom: 16, paddingBottom: 10, borderBottom: '1px solid #E2E8F0' }}>
      {text}
    </h2>
  );
}

function SvcItem({ icon, tc, en, desc }: { icon: string; tc: string; en: string; desc: string }) {
  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '20px 22px', marginBottom: 2 }}>
      <div style={{ width: 40, height: 40, background: '#0F2557', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '1.1rem' }}>
        {icon}
      </div>
      <div>
        <h3 style={{ fontFamily: "'Noto Sans TC',sans-serif", fontWeight: 700, color: '#0F2557', fontSize: '.93rem', marginBottom: 2 }}>{tc}</h3>
        <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: '.72rem', fontWeight: 600, color: '#94A3B8', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '.08em' }}>{en}</div>
        <p style={{ fontSize: '.83rem', color: '#64748B', lineHeight: 1.75 }}>{desc}</p>
      </div>
    </div>
  );
}

function ReqBox({ title, items }: { title: string; items: string[] }) {
  return (
    <div style={{ border: '1px solid #E2E8F0', marginBottom: 8 }}>
      <div style={{ background: '#0F2557', padding: '10px 16px' }}>
        <span style={{ fontFamily: "'Noto Sans TC',sans-serif", fontWeight: 700, fontSize: '.82rem', color: '#fff' }}>{title}</span>
      </div>
      <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 6 }}>
        {items.map(i => (
          <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
            <span style={{ color: '#C9A84C', flexShrink: 0, marginTop: 2 }}>✓</span>
            <span style={{ fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.82rem', color: '#334155', lineHeight: 1.6 }}>{i}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function OverviewContent({ isEn, isSc }: { isEn: boolean; isSc: boolean }) {
  return (
    <div>
      <SectionIntro text={
        isEn
          ? 'Money Service Operator (MSO) licences are issued by Hong Kong Customs. Operators providing money changing or remittance services must be licensed. Sandbox Group offers a one-stop MSO licensing solution covering new applications, renewals, transfers, and AML compliance systems.'
          : isSc
          ? '金钱服务经营者(MSO)牌照由香港海关签发。提供货币兑换或汇款服务的经营者须持牌经营。Sandbox Group提供一站式MSO牌照解决方案，涵盖新牌申请、续期、转让及AML合规系统。'
          : '金錢服務經營者（MSO）牌照由香港海關簽發。提供貨幣兌換或匯款服務的經營者須持牌經營。Sandbox Group 提供一站式 MSO 牌照解決方案，涵蓋新牌申請、續期、轉讓及 AML 合規系統。'
      } />
      <CategoryTitle text={isEn ? 'Our MSO Services' : isSc ? '我们的MSO服务' : '我們的MSO服務'} />
      <div className="mso-svc-grid">
        {[
          { icon: '📋', tc: tri(isEn, isSc, ['新牌照申請', 'New Application', '新牌照申请']), en: 'New Application', desc: tri(isEn, isSc, ['準備申請文件、撰寫AML/CFT政策及業務計劃，並跟進海關查詢。', 'Application documents, AML/CFT policy and business plan, plus follow-up with Customs.', '准备申请文件、撰写AML/CFT政策及业务计划，并跟进海关查询。']) },
          { icon: '🔄', tc: tri(isEn, isSc, ['牌照續期', 'Licence Renewal', '牌照续期']), en: 'Licence Renewal', desc: tri(isEn, isSc, ['按到期日安排準備工作，更新合規文件及遞交續期申請。', 'Plan back from the expiry date, update compliance documents and submit.', '按到期日安排准备工作，更新合规文件及递交续期申请。']) },
          { icon: '🔀', tc: tri(isEn, isSc, ['牌照轉讓', 'Licence Transfer', '牌照转让']), en: 'Licence Transfer', desc: tri(isEn, isSc, ['協助買賣雙方完成盡職調查及向海關申請批准。', 'Due diligence, sale agreement coordination and Customs approval.', '协助买卖双方完成尽职调查及向海关申请批准。']) },
          { icon: '🛡️', tc: tri(isEn, isSc, ['AML合規系統', 'AML System', 'AML合规系统']), en: 'AML System', desc: tri(isEn, isSc, ['客戶審查、交易監控及制裁篩查系統，連員工培訓。', 'Customer checks, transaction monitoring and sanctions screening, with staff training.', '客户审查、交易监控及制裁筛查系统，连员工培训。']) },
        ].map(s => (
          <div key={s.en} style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '20px' }}>
            <div style={{ fontSize: '1.5rem', marginBottom: 10 }}>{s.icon}</div>
            <h3 style={{ fontFamily: "'Noto Sans TC',sans-serif", fontWeight: 700, color: '#0F2557', fontSize: '.9rem', marginBottom: 6 }}>{s.tc}</h3>
            <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: '.7rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 8 }}>{s.en}</div>
            <p style={{ fontSize: '.82rem', color: '#64748B', lineHeight: 1.7 }}>{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function NewAppContent({ isEn, isSc }: { isEn: boolean; isSc: boolean }) {
  return (
    <div>
      <SectionIntro text={
        isEn
          ? 'A new MSO licence application involves submitting Form 1 to Hong Kong Customs, along with detailed AML/CFT policies, business plans, and fit-and-proper assessments of key personnel. We assist with document preparation and responses to regulator enquiries.'
          : isSc
          ? '新MSO牌照申请涉及向香港海关提交表格1，以及详细的AML/CFT政策、业务计划及关键人员的适当人选评估。我们协助准备文件及回复监管机构查询。'
          : '新 MSO 牌照申請涉及向香港海關提交表格 1，連同詳細的 AML/CFT 政策、業務計劃及關鍵人員的適當人選評估。我們協助準備文件及回覆監管機構查詢。'
      } />
      <CategoryTitle text={isEn ? 'Services Included' : isSc ? '服务范畴' : '服務範疇'} />
      {CONTENT['new-application'].services.map(s => <SvcItem key={s.sub} icon={s.icon} tc={tri(isEn, isSc, s.title)} en={s.sub} desc={tri(isEn, isSc, s.desc)} />)}

      <div style={{ marginTop: 32 }}>
        <CategoryTitle text={isEn ? 'Key Requirements' : isSc ? '主要申请要求' : '主要申請要求'} />
        <div className="mso-req-grid">
          {REQUIREMENTS.map(r => <ReqBox key={r.title[1]} title={tri(isEn, isSc, r.title)} items={r.items.map(x => tri(isEn, isSc, x))} />)}
        </div>
      </div>
    </div>
  );
}

function RenewalContent({ isEn, isSc }: { isEn: boolean; isSc: boolean }) {
  return (
    <div>
      <SectionIntro text={
        isEn
          ? 'An MSO licence is valid for 2 years. Hong Kong Customs states that a licensee should apply for renewal not later than 45 days before the licence expires; we recommend starting about 3 months ahead. Without a valid licence, the money service must stop. We manage the entire renewal process on your behalf.'
          : isSc
          ? 'MSO牌照有效期为2年。香港海关指明，持牌人应于牌照届满前不少于45日申请续期，我们建议提前约3个月准备。没有有效牌照须停止经营金钱服务。我们全程代办续期手续。'
          : 'MSO 牌照有效期為 2 年。香港海關指明，持牌人應於牌照屆滿前不少於 45 日申請續期，我們建議提前約 3 個月準備。沒有有效牌照須停止經營金錢服務。我們全程代辦續期手續。'
      } />
      <CategoryTitle text={isEn ? 'Renewal Services' : isSc ? '续期服务' : '續期服務'} />
      {CONTENT['renewal'].services.map(s => <SvcItem key={s.sub} icon={s.icon} tc={tri(isEn, isSc, s.title)} en={s.sub} desc={tri(isEn, isSc, s.desc)} />)}
    </div>
  );
}

function TransferContent({ isEn, isSc }: { isEn: boolean; isSc: boolean }) {
  return (
    <div>
      <SectionIntro text={
        isEn
          ? 'Buying a company that already holds an MSO licence is an alternative to a new application. The process requires due diligence on the target company, and Customs must approve new directors, partners or ultimate owners before they join. We advise both buyers and sellers throughout the process.'
          : isSc
          ? '除申请新牌外，也可收购已持有MSO牌照的公司。过程需要对目标公司进行尽职调查；新增董事、合伙人或最终拥有人前，须先取得香港海关批准。我们为买卖双方提供全程顾问服务。'
          : '除申請新牌外，也可收購已持有 MSO 牌照的公司。過程需要對目標公司進行盡職調查；新增董事、合夥人或最終擁有人前，須先取得香港海關批准。我們為買賣雙方提供全程顧問服務。'
      } />
      <CategoryTitle text={isEn ? 'Transfer Services' : isSc ? '转让服务' : '轉讓服務'} />
      {CONTENT['transfer'].services.map(s => <SvcItem key={s.sub} icon={s.icon} tc={tri(isEn, isSc, s.title)} en={s.sub} desc={tri(isEn, isSc, s.desc)} />)}
      <a href={`${isEn ? '/en' : isSc ? '/zh-Hans' : ''}/mso/transfer`} style={{ display: 'inline-block', marginTop: 16, fontFamily: "'Noto Sans TC',sans-serif", fontWeight: 700, fontSize: '.88rem', color: '#0F2557' }}>
        {isEn ? 'Buying a ready-made MSO? Read the full acquisition guide ›' : isSc ? '想收购现成MSO公司？查看完整收购说明 ›' : '想收購現成MSO公司？查看完整收購說明 ›'}
      </a>
    </div>
  );
}

function SystemContent({ isEn, isSc }: { isEn: boolean; isSc: boolean }) {
  return (
    <div>
      <SectionIntro text={
        isEn
          ? 'A robust AML system is no longer optional — it is a legal requirement for MSO licensees. Hong Kong Customs expects licensees to have documented, technology-supported AML frameworks covering KYC, transaction monitoring, and sanctions screening.'
          : isSc
          ? '强健的AML系统不再是可选项——这是MSO持牌人的法律要求。香港海关期望持牌人拥有有文件记录的、技术支持的AML框架，涵盖KYC、交易监控和制裁筛查。'
          : '健全的 AML 系統不再是可選項——這是 MSO 持牌人的法律要求。香港海關期望持牌人擁有有文件記錄的、技術支持的 AML 框架，涵蓋 KYC、交易監控和制裁篩查。'
      } />
      <CategoryTitle text={isEn ? 'AML System Services' : isSc ? 'AML系统服务' : 'AML系統服務'} />
      {CONTENT['system'].services.map(s => <SvcItem key={s.sub} icon={s.icon} tc={tri(isEn, isSc, s.title)} en={s.sub} desc={tri(isEn, isSc, s.desc)} />)}
    </div>
  );
}

