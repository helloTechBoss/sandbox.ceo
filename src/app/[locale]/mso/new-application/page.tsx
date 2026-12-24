export const revalidate = 604800;
import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import InquiryForm from '@/components/InquiryForm';
import KeyFacts from '@/components/KeyFacts';
import { OrgJsonLd, ServiceJsonLd, BreadcrumbJsonLd, FaqPageJsonLd } from '@/components/JsonLd';
import { hreflang, localeUrl, openGraphMeta } from '@/lib/seo';
import { getSeoMeta } from '@/lib/getSeoMeta';
import { getWhatsappNumber } from '@/lib/cached';

type Locale = 'zh-Hant' | 'en' | 'zh-Hans';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';
  const isSc = locale === 'zh-Hans';
  const lk = isEn ? 'en' : isSc ? 'sc' : 'tc';
  const { title, description, keywords } = await getSeoMeta('mso-new-application', lk, {
    title: isEn ? 'New MSO Licence Application in Hong Kong' : isSc ? 'MSO新牌照申请香港' : 'MSO新牌照申請香港',
    description: isEn
      ? 'New Hong Kong MSO licence application support: documents, AML/CFT policies and Customs liaison. Timing depends on completeness and Customs review.'
      : isSc
      ? '香港MSO新牌照申请支持，包括文件准备、AML/CFT政策及海关联络。处理时间取决于资料完整程度及海关评估。'
      : '香港MSO新牌照申請支援，包括文件準備、AML/CFT政策及海關聯絡。處理時間取決於資料完整程度及海關評估。',
    keywords: ['MSO新牌照申請', 'MSO牌照申請香港', '金錢服務經營者牌照', 'MSO申請費用', 'MSO申請時間', 'MSO new licence Hong Kong', 'money service operator application', 'MSO application process', 'customs MSO licence', 'AMLO MSO application'],
  });
  return {
    title,
    description,
    keywords,
    alternates: hreflang('/mso/new-application', locale),
    openGraph: openGraphMeta(title, description, '/mso/new-application', locale),
    twitter: { card: 'summary_large_image', title, description },
  };
}

const FAQ_EN = [
  { question: 'Who needs an MSO licence in Hong Kong?', answer: 'Any person or company carrying on a money service business in Hong Kong — including currency exchange, money transfer, and remittance services — requires a licence from the Commissioner of Customs and Excise under the Anti-Money Laundering and Counter-Terrorist Financing Ordinance (Cap. 615, AMLO).' },
  { question: 'How long does an MSO new licence application take?', answer: 'It varies. Customs says the time depends on collecting documents from the applicant, the on-site inspection, records from other authorities for the fit and proper test, and the assessment (source: C&ED Licensing Guide, section 5.6). We check the documents before submission to avoid avoidable delays.' },
  { question: 'What documents are required for MSO licence application?', answer: 'Key documents include: business plan with AML/CFT programme, proof of premises, fit and proper declarations for all responsible persons, source of funds evidence, and AML system evidence. We prepare all documents on your behalf.' },
  { question: 'What is the MSO licence application fee?', answer: 'Since 15 May 2026, the government fee for a new MSO licence application is HK$3,810, plus HK$945 for each person subject to the fit-and-proper test and HK$2,440 for each additional business premises (source: HKSAR Government press release, 13 March 2026). Government fees are not refunded if an application is unsuccessful. Our professional service fee is separate and quoted based on your business scope.' },
  { question: 'Can a foreign national or overseas company apply for an MSO licence?', answer: 'Yes. Foreign nationals and overseas-incorporated companies can apply for an MSO licence in Hong Kong, subject to meeting fit-and-proper criteria and providing required documentation.' },
];

