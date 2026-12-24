export const revalidate = 604800;
import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { getWhatsappNumber } from '@/lib/cached';
import { hreflang, localeUrl } from '@/lib/seo';
import { WebPageJsonLd, BreadcrumbJsonLd } from '@/components/JsonLd';
import { tri, type Locale } from '@/components/ServiceUI';

type Text = [tc: string, en: string, sc: string];
const SECTIONS: { title: Text; body?: Text[]; list?: Text[] }[] = [
  {
    title: ['適用範圍', 'Scope', '适用范围'],
    body: [
      ['本條款適用於 Tech Boss Limited（以 Sandbox Group 名義營運，下稱「本公司」）的網站，以及合規顧問、牌照申請、企業服務及合規科技服務。如另有簽署服務協議，並與本條款不一致，以服務協議為準。', 'These terms apply to the website of Tech Boss Limited, trading as Sandbox Group ("the Company"), and to its compliance, licensing, corporate and compliance technology services. If a signed service agreement says something different, the agreement prevails.', '本条款适用于 Tech Boss Limited（以 Sandbox Group 名义营运，下称「本公司」）的网站，以及合规顾问、牌照申请、企业服务及合规科技服务。如另有签署服务协议，并与本条款不一致，以服务协议为准。'],
    ],
  },
  {
    title: ['服務性質', 'Nature of the services', '服务性质'],
    body: [
      ['本公司的服務屬顧問性質，並非法律意見。如需法律意見，請諮詢律師。牌照、註冊及簽證申請由有關監管機構或政府部門決定，本公司不保證結果或審批時間。', 'Our services are advisory and are not legal advice. For legal advice, please consult a solicitor. The relevant regulator or government department decides licence, registration and visa applications, and the Company does not guarantee the outcome or the timing.', '本公司的服务属顾问性质，并非法律意见。如需法律意见，请咨询律师。牌照、注册及签证申请由有关监管机构或政府部门决定，本公司不保证结果或审批时间。'],
    ],
  },
  {
    title: ['網站資訊', 'Website information', '网站信息'],
    body: [
      ['網站內容只供一般參考，法規及政府費用可能更改。作出決定前，請向我們或有關機構確認最新要求。', 'Website content is general information only, and rules and government fees can change. Please confirm the current position with us or the relevant authority before acting on it.', '网站内容只供一般参考，法规及政府费用可能更改。作出决定前，请向我们或有关机构确认最新要求。'],
    ],
  },
  {
    title: ['收費及付款', 'Fees and payment', '收费及付款'],
    body: [
      ['服務費於服務協議或報價中列明。除非另有協議，費用須於服務開始前繳付。政府費用及第三方費用除特別註明外另計。如需額外服務，本公司會另行收費。', 'Fees are set out in the service agreement or quotation. Unless agreed otherwise, they are payable before work starts. Government and third-party fees are extra unless stated. Additional services are charged separately.', '服务费于服务协议或报价中列明。除非另有协议，费用须于服务开始前缴付。政府费用及第三方费用除特别注明外另计。如需额外服务，本公司会另行收费。'],
      ['網上付款由 Stripe 處理。付款後，您須提交辦理服務所需的資料。如需更改或取消訂單，請盡快聯絡我們。', 'Online payments are processed by Stripe. After paying, you will need to submit the information required for the service. To change or cancel an order, please contact us as soon as possible.', '网上付款由 Stripe 处理。付款后，您须提交办理服务所需的资料。如需更改或取消订单，请尽快联络我们。'],
    ],
  },
  {
    title: ['客戶責任', 'Your responsibilities', '客户责任'],
    body: [
      ['您須提供真實、完整及最新的資料，並及時回覆查詢。資料不全或延誤可能影響申請進度。', 'You must give us information that is true, complete and up to date, and answer questions promptly. Missing or late information can delay an application.', '您须提供真实、完整及最新的资料，并及时回复查询。资料不全或延误可能影响申请进度。'],
    ],
  },
  {
    title: ['保密', 'Confidentiality', '保密'],
    body: [
      ['本公司對客戶資料保密，只會在辦理您委託的服務、由受託服務供應商處理資料、得到您同意，或法律要求時披露。詳情見私隱政策。', 'We keep client information confidential. We disclose it only to carry out the work you have asked for, through providers that process data for us, with your consent, or where the law requires it. The Privacy Policy gives details.', '本公司对客户资料保密，只会在办理您委托的服务、由受托服务供应商处理资料、得到您同意，或法律要求时披露。详情见隐私政策。'],
    ],
  },
  {
    title: ['責任限制', 'Limitation of liability', '责任限制'],
    body: [
      ['在法律允許的最大範圍內，本公司對間接、附帶或相應而生的損失概不負責，責任上限為相關服務的已付費用。', 'To the fullest extent the law allows, the Company is not liable for indirect, incidental or consequential losses, and its liability is limited to the fees paid for the relevant service.', '在法律允许的最大范围内，本公司对间接、附带或相应而生的损失概不负责，责任上限为相关服务的已付费用。'],
    ],
  },
  {
    title: ['適用法律', 'Governing law', '适用法律'],
    body: [
      ['本條款受香港特別行政區法律管轄，爭議由香港法院處理。', 'These terms are governed by the laws of the Hong Kong SAR, and disputes are dealt with by the Hong Kong courts.', '本条款受香港特别行政区法律管辖，争议由香港法院处理。'],
    ],
  },
];

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: tri(locale, ...(['服務條款', 'Terms of Service', '服务条款'] as Text)),
    description: tri(locale, ...(['使用 Sandbox Group 網站及服務的條款。', 'Terms for using the Sandbox Group website and services.', '使用 Sandbox Group 网站及服务的条款。'] as Text)),
    alternates: hreflang('/terms', locale),
  };
}

