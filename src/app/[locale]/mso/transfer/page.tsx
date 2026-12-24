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

const FORMS_URL = 'https://eservices.customs.gov.hk/MSOS/common/forms';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';
  const isSc = locale === 'zh-Hans';
  const lk = isEn ? 'en' : isSc ? 'sc' : 'tc';
  const { title, description, keywords } = await getSeoMeta('mso-transfer', lk, {
    title: isEn ? 'Buy Ready-Made Hong Kong MSO: Form 4 Guide' : isSc ? '购买现成香港MSO牌照｜尽调与表格4指南' : '購買現成香港MSO牌照｜盡調與表格4指南',
    description: isEn
      ? 'Buy or sell a ready-made HK MSO company safely: compliance checks, Form 4 (HK$945/person), Form 6 filing & acquisition vs new licence quote.'
      : isSc
      ? '收购或出售香港现成MSO牌照公司：合规尽职调查、海关表格4（每人HK$945）及表格6具报，对比收购与新申请，WhatsApp 询价。'
      : '收購或出售香港現成MSO牌照公司：合規盡職調查、海關表格4（每人HK$945）及表格6具報，對比收購與新申請，WhatsApp 詢價。',
    keywords: ['ready made MSO licence Hong Kong', 'buy MSO licence Hong Kong', 'MSO company for sale Hong Kong', 'MSO licence transfer', 'MSO acquisition', '收購MSO牌照', 'MSO牌照轉讓', '現成MSO公司', '收购MSO牌照', 'MSO牌照转让'],
  });
  return {
    title,
    description,
    keywords,
    alternates: hreflang('/mso/transfer', locale),
    openGraph: openGraphMeta(title, description, '/mso/transfer', locale),
    twitter: { card: 'summary_large_image', title, description },
  };
}

const FAQ_EN = [
  { question: 'Can I buy a ready-made MSO licence in Hong Kong?', answer: 'In practice, a "ready-made MSO" means acquiring a company that already holds a Hong Kong MSO licence. A new partner, director or ultimate owner must be added through an application to Hong Kong Customs (Form 4, Application for adding Licensee\'s Partners / Directors / Ultimate Owners), and changes in particulars are notified using Form 6. Source: Hong Kong Customs MSO forms page.' },
  { question: 'Is buying an existing MSO faster than a new application?', answer: 'It can be, but not always. The incoming directors and owners still need Customs approval, and the target company must have a clean compliance record. We compare both routes for your case before you commit.' },
  { question: 'What should a buyer check before acquiring an MSO company?', answer: 'Licence status and expiry date, compliance and inspection history, AML/CFT policies and records, customer and transaction profile, premises, bank accounts, and any outstanding Customs matters. We carry out this due diligence and report the risks to you.' },
  { question: 'Do you help sellers of MSO companies?', answer: 'Yes. We advise both buyers and sellers, including preparing the compliance file a buyer will review and coordinating the Customs filings after completion.' },
];

const FAQ_TC = [
  { question: '可以在香港購買現成MSO牌照嗎？', answer: '實際上，「現成MSO」是指收購一間已持有香港MSO牌照的公司。新合夥人、董事或最終擁有人須向香港海關申請加入（表格4：申請加入新的持牌人合夥人／董事／最終擁有人），其他詳情改變則以表格6具報。資料來源：香港海關MSO表格網頁。' },
  { question: '收購現有MSO會否比申請新牌更快？', answer: '可能會，但不一定。新董事及最終擁有人仍須獲海關批准，目標公司亦須有良好合規記錄。我們會先比較兩種方案，再由您決定。' },
  { question: '買方收購MSO公司前應查核甚麼？', answer: '牌照狀況及到期日、合規及巡查紀錄、AML/CFT政策及紀錄、客戶及交易概況、營業地點、銀行賬戶，以及有否未完結的海關事宜。我們會進行盡職調查並向您匯報風險。' },
  { question: '你們也協助出售MSO公司的賣方嗎？', answer: '會。我們為買賣雙方提供顧問服務，包括準備買方需審閱的合規文件，以及在交易完成後協調向海關的申請及具報。' },
];