const FAQ_TC = [
  { question: '誰需要申請香港MSO牌照？', answer: '任何在香港從事金錢服務業務的人士或公司，包括貨幣兌換、匯款及資金轉移服務，均須根據《打擊洗錢及恐怖分子資金籌集條例》（AMLO）向香港海關申請牌照。' },
  { question: 'MSO新牌照申請需要多長時間？', answer: '視乎個案。海關指出，處理時間取決於向申請人收集文件、實地視察營業處所、向其他機構索取適當人選測試所需記錄，以及完成評核所需的時間（來源：海關《發牌指引》第 5.6 段）。我們會在遞交前核對文件，減少不必要的延誤。' },
  { question: 'MSO牌照申請需要哪些文件？', answer: '主要文件包括：包含AML/CFT計劃的業務計劃書、營業地點證明、所有負責人的適當人選聲明、資金來源證明及AML系統證據。我們代您準備所有文件。' },
  { question: 'MSO牌照申請費用是多少？', answer: '自2026年5月15日起，MSO新牌照申請的政府費用為HK$3,810，另每名須接受適當人選審查的人士加HK$945，每個額外營業地點加HK$2,440（資料來源：香港特區政府新聞公報，2026年3月13日）。申請不獲批准，政府費用不予退還。我們的專業服務費用另行按業務範圍報價。' },
  { question: '外籍人士或海外公司可以申請MSO牌照嗎？', answer: '可以。外籍人士及在海外註冊的公司均可申請香港MSO牌照，前提是符合適當人選標準並提供所需文件。' },
];

const FAQ_SC = [
  { question: '谁需要申请香港MSO牌照？', answer: '任何在香港从事金钱服务业务的人士或公司，包括货币兑换、汇款及资金转移服务，均须根据《打击洗钱及恐怖分子资金筹集条例》（AMLO）向香港海关申请牌照。' },
  { question: 'MSO新牌照申请需要多长时间？', answer: '视乎个案。海关指出，处理时间取决于向申请人收集文件、实地视察营业处所、向其他机构索取适当人选测试所需记录，以及完成评核所需的时间（来源：海关《发牌指引》第 5.6 段）。我们会在递交前核对文件，减少不必要的延误。' },
  { question: 'MSO牌照申请需要哪些文件？', answer: '主要文件包括：包含AML/CFT计划的业务计划书、营业地点证明、所有负责人的适当人选声明、资金来源证明及AML系统证据。我们代您准备所有文件。' },
  { question: 'MSO牌照申请费用是多少？', answer: '自2026年5月15日起，MSO新牌照申请的政府费用为HK$3,810，另每名须接受适当人选审查的人士加HK$945，每个额外营业地点加HK$2,440（资料来源：香港特区政府新闻公报，2026年3月13日）。申请不获批准，政府费用不予退还。我们的专业服务费用另行按业务范围报价。' },
  { question: '外籍人士或海外公司可以申请MSO牌照吗？', answer: '可以。外籍人士及在海外注册的公司均可申请香港MSO牌照，前提是符合适当人选标准并提供所需文件。' },
];

const STEPS_EN = ['Initial consultation & business scope assessment', 'AML/CFT programme drafting & policy manual', 'Fit & Proper declarations and background checks', 'Premises inspection preparation', 'Document compilation & submission to Customs', 'Liaison with Customs throughout review', 'Licence issued — ongoing compliance support'];
const STEPS_TC = ['初步諮詢及業務範圍評估', '草擬AML/CFT計劃及政策手冊', '適當人選聲明及背景調查', '準備營業地點視察', '文件整理及遞交海關', '審批期間與海關持續聯絡', '牌照發出 — 持續合規支援'];
const STEPS_SC = ['初步咨询及业务范围评估', '草拟AML/CFT计划及政策手册', '适当人选声明及背景调查', '准备营业地点视察', '文件整理及递交海关', '审批期间与海关持续联络', '牌照发出 — 持续合规支持'];