export default async function TermsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const tx = (text: Text) => tri(locale, ...text);
  const waNumber = await getWhatsappNumber();

  return (
    <>
      <WebPageJsonLd
        name={tx(['服務條款', 'Terms of Service', '服务条款'])}
        description={tx(['使用 Sandbox Group 網站及服務的條款。', 'Terms for using the Sandbox Group website and services.', '使用 Sandbox Group 网站及服务的条款。'])}
        url={localeUrl('/terms', locale)}
        inLanguage={locale}
        dateModified="2026-12-19"
      />
      <BreadcrumbJsonLd items={[
        { name: tx(['主頁', 'Home', '主页']), item: localeUrl('/', locale) },
        { name: tx(['服務條款', 'Terms of Service', '服务条款']), item: localeUrl('/terms', locale) },
      ]} />
      <SiteHeader locale={locale} waNumber={waNumber} />
      <main>
        <section className="sg-hero">
          <div className="sg-wrap" style={{ padding: '52px 24px' }}>
            <h1 className="sg-hero__title">{tx(['服務條款', 'Terms of Service', '服务条款'])}</h1>
            <p className="sg-hero__intro">{tx(['最後更新：2026 年 12 月 19 日', 'Last updated: 19 December 2026', '最后更新：2026 年 12 月 19 日'])}</p>
          </div>
        </section>
        <div className="sg-legal">
          {SECTIONS.map(s => (
            <section key={s.title[1]}>
              <h2>{tx(s.title)}</h2>
              {s.body?.map(b => <p key={b[1]}>{tx(b)}</p>)}
              {s.list && <ul>{s.list.map(l => <li key={l[1]}>{tx(l)}</li>)}</ul>}
            </section>
          ))}
          <h2>{tx(['聯絡我們', 'Contact us', '联络我们'])}</h2>
          <p>
            Tech Boss Limited (Sandbox Group)<br />
            {tx(['香港九龍灣臨興街21號美羅中心二期10樓1002B室', 'Room 1002B, 10/F, Metro Centre II, 21 Lam Hing Street, Kowloon Bay, Hong Kong', '香港九龙湾临兴街21号美罗中心二期10楼1002B室'])}<br />
            {tx(['電郵', 'Email', '电邮'])}: <a href="mailto:hello@sandbox.ceo">hello@sandbox.ceo</a><br />
            WhatsApp: <a href={`https://wa.me/${waNumber.replace(/\D/g, '')}`}>+852 9231 8254</a>
          </p>
        </div>
      </main>
      <SiteFooter locale={locale} waNumber={waNumber} />
    </>
  );
}
