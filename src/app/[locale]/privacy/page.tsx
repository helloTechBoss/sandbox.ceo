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
    title: ['適用範圍', 'Who this covers', '适用范围'],
    body: [
      ['本政策說明 Tech Boss Limited（以 Sandbox Group 名義營運，下稱「我們」）如何處理透過 www.sandbox.ceo 及相關服務收集的個人資料。', 'This policy explains how Tech Boss Limited, trading as Sandbox Group ("we"), handles personal data collected through www.sandbox.ceo and our services.', '本政策说明 Tech Boss Limited（以 Sandbox Group 名义营运，下称「我们」）如何处理通过 www.sandbox.ceo 及相关服务收集的个人资料。'],
    ],
  },
  {
    title: ['我們收集的資料', 'What we collect', '我们收集的资料'],
    list: [
      ['查詢：姓名、電話號碼、電郵地址、所查詢的服務及訊息內容。', 'Enquiries: your name, phone number, email address, the service you ask about and your message.', '咨询：姓名、电话号码、电邮地址、所咨询的服务及信息内容。'],
      ['會員登記及訂單：姓名、電郵地址、電話號碼、已選服務及付款狀態。', 'Member registration and orders: your name, email address, phone number, the services chosen and payment status.', '会员注册及订单：姓名、电邮地址、电话号码、已选服务及付款状态。'],
      ['服務文件：付款後為辦理服務而提交的公司資料及身份證明等文件。', 'Service documents: company details, identity documents and other files you submit after payment so we can carry out the service.', '服务文件：付款后为办理服务而提交的公司资料及身份证明等文件。'],
      ['網站使用：瀏覽頁面、裝置及瀏覽器資料，以及是否按下 WhatsApp 連結。', 'Website use: pages visited, device and browser information, and whether you click a WhatsApp link.', '网站使用：浏览页面、设备及浏览器资料，以及是否按下 WhatsApp 链接。'],
    ],
  },
  {
    title: ['使用目的', 'How we use it', '使用目的'],
    body: [
      ['我們使用資料以回覆查詢、提供所需服務、處理訂單及付款、發送與服務有關的通知、改善網站，以及符合法律及監管要求。', 'We use your data to answer enquiries, provide the services you ask for, process orders and payments, send service notices, improve the website, and meet legal and regulatory requirements.', '我们使用资料以回复咨询、提供所需服务、处理订单及付款、发送与服务有关的通知、改善网站，以及符合法律及监管要求。'],
      ['未經您同意，我們不會把您的個人資料用於直接促銷。', 'We will not use your personal data for direct marketing without your consent.', '未经您同意，我们不会把您的个人资料用于直接促销。'],
    ],
  },
  {
    title: ['為我們處理資料的服務供應商', 'Providers that process data for us', '为我们处理资料的服务供应商'],
    body: [
      ['以下供應商會因應其服務處理部分資料，部分可能位於香港以外地區：', 'These providers handle some data in order to deliver their service. Some may be outside Hong Kong:', '以下供应商会因应其服务处理部分资料，部分可能位于香港以外地区：'],
    ],
    list: [
      ['Stripe：處理網上付款。您的信用卡資料直接交予 Stripe，我們不會儲存完整卡號。', 'Stripe: online payments. Your card details go directly to Stripe, and we do not store full card numbers.', 'Stripe：处理网上付款。您的信用卡资料直接交予 Stripe，我们不会储存完整卡号。'],
      ['Google Analytics：統計網站使用情況，會使用 Cookie。', 'Google Analytics: website usage statistics. It uses cookies.', 'Google Analytics：统计网站使用情况，会使用 Cookie。'],
      ['Google Fonts：載入網頁字型時會接收您的 IP 地址。', 'Google Fonts: receives your IP address when page fonts load.', 'Google Fonts：载入网页字体时会接收您的 IP 地址。'],
      ['Resend：發送確認及通知電郵。', 'Resend: sends confirmation and notification emails.', 'Resend：发送确认及通知电邮。'],
      ['Vercel 及雲端資料庫供應商：寄存網站、上載文件及記錄。', 'Vercel and our cloud database provider: host the website, uploaded files and records.', 'Vercel 及云端数据库供应商：托管网站、上传文件及记录。'],
      ['WhatsApp：當您選擇以 WhatsApp 聯絡我們時，訊息亦受 WhatsApp 的條款規管。', 'WhatsApp: if you choose to message us there, WhatsApp\'s own terms also apply.', 'WhatsApp：当您选择以 WhatsApp 联络我们时，信息亦受 WhatsApp 的条款规管。'],
    ],
  },
  {
    title: ['其他披露', 'Other disclosure', '其他披露'],
    body: [
      ['我們不會出售您的個人資料。除上述供應商外，我們只會在辦理您委託的服務（例如向監管機構或公司註冊處遞交申請）、得到您同意，或法律要求時披露資料。', 'We do not sell your personal data. Apart from the providers above, we disclose it only to carry out work you have asked for (such as filing with a regulator or the Companies Registry), with your consent, or where the law requires it.', '我们不会出售您的个人资料。除上述供应商外，我们只会在办理您委托的服务（例如向监管机构或公司注册处递交申请）、得到您同意，或法律要求时披露资料。'],
    ],
  },
  {
    title: ['Cookie', 'Cookies', 'Cookie'],
    body: [
      ['網站使用 Google Analytics 的 Cookie 統計瀏覽情況，並在您的瀏覽器儲存會員登記狀態。您可在瀏覽器設定中封鎖或刪除 Cookie，網站主要內容仍可瀏覽。', 'The site uses Google Analytics cookies to measure visits, and stores your member sign-in details in your browser. You can block or delete these in your browser settings and still read the site.', '网站使用 Google Analytics 的 Cookie 统计浏览情况，并在您的浏览器储存会员登录状态。您可在浏览器设置中封锁或删除 Cookie，网站主要内容仍可浏览。'],
    ],
  },
  {
    title: ['保障及保留', 'Security and retention', '保障及保留'],
    body: [
      ['我們採取合理的技術及管理措施保護個人資料。客戶資料一般於服務結束後保留七年，以符合法律及業務需要。', 'We take reasonable technical and organisational measures to protect personal data. Client records are generally kept for seven years after a service ends, to meet legal and business needs.', '我们采取合理的技术及管理措施保护个人资料。客户资料一般于服务结束后保留七年，以符合法律及业务需要。'],
    ],
  },
  {
    title: ['您的權利', 'Your rights', '您的权利'],
    body: [
      ['根據《個人資料（私隱）條例》（第 486 章），您有權查閱及更正我們持有的個人資料。請以下列方式聯絡我們提出要求。', 'Under the Personal Data (Privacy) Ordinance (Cap. 486), you may ask to see and correct the personal data we hold about you. Use the contact details below to make a request.', '根据《个人资料（私隐）条例》（第 486 章），您有权查阅及更正我们持有的个人资料。请以下列方式联络我们提出要求。'],
    ],
  },
];

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: tri(locale, ...(['私隱政策', 'Privacy Policy', '隐私政策'] as Text)),
    description: tri(locale, ...(['Sandbox Group 如何收集、使用及保護您的個人資料。', 'How Sandbox Group collects, uses and protects your personal data.', 'Sandbox Group 如何收集、使用及保护您的个人资料。'] as Text)),
    alternates: hreflang('/privacy', locale),
  };
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const tx = (text: Text) => tri(locale, ...text);
  const waNumber = await getWhatsappNumber();

  return (
    <>
      <WebPageJsonLd
        name={tx(['私隱政策', 'Privacy Policy', '隐私政策'])}
        description={tx(['Sandbox Group 如何收集、使用及保護您的個人資料。', 'How Sandbox Group collects, uses and protects your personal data.', 'Sandbox Group 如何收集、使用及保护您的个人资料。'])}
        url={localeUrl('/privacy', locale)}
        inLanguage={locale}
        dateModified="2026-12-19"
      />
      <BreadcrumbJsonLd items={[
        { name: tx(['主頁', 'Home', '主页']), item: localeUrl('/', locale) },
        { name: tx(['私隱政策', 'Privacy Policy', '隐私政策']), item: localeUrl('/privacy', locale) },
      ]} />
      <SiteHeader locale={locale} waNumber={waNumber} />
      <main>
        <section className="sg-hero">
          <div className="sg-wrap" style={{ padding: '52px 24px' }}>
            <h1 className="sg-hero__title">{tx(['私隱政策', 'Privacy Policy', '隐私政策'])}</h1>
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