export default async function MsoNewApplicationPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const isEn = locale === 'en';
  const isSc = locale === 'zh-Hans';
  const waNum = await getWhatsappNumber().then((value) => ({ value }));
  const waNumber = waNum?.value || '+85292318254';
  const waHref = `https://wa.me/${waNumber.replace(/\D/g, '')}?text=${encodeURIComponent(isEn ? 'Hi, I would like to ask about a new MSO licence application' : isSc ? 'Hi，我想咨询MSO新牌照申请服务' : 'Hi，我想查詢MSO新牌照申請服務')}`;
  const faqs = isEn ? FAQ_EN : isSc ? FAQ_SC : FAQ_TC;
  const steps = isEn ? STEPS_EN : isSc ? STEPS_SC : STEPS_TC;

  return (
    <>
      <OrgJsonLd />
      <ServiceJsonLd
        name={isEn ? 'MSO New Licence Application Hong Kong' : isSc ? 'MSO新牌照申请香港' : 'MSO新牌照申請香港'}
        description={isEn ? 'Expert MSO new licence application service in Hong Kong — full document preparation, AML programme and Customs liaison.' : isSc ? 'MSO新牌照申请服务，包括全套文件准备、AML计划及海关联络。' : 'MSO新牌照申請服務，包括全套文件準備、AML計劃及海關聯絡。'}
        url="/mso/new-application"
      />
      <BreadcrumbJsonLd items={[
        { name: isEn ? 'Home' : isSc ? '主页' : '主頁', item: localeUrl('/', locale) },
        { name: isEn ? 'MSO Licensing' : 'MSO牌照', item: localeUrl('/mso', locale) },
        { name: isEn ? 'New Application' : isSc ? '新牌申请' : '新牌申請', item: localeUrl('/mso/new-application', locale) },
      ]} />
      <FaqPageJsonLd faqs={faqs} />
      <SiteHeader locale={locale} waNumber={waNumber} />
      <main>
        {/* Hero */}
        <div style={{ background: '#0F2557', padding: '56px 0', position: 'relative', overflow: 'hidden' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://images.unsplash.com/photo-1507941097613-9f2157b69235?w=1600&q=80" alt="" aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 48%', zIndex: 0 }} width={1600} height={985} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(110deg,rgba(9,26,62,.94) 0%,rgba(9,26,62,.86) 55%,rgba(9,26,62,.5) 100%)', zIndex: 1 }} />
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 2 }}>
            <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: '.65rem', fontWeight: 700, letterSpacing: '.2em', color: '#C9A84C', textTransform: 'uppercase', marginBottom: 10 }}>
              SANDBOX MSO
            </p>
            <h1 style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: 'clamp(1.8rem,4vw,2.8rem)', color: '#fff', letterSpacing: '.02em', marginBottom: 8 }}>
              {isEn ? 'MSO New Licence Application' : isSc ? 'MSO新牌照申请' : 'MSO新牌照申請'}
            </h1>
            <p style={{ fontFamily: "'Noto Sans TC',sans-serif", fontSize: '1rem', color: '#C9A84C', fontWeight: 700, marginBottom: 10 }}>
              {isEn ? 'Money Service Operator — Hong Kong Customs' : isSc ? '金钱服务经营者牌照 — 香港海关' : '金錢服務經營者牌照 — 香港海關'}
            </p>
            <p style={{ fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.88rem', color: 'rgba(255,255,255,.6)', maxWidth: 560, lineHeight: 1.85 }}>
              {isEn
                ? 'Full-service MSO new licence application — from AML programme drafting to Customs submission and liaison. Approval and processing times are determined by Hong Kong Customs.'
                : isSc
                ? '全套MSO新牌照申请服务，由草拟AML计划至递交海关及联络。审批结果及处理时间由香港海关决定。'
                : '全套MSO新牌照申請服務，由草擬AML計劃至遞交海關及聯絡。審批結果及處理時間由香港海關決定。'}
            </p>
          </div>
        </div>

        <section style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 360px', gap: 48, alignItems: 'start' }} className="mso-new-grid">

            {/* Main content */}
            <div>
              {/* Key facts */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: 16, marginBottom: 40 }}>
                {[
                  { label: isEn ? 'Processing Time' : isSc ? '处理时间' : '處理時間', value: isEn ? 'Varies by case' : isSc ? '视乎个案' : '視乎個案' },
                  { label: isEn ? 'Gov. Fee' : isSc ? '政府费用' : '政府費用', value: isEn ? 'From HK$3,810' : isSc ? 'HK$3,810 起' : 'HK$3,810 起' },
                  { label: isEn ? 'Regulator' : isSc ? '监管机构' : '監管機構', value: isEn ? 'HK Customs' : isSc ? '香港海关' : '香港海關' },
                ].map(f => (
                  <div key={f.label} style={{ border: '1px solid #E2E8F0', padding: 20, background: '#F8FAFC', borderTop: '3px solid #0F2557' }}>
                    <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: '.65rem', fontWeight: 700, letterSpacing: '.12em', color: '#C9A84C', textTransform: 'uppercase', marginBottom: 8 }}>{f.label}</div>
                    <div style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: '1.1rem', color: '#0F2557' }}>{f.value}</div>
                  </div>
                ))}
              </div>

              {/* Who needs MSO */}
              <h2 style={{ fontFamily: "'Noto Sans TC',sans-serif", fontWeight: 700, fontSize: '1.1rem', color: '#0F2557', marginBottom: 16 }}>
                {isEn ? 'Who Needs an MSO Licence?' : isSc ? '谁需要MSO牌照？' : '誰需要MSO牌照？'}
              </h2>
              <div style={{ border: '1px solid #E2E8F0', marginBottom: 32 }}>
                {[
                  isEn ? 'Currency exchange businesses' : isSc ? '货币兑换商' : '貨幣兌換商',
                  isEn ? 'Remittance / money transfer operators' : isSc ? '汇款/资金转移服务商' : '匯款／資金轉移服務商',
                  isEn ? 'Cross-border payment platforms' : isSc ? '跨境支付平台' : '跨境支付平台',
                  isEn ? 'Cryptocurrency OTC or exchange operators (may also need VASP)' : isSc ? '加密货币OTC或交易所（可能同时需要VASP牌照）' : '加密貨幣OTC或交易所（可能同時需要VASP牌照）',
                  isEn ? 'Fintech firms handling cross-border fund flows' : isSc ? '处理跨境资金流动的金融科技公司' : '處理跨境資金流動的金融科技公司',
                ].map((item, i, arr) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '12px 16px', borderBottom: i < arr.length - 1 ? '1px solid #F1F5F9' : 'none' }}>
                    <span style={{ color: '#EF4444', fontWeight: 700, flexShrink: 0 }}>✓</span>
                    <span style={{ fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.88rem', color: '#334155' }}>{item}</span>
                  </div>
                ))}
              </div>

              {/* Application process */}
              <h2 style={{ fontFamily: "'Noto Sans TC',sans-serif", fontWeight: 700, fontSize: '1.1rem', color: '#0F2557', marginBottom: 16 }}>
                {isEn ? 'Our Application Process' : isSc ? '我们的申请流程' : '我們的申請流程'}
              </h2>
              <div style={{ background: '#091A3E', padding: 24, marginBottom: 32 }}>
                {steps.map((step, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: i < steps.length - 1 ? 16 : 0 }}>
                    <div style={{ width: 24, height: 24, background: '#EF4444', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontFamily: "'Montserrat',sans-serif", fontSize: '.7rem', fontWeight: 700, color: '#fff' }}>{i + 1}</div>
                    <div style={{ fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.83rem', color: 'rgba(255,255,255,.85)', lineHeight: 1.6, paddingTop: 3 }}>{step}</div>
                  </div>
                ))}
              </div>

              {/* Itemised Scope & Deliverables Checklist */}
              <h2 style={{ fontFamily: "'Noto Sans TC',sans-serif", fontWeight: 700, fontSize: '1.1rem', color: '#0F2557', marginBottom: 12 }}>
                {isEn ? 'Itemised Engagement Scope Checklist' : isSc ? '服务范围与交付清单（书面报价逐项列明）' : '服務範圍與交付清單（書面報價逐項列明）'}
              </h2>
              <p style={{ fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.84rem', color: '#475569', lineHeight: 1.7, marginBottom: 14 }}>
                {isEn
                  ? 'Before comparing MSO consultants, verify every deliverable and separate government fee in writing:'
                  : isSc
                  ? '比较香港 MSO 牌照顾问报价时，建议逐项核对以下交付范围与另计政府规费：'
                  : '比較香港 MSO 牌照顧問報價時，建議逐項核對以下交付範圍與另計政府規費：'}
              </p>
              <div style={{ border: '1px solid #E2E8F0', marginBottom: 32, overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.84rem' }}>
                  <thead>
                    <tr style={{ background: '#0F2557', color: '#fff', textAlign: 'left' }}>
                      <th style={{ padding: '10px 14px', fontWeight: 700 }}>{isEn ? 'Deliverable / Item' : isSc ? '交付项目' : '交付項目'}</th>
                      <th style={{ padding: '10px 14px', fontWeight: 700 }}>{isEn ? 'Scope Note' : isSc ? '说明' : '說明'}</th>
                      <th style={{ padding: '10px 14px', fontWeight: 700, whiteSpace: 'nowrap' }}>{isEn ? 'Fee Treatment' : isSc ? '收费类别' : '收費類別'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(isEn ? [
                      ['Business Plan & Transaction Flow', 'Tailored to actual remittance / money-changing model, corridors and counterparties', 'Professional fee (quoted)'],
                      ['AML/CFT Policy Manual & Risk Assessment', 'Aligned with AMLO (Cap. 615) and C&ED Guidelines; tailored to business risk', 'Professional fee (quoted)'],
                      ['Fit & Proper & Document Pre-Check', 'Review of director/owner declarations, fund-source evidence and premises suitability', 'Professional fee (quoted)'],
                      ['MSOS Filing & Query Liaison', 'Application compilation, submission coordination and follow-up on Customs enquiries', 'Professional fee (quoted)'],
                      ['Competence Assessment & Interview Prep', 'Study briefing and mock Q&A preparation for eligible senior management candidates', 'Confirmed in written quote'],
                      ['Official C&ED Application Fees', 'HK$3,810 + HK$945 per fit-and-proper person + HK$2,440 per extra premises (eff. 15 May 2026)', 'Paid separately to HKSAR'],
                    ] : isSc ? [
                      ['商业计划书与交易流程', '按实际汇款／货币兑换模式、币种走廊及交易对手度身撰写', '顾问费（书面报价）'],
                      ['AML/CFT 反洗钱政策与风险评估', '对照《打击洗钱条例》（第 615 章）及海关指引编制', '顾问费（书面报价）'],
                      ['适当人选与文件预检', '核对董事／股东声明、资金来源证明及营业处所合规要求', '顾问费（书面报价）'],
                      ['MSOS 递交与海关查询跟进', '整理申请包、协调递交并协助回复海关书面补件查询', '顾问费（书面报价）'],
                      ['能力评核与面谈准备', '向符合资格之高级管理层提供备考指引及模拟问答', '按书面报价列明'],
                      ['香港海关官方规费', 'HK$3,810 + 每名测试人士 HK$945 + 每个额外处所 HK$2,440（2026-05-15 起生效）', '另行缴付予政府'],
                    ] : [
                      ['商業計劃書與交易流程', '按實際匯款／貨幣兌換模式、幣種走廊及交易對手度身撰寫', '顧問費（書面報價）'],
                      ['AML/CFT 反洗錢政策與風險評估', '對照《打擊洗錢條例》（第 615 章）及海關指引編製', '顧問費（書面報價）'],
                      ['適當人選與文件預檢', '核對董事／股東聲明、資金來源證明及營業處所合規要求', '顧問費（書面報價）'],
                      ['MSOS 遞交與海關查詢跟進', '整理申請包、協調遞交並協助回覆海關書面補件查詢', '顧問費（書面報價）'],
                      ['能力評核與面談準備', '向符合資格之高級管理層提供備考指引及模擬問答', '按書面報價列明'],
                      ['香港海關官方規費', 'HK$3,810 + 每名測試人士 HK$945 + 每個額外處所 HK$2,440（2026-05-15 起生效）', '另行繳付予政府'],
                    ]).map(([item, note, fee], i, arr) => (
                      <tr key={i} style={{ borderBottom: i < arr.length - 1 ? '1px solid #E2E8F0' : 'none', background: i % 2 ? '#F8FAFC' : '#fff' }}>
                        <td style={{ padding: '10px 14px', fontWeight: 700, color: '#0F2557' }}>{item}</td>
                        <td style={{ padding: '10px 14px', color: '#334155', lineHeight: 1.6 }}>{note}</td>
                        <td style={{ padding: '10px 14px', color: '#475569', whiteSpace: 'nowrap' }}>{fee}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={{ fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.78rem', color: '#64748B', marginTop: -22, marginBottom: 32, lineHeight: 1.6 }}>
                {isEn
                  ? 'Note: Hong Kong Customs and Excise Department independently decides all licence approvals. No consultant can guarantee approval.'
                  : isSc
                  ? '注：所有牌照审批均由香港海关独立决定，任何顾问均不能保证获批。'
                  : '註：所有牌照審批均由香港海關獨立決定，任何顧問均不能保證獲批。'}
              </p>

              <KeyFacts inset topic="newApp" path="/mso/new-application" locale={locale} />

              {/* FAQ */}
              <h2 style={{ fontFamily: "'Noto Sans TC',sans-serif", fontWeight: 700, fontSize: '1.1rem', color: '#0F2557', marginBottom: 16 }}>
                {isEn ? 'Frequently Asked Questions' : isSc ? '常见问题' : '常見問題'}
              </h2>
              <div style={{ border: '1px solid #E2E8F0' }}>
                {faqs.map((faq, i) => (
                  <details key={i} style={{ borderBottom: i < faqs.length - 1 ? '1px solid #E2E8F0' : 'none' }}>
                    <summary style={{ padding: '16px 20px', fontFamily: "'Noto Sans TC',sans-serif", fontWeight: 700, fontSize: '.88rem', color: '#0F2557', cursor: 'pointer', listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      {faq.question}
                      <span style={{ color: '#EF4444', fontWeight: 700, flexShrink: 0, marginLeft: 12 }}>+</span>
                    </summary>
                    <div style={{ padding: '0 20px 16px', fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.85rem', color: '#334155', lineHeight: 1.8 }}>
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <div style={{ background: '#EF4444', padding: 28, marginBottom: 20 }}>
                <h3 style={{ fontFamily: "'Noto Sans TC',sans-serif", fontWeight: 700, color: '#fff', fontSize: '.95rem', marginBottom: 12 }}>
                  {isEn ? 'Free MSO Application Consultation' : isSc ? '免费MSO申请咨询' : '免費MSO申請諮詢'}
                </h3>
                <p style={{ fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.83rem', color: 'rgba(255,255,255,.85)', lineHeight: 1.7, marginBottom: 16 }}>
                  {isEn ? 'Get a free initial assessment of your MSO application eligibility and timeline.' : isSc ? '免费初步评估您的MSO申请资格及时间表。' : '免費初步評估您的MSO申請資格及時間表。'}
                </p>
                <a href={waHref} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, background: '#fff', color: '#EF4444', padding: '12px 16px', fontFamily: "'Noto Sans TC',sans-serif", fontWeight: 700, fontSize: '.88rem', textDecoration: 'none', width: '100%' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                  {isEn ? 'WhatsApp Free Consult' : isSc ? 'WhatsApp 免费咨询' : 'WhatsApp 免費諮詢'}
                </a>
              </div>
              <div style={{ border: '1px solid #E2E8F0', marginBottom: 20 }}>
                <div style={{ background: '#0F2557', padding: '12px 16px', fontFamily: "'Noto Sans TC',sans-serif", fontWeight: 700, fontSize: '.85rem', color: '#fff' }}>
                  {isEn ? 'Related Services' : isSc ? '相关服务' : '相關服務'}
                </div>
                <div style={{ padding: 16 }}>
                  {[
                    { href: '/mso', label: isEn ? 'MSO Overview' : 'MSO牌照概覽' },
                    { href: '/mso/renewal', label: isEn ? 'MSO Licence Renewal' : locale === 'zh-Hans' ? 'MSO牌照续期' : 'MSO牌照續期' },
                    { href: '/mso/transfer', label: isEn ? 'Buy a Ready-Made MSO' : isSc ? '收购现成MSO公司' : '收購現成MSO公司' },
                    { href: '/compliance', label: isEn ? 'AML Compliance' : 'AML合規' },
                    { href: '/tech', label: isEn ? 'AML System Setup' : 'AML系統設置' },
                    { href: '/corporate', label: isEn ? 'Company Incorporation' : '公司成立' },
                  ].map(link => (
                    <a key={link.href} href={`${isEn ? "/en" : isSc ? "/zh-Hans" : ""}${link.href}`} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 0', borderBottom: '1px solid #F1F5F9', fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.83rem', color: '#0F2557', textDecoration: 'none' }}>
                      <span style={{ color: '#C9A84C' }}>›</span> {link.label}
                    </a>
                  ))}
                </div>
              </div>
              <InquiryForm locale={locale} sourcePage="mso-new-application" waNumber={waNumber} />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} waNumber={waNumber} />
      <style>{`
        @media (max-width: 768px) {
          .mso-new-grid { grid-template-columns: minmax(0,1fr) !important; }
        }
      `}</style>
    </>
  );
}