const FAQ_SC = [
  { question: '可以在香港购买现成MSO牌照吗？', answer: '实际上，「现成MSO」是指收购一间已持有香港MSO牌照的公司。新合伙人、董事或最终拥有人须向香港海关申请加入（表格4：申请加入新的持牌人合伙人／董事／最终拥有人），其他详情改变则以表格6具报。资料来源：香港海关MSO表格网页。' },
  { question: '收购现有MSO会否比申请新牌更快？', answer: '可能会，但不一定。新董事及最终拥有人仍须获海关批准，目标公司亦须有良好合规记录。我们会先比较两种方案，再由您决定。' },
  { question: '买方收购MSO公司前应查核什么？', answer: '牌照状况及到期日、合规及巡查记录、AML/CFT政策及记录、客户及交易概况、营业地点、银行账户，以及有否未完结的海关事宜。我们会进行尽职调查并向您汇报风险。' },
  { question: '你们也协助出售MSO公司的卖方吗？', answer: '会。我们为买卖双方提供顾问服务，包括准备买方需审阅的合规文件，以及在交易完成后协调向海关的申请及具报。' },
];

const CHECKLIST_EN = ['Due diligence on the target MSO company', 'Share purchase agreement coordination with lawyers', 'Form 4 application to Customs for new directors / ultimate owners (fit-and-proper)', 'Form 6 notification of other changes in particulars', 'Post-completion update of AML/CFT policies, compliance officer and MLRO', 'Staff AML training and record keeping'];
const CHECKLIST_TC = ['目標MSO公司盡職調查', '與律師協調股份買賣協議', '向海關遞交表格4，申請加入新董事／最終擁有人（適當人選評核）', '以表格6具報其他詳情改變', '交易完成後更新AML/CFT政策、合規主任及MLRO', '員工AML培訓及紀錄保存'];
const CHECKLIST_SC = ['目标MSO公司尽职调查', '与律师协调股份买卖协议', '向海关递交表格4，申请加入新董事／最终拥有人（适当人选评核）', '以表格6具报其他详情改变', '交易完成后更新AML/CFT政策、合规主任及MLRO', '员工AML培训及记录保存'];

export default async function MsoTransferPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const isEn = locale === 'en';
  const isSc = locale === 'zh-Hans';
  const waNumber = await getWhatsappNumber();
  const waHref = `https://wa.me/${waNumber.replace(/\D/g, '')}?text=${encodeURIComponent(isEn ? 'Hi, I would like to ask about buying or selling an MSO company' : isSc ? 'Hi，我想咨询MSO牌照转让／收购服务' : 'Hi，我想查詢MSO牌照轉讓／收購服務')}`;
  const faqs = isEn ? FAQ_EN : isSc ? FAQ_SC : FAQ_TC;
  const checklist = isEn ? CHECKLIST_EN : isSc ? CHECKLIST_SC : CHECKLIST_TC;

  return (
    <>
      <OrgJsonLd />
      <ServiceJsonLd
        name={isEn ? 'MSO Company Acquisition & Transfer Advisory Hong Kong' : isSc ? 'MSO牌照公司收购及转让顾问' : 'MSO牌照公司收購及轉讓顧問'}
        description={isEn ? 'Advice for buyers and sellers of Hong Kong MSO companies: due diligence, share purchase coordination and Customs filings for new directors and owners.' : isSc ? '为香港MSO公司买卖双方提供尽职调查、股份买卖协调及新董事／最终拥有人的海关申请。' : '為香港MSO公司買賣雙方提供盡職調查、股份買賣協調及新董事／最終擁有人的海關申請。'}
        url="/mso/transfer"
      />
      <BreadcrumbJsonLd items={[
        { name: isEn ? 'Home' : isSc ? '主页' : '主頁', item: localeUrl('/', locale) },
        { name: isEn ? 'MSO Licensing' : 'MSO牌照', item: localeUrl('/mso', locale) },
        { name: isEn ? 'Acquisition & Transfer' : isSc ? '收购及转让' : '收購及轉讓', item: localeUrl('/mso/transfer', locale) },
      ]} />
      <FaqPageJsonLd faqs={faqs} />
      <SiteHeader locale={locale} waNumber={waNumber} />
      <main>
        {/* Hero */}
        <div style={{ background: '#0F2557', padding: '56px 0', position: 'relative', overflow: 'hidden' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://images.unsplash.com/photo-1507941097613-9f2157b69235?w=1600&q=80" alt="" aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 52%', zIndex: 0 }} width={1600} height={985} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(105deg,rgba(9,26,62,.94) 0%,rgba(9,26,62,.87) 55%,rgba(9,26,62,.5) 100%)', zIndex: 1 }} />
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 2 }}>
            <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: '.65rem', fontWeight: 700, letterSpacing: '.2em', color: '#C9A84C', textTransform: 'uppercase', marginBottom: 10 }}>
              SANDBOX MSO
            </p>
            <h1 style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: 'clamp(1.8rem,4vw,2.8rem)', color: '#fff', letterSpacing: '.02em', marginBottom: 8 }}>
              {isEn ? 'Ready-Made MSO Licence: Acquisition & Transfer' : isSc ? '收购现成MSO牌照公司' : '收購現成MSO牌照公司'}
            </h1>
            <p style={{ fontFamily: "'Noto Sans TC',sans-serif", fontSize: '1rem', color: '#C9A84C', fontWeight: 700, marginBottom: 10 }}>
              {isEn ? 'Advice for Buyers and Sellers' : isSc ? '为买卖双方提供顾问服务' : '為買賣雙方提供顧問服務'}
            </p>
            <p style={{ fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.88rem', color: 'rgba(255,255,255,.6)', maxWidth: 560, lineHeight: 1.85 }}>
              {isEn
                ? 'If you want to buy a ready-made MSO company in Hong Kong (often searched as buy MSO company Hong Kong), acquiring a licensed company is an alternative to a new application. New directors and owners still need Hong Kong Customs approval, so careful due diligence comes first.'
                : isSc
                ? '收购香港持牌找换公司（现成MSO牌照公司），可作为申请新牌以外的另一选择。新董事及最终拥有人仍须获香港海关批准，因此须先做好尽职调查。'
                : '收購香港持牌找換公司（現成MSO牌照公司），可作為申請新牌以外的另一選擇。新董事及最終擁有人仍須獲香港海關批准，因此須先做好盡職調查。'}
            </p>
          </div>
        </div>

        <section style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 360px', gap: 48, alignItems: 'start' }} className="mso-transfer-grid">

            {/* Main content */}
            <div>
              {/* Key rule box */}
              <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderLeft: '4px solid #C9A84C', padding: '16px 20px', marginBottom: 32 }}>
                <div style={{ fontFamily: "'Noto Sans TC',sans-serif", fontWeight: 700, fontSize: '.88rem', color: '#0F2557', marginBottom: 6 }}>
                  {isEn ? 'New owners need Customs approval' : isSc ? '新东主须获海关批准' : '新東主須獲海關批准'}
                </div>
                <div style={{ fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.83rem', color: '#334155', lineHeight: 1.7 }}>
                  {isEn
                    ? 'Adding a partner, director or ultimate owner to an MSO licensee requires an application to Hong Kong Customs (Form 4); other changes in particulars are notified with Form 6.'
                    : isSc
                    ? 'MSO持牌人加入新合伙人、董事或最终拥有人，须向香港海关申请（表格4）；其他详情改变以表格6具报。'
                    : 'MSO持牌人加入新合夥人、董事或最終擁有人，須向香港海關申請（表格4）；其他詳情改變以表格6具報。'}{' '}
                  <a href={FORMS_URL} target="_blank" rel="noopener noreferrer" style={{ color: '#0F2557', fontWeight: 700 }}>
                    {isEn ? 'Source: Hong Kong Customs MSO forms' : isSc ? '来源：香港海关MSO表格' : '來源：香港海關MSO表格'}
                  </a>
                </div>
              </div>

              {/* Transfer checklist */}
              <h2 style={{ fontFamily: "'Noto Sans TC',sans-serif", fontWeight: 700, fontSize: '1.1rem', color: '#0F2557', marginBottom: 16 }}>
                {isEn ? 'How an MSO Acquisition Works' : isSc ? 'MSO收购流程' : 'MSO收購流程'}
              </h2>
              <div style={{ border: '1px solid #E2E8F0', marginBottom: 32 }}>
                {checklist.map((item, i, arr) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '12px 16px', borderBottom: i < arr.length - 1 ? '1px solid #F1F5F9' : 'none' }}>
                    <span style={{ color: '#EF4444', fontWeight: 700, flexShrink: 0 }}>✓</span>
                    <span style={{ fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.88rem', color: '#334155' }}>{item}</span>
                  </div>
                ))}
              </div>

              <KeyFacts inset topic="transfer" path="/mso/transfer" locale={locale} />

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
                  {isEn ? 'Buying or Selling an MSO?' : isSc ? '想买卖MSO公司？' : '想買賣MSO公司？'}
                </h3>
                <p style={{ fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.83rem', color: 'rgba(255,255,255,.85)', lineHeight: 1.7, marginBottom: 16 }}>
                  {isEn ? 'WhatsApp us to compare acquisition with a new application for your business.' : isSc ? 'WhatsApp 我们，比较收购与申请新牌哪个更适合您。' : 'WhatsApp 我們，比較收購與申請新牌哪個更適合您。'}
                </p>
                <a href={waHref} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, background: '#fff', color: '#EF4444', padding: '12px 16px', fontFamily: "'Noto Sans TC',sans-serif", fontWeight: 700, fontSize: '.88rem', textDecoration: 'none', width: '100%' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                  {isEn ? 'WhatsApp Us Now' : isSc ? '立即 WhatsApp' : '立即 WhatsApp'}
                </a>
              </div>
              <div style={{ border: '1px solid #E2E8F0', marginBottom: 20 }}>
                <div style={{ background: '#0F2557', padding: '12px 16px', fontFamily: "'Noto Sans TC',sans-serif", fontWeight: 700, fontSize: '.85rem', color: '#fff' }}>
                  {isEn ? 'Related Services' : isSc ? '相关服务' : '相關服務'}
                </div>
                <div style={{ padding: 16 }}>
                  {[
                    { href: '/mso', label: isEn ? 'MSO Overview' : 'MSO牌照概覽' },
                    { href: '/mso/new-application', label: isEn ? 'New Licence vs Buying' : isSc ? '新牌申请 vs 收购对比' : '新牌申請 vs 收購對比' },
                    { href: '/insights/hk-ready-made-mso-acquisition-due-diligence-checklist-2026', label: isEn ? 'Due Diligence Checklist' : isSc ? '现成MSO尽调清单' : '現成MSO盡調清單' },
                    { href: '/mso/renewal', label: isEn ? 'MSO Licence Renewal' : isSc ? 'MSO牌照续期' : 'MSO牌照續期' },
                    { href: '/compliance', label: isEn ? 'AML Compliance' : 'AML合規' },
                    { href: '/tech', label: isEn ? 'AML System Setup' : 'AML系統設置' },
                  ].map(link => (
                    <a key={link.href} href={`${isEn ? "/en" : isSc ? "/zh-Hans" : ""}${link.href}`} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 0', borderBottom: '1px solid #F1F5F9', fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.83rem', color: '#0F2557', textDecoration: 'none' }}>
                      <span style={{ color: '#C9A84C' }}>›</span> {link.label}
                    </a>
                  ))}
                </div>
              </div>
              <InquiryForm locale={locale} sourcePage="mso-transfer" waNumber={waNumber} />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} waNumber={waNumber} />
      <style>{`
        @media (max-width: 768px) {
          .mso-transfer-grid { grid-template-columns: minmax(0,1fr) !important; }
        }
      `}</style>
    </>
  );
}
