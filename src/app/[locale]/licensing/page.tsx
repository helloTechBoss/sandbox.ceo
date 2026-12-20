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
  const isEn = locale === 'en';
  const isSc = locale === 'zh-Hans';
  const lk = isEn ? 'en' : isSc ? 'sc' : 'tc';
  const { title, description, keywords } = await getSeoMeta('licensing', lk, {
    title: isEn ? 'SFC Type 1–9 Licence Application Hong Kong' : isSc ? 'SFC牌照申请香港 | Type 1至9' : 'SFC牌照申請香港 | Type 1至9',
    description: isEn
      ? 'SFC Type 1, 4 and 9 licences, virtual asset (VASP) licensing, TCSP and US MSB/MTL applications, advised by former SFC-regulated professionals.'
      : isSc
      ? '专业处理SFC Type 1、4、9牌照申请、虚拟资产(VASP)牌照、TCSP及美国MSB/MTL跨境金融牌照，由前受SFC规管从业员提供顾问服务。'
      : '專業處理SFC Type 1、4、9牌照申請、虛擬資產(VASP)牌照、TCSP及美國MSB/MTL跨境金融牌照，由前受SFC規管從業員提供顧問服務。',
    keywords: ['SFC牌照', 'Type 1牌照', 'Type 9牌照', 'TCSP牌照', 'MSB牌照', 'MTL牌照', '跨境牌照', '虛擬資產牌照', 'VASP', 'SFC licensing Hong Kong', 'Type 1 SFC licence', 'Type 9 asset management licence', 'cross-border licensing', 'virtual asset licence Hong Kong', 'TCSP licence'],
  });
  return {
    title,
    description,
    keywords,
    alternates: hreflang('/licensing', locale),
    openGraph: openGraphMeta(title, description, '/licensing', locale),
    twitter: { card: 'summary_large_image', title, description },
  };
}

const TAB_KEYS = ['overview', 'sfc', 'hk-other', 'overseas'];

export default async function LicensingPage({ params, searchParams }: {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  const { locale } = await params;
  const { tab } = await searchParams;
  const t = (tc: string, en: string, sc: string) => tri(locale, tc, en, sc);
  const activeTab = tab && TAB_KEYS.includes(tab) ? tab : 'overview';
  const lk = locale === 'en' ? 'en' : locale === 'zh-Hans' ? 'sc' : 'tc';

  const [waNumber, dbFaqs] = await Promise.all([getWhatsappNumber(), getPageFaqsBySubTab('licensing')]);
  const faqsBySubTab: Record<string, { question: string; answer: string }[]> = {};
  for (const f of dbFaqs) {
    const q = f.question as Record<string, string>;
    const a = f.answer as Record<string, string>;
    (faqsBySubTab[f.subTab || 'overview'] ??= []).push({ question: q[lk] || q.tc, answer: a[lk] || a.tc });
  }

  const waMessages: Record<string, string> = {
    overview: t('Hi，我想查詢牌照申請服務', 'Hi, I would like to ask about licence applications', 'Hi，我想咨询牌照申请服务'),
    sfc: t('Hi，我想查詢SFC牌照申請', 'Hi, I would like to ask about an SFC licence', 'Hi，我想咨询SFC牌照申请'),
    'hk-other': t('Hi，我想查詢香港牌照申請', 'Hi, I would like to ask about other Hong Kong licences', 'Hi，我想咨询香港牌照申请'),
    overseas: t('Hi，我想查詢海外牌照', 'Hi, I would like to ask about overseas licences', 'Hi，我想咨询海外牌照'),
  };
  const waHref = waLink(waNumber, waMessages[activeTab]);

  const tabs = [
    { key: 'overview', label: t('概覽', 'Overview', '概览') },
    { key: 'sfc', label: t('SFC 牌照', 'SFC Licence', 'SFC 牌照') },
    { key: 'hk-other', label: t('香港其他牌照', 'Other HK Licences', '香港其他牌照') },
    { key: 'overseas', label: t('海外牌照', 'Overseas', '海外牌照') },
  ];

  return (
    <>
      <OrgJsonLd />
      <ServiceJsonLd
        name={t('SFC牌照申請香港', 'SFC Type 1–9 Licence Application Hong Kong', 'SFC牌照申请香港')}
        description={t('SFC Type 1–9、TCSP、MSB/MTL及跨境金融牌照顧問服務。', 'SFC Type 1–9, TCSP, MSB/MTL and cross-border financial licensing advisory.', 'SFC Type 1–9、TCSP、MSB/MTL及跨境金融牌照顾问服务。')}
        url="/licensing"
      />
      <BreadcrumbJsonLd items={[
        { name: t('主頁', 'Home', '主页'), item: localeUrl('/', locale) },
        { name: t('SFC及跨境牌照', 'SFC & Cross-border Licensing', 'SFC及跨境牌照'), item: localeUrl('/licensing', locale) },
      ]} />
      <FaqPageJsonLd faqs={Object.values(faqsBySubTab).flat()} />
      <SiteHeader locale={locale} waNumber={waNumber} />
      <main>
        <PageHero
          locale={locale}
          eyebrow="Sandbox Licensing"
          title={t('牌照申請服務', 'Licence Application Services', '牌照申请服务')}
          intro={t(
            '先確認您的業務需要哪一種牌照，再準備公司架構、人員及文件。涵蓋香港證監會、其他香港監管機構，以及北美的登記及牌照。',
            'We first confirm which licence your business needs, then prepare the structure, people and documents. We cover the SFC, other Hong Kong regulators, and registrations in North America.',
            '先确认您的业务需要哪一种牌照，再准备公司架构、人员及文件。涵盖香港证监会、其他香港监管机构，以及北美的登记及牌照。')}
          image="https://images.unsplash.com/photo-1507941097613-9f2157b69235?w=1600&q=80"
          waHref={waHref}
        />
        <SubTabNav tabs={tabs} activeTab={activeTab} />

        {activeTab === 'overview' && (
          <>
            <section className="sg-section">
              <div className="sg-wrap">
                <SectionHead title={t('您需要哪一種牌照？', 'Which licence do you need?', '您需要哪一种牌照？')}
                  intro={t('按業務性質選擇。如不確定，WhatsApp 我們簡單說明業務即可。', 'Choose by the type of business. If you are not sure, send us a short WhatsApp message describing it.', '按业务性质选择。如不确定，WhatsApp 我们简单说明业务即可。')} />
                <div className="sg-grid">
                  <OverviewCard href="?tab=sfc" locale={locale} icon="chart" enTitle="SFC licence" title={t('SFC 牌照', 'SFC Licence', 'SFC 牌照')} desc={t('證券、期貨、投資顧問及資產管理等受規管活動。', 'Securities, futures, investment advice, asset management and other regulated activities.', '证券、期货、投资顾问及资产管理等受规管活动。')} />
                  <OverviewCard href={localeHref(locale, '/mso')} locale={locale} icon="transfer" enTitle="MSO licence" title={t('MSO 牌照', 'MSO Licence', 'MSO 牌照')} desc={t('在香港經營貨幣兌換或匯款服務。', 'Running a money changing or remittance service in Hong Kong.', '在香港经营货币兑换或汇款服务。')} />
                  <OverviewCard href="?tab=hk-other" locale={locale} icon="building" enTitle="Other HK licences" title={t('香港其他牌照', 'Other Hong Kong Licences', '香港其他牌照')} desc={t('貴金屬及寶石商、保險中介人及放債人。', 'Precious metals and stones dealers, insurance intermediaries and money lenders.', '贵金属及宝石商、保险中介人及放债人。')} />
                  <OverviewCard href="?tab=overseas" locale={locale} icon="globe" enTitle="Overseas licences" title={t('海外牌照', 'Overseas Licences', '海外牌照')} desc={t('美國 MSB／MTL 及加拿大 MSB，適用於跨境支付公司。', 'US MSB and MTL, and Canada MSB, for cross-border payment firms.', '美国 MSB／MTL 及加拿大 MSB，适用于跨境支付公司。')} />
                </div>
              </div>
            </section>
            <section className="sg-section sg-section--tint">
              <div className="sg-wrap sg-grid">
                <ClientTypeBox title={t('服務客戶類型', 'Who we work with', '服务客户类型')} items={[t('證券、基金及投資顧問公司', 'Securities, fund and advisory firms', '证券、基金及投资顾问公司'), t('MSO 持牌人', 'MSO licensees', 'MSO 持牌人'), t('保險中介人', 'Insurance intermediaries', '保险中介人'), t('放債人', 'Money lenders', '放债人'), t('跨境支付公司', 'Cross-border payment firms', '跨境支付公司')]} />
                <ClientTypeBox title={t('我們負責的工作', 'What we take care of', '我们负责的工作')} items={[t('確認適用牌照及申請資格', 'Confirming the right licence and your eligibility', '确认适用牌照及申请资格'), t('檢視公司架構及關鍵人員', 'Reviewing the structure and key people', '检视公司架构及关键人员'), t('準備業務計劃及政策文件', 'Preparing the business plan and policies', '准备业务计划及政策文件'), t('跟進監管機構的查詢', 'Following up on the regulator\'s questions', '跟进监管机构的查询'), t('獲批後的合規支援', 'Compliance support after approval', '获批后的合规支援')]} />
              </div>
            </section>
          </>
        )}

        {activeTab === 'sfc' && (
          <div className="sg-wrap sg-tab">
            <div>
              <Lead>{t(
                '在香港進行受規管的證券及期貨活動，須先取得證監會牌照。證監會會審視公司架構、負責人員的資歷及業務計劃，並決定審批時間及結果。',
                'You need an SFC licence before carrying on regulated securities and futures activities in Hong Kong. The SFC looks at your structure, your responsible officers and your business plan, and decides the timing and the outcome.',
                '在香港进行受规管的证券及期货活动，须先取得证监会牌照。证监会会审视公司架构、负责人员的资历及业务计划，并决定审批时间及结果。')}</Lead>
              <GroupTitle>{t('SFC 受規管活動', 'SFC regulated activities', 'SFC 受规管活动')}</GroupTitle>
              <SvcItem icon="chart" title={t('第 1 類：證券交易', 'Type 1: Dealing in Securities', '第 1 类：证券交易')} enSub="Type 1 – Dealing in Securities" desc={t('適用於證券經紀及交易商。', 'For securities brokers and dealers.', '适用于证券经纪及交易商。')} />
              <SvcItem icon="transfer" title={t('第 2 類：期貨合約交易', 'Type 2: Dealing in Futures Contracts', '第 2 类：期货合约交易')} enSub="Type 2 – Dealing in Futures Contracts" desc={t('適用於從事商品及金融期貨交易的公司。', 'For firms dealing in commodity and financial futures.', '适用于从事商品及金融期货交易的公司。')} />
              <SvcItem icon="chat" title={t('第 4 類：就證券提供意見', 'Type 4: Advising on Securities', '第 4 类：就证券提供意见')} enSub="Type 4 – Advising on Securities" desc={t('適用於就證券提供投資意見的公司。', 'For firms that give investment advice on securities.', '适用于就证券提供投资意见的公司。')} />
              <SvcItem icon="chat" title={t('第 5 類：就期貨合約提供意見', 'Type 5: Advising on Futures Contracts', '第 5 类：就期货合约提供意见')} enSub="Type 5 – Advising on Futures Contracts" desc={t('適用於就期貨合約提供意見的公司。', 'For firms that give advice on futures contracts.', '适用于就期货合约提供意见的公司。')} />
              <SvcItem icon="briefcase" title={t('第 9 類：提供資產管理', 'Type 9: Asset Management', '第 9 类：提供资产管理')} enSub="Type 9 – Asset Management" desc={t('適用於管理客戶資產的基金經理及投資組合經理。', 'For fund managers and portfolio managers who manage client assets.', '适用于管理客户资产的基金经理及投资组合经理。')} />
            </div>
            <div className="sg-side">
              <WaCta locale={locale} href={waHref} label={t('WhatsApp 查詢 SFC 牌照', 'WhatsApp us about SFC', 'WhatsApp 咨询 SFC 牌照')} />
              <ClientTypeBox title={t('哪些企業需要 SFC 牌照', 'Who needs an SFC licence', '哪些企业需要 SFC 牌照')} items={[t('證券經紀及交易商', 'Securities brokers and dealers', '证券经纪及交易商'), t('期貨經紀', 'Futures brokers', '期货经纪'), t('投資顧問公司', 'Investment advisers', '投资顾问公司'), t('基金管理公司', 'Fund managers', '基金管理公司'), t('資產管理公司', 'Asset managers', '资产管理公司')]} />
              <ProcessBar locale={locale} steps={[t('資格評估', 'Eligibility check', '资格评估'), t('準備文件', 'Prepare documents', '准备文件'), t('遞交證監會', 'Submit to the SFC', '递交证监会'), t('回覆查詢', 'Answer the SFC\'s questions', '回复查询'), t('證監會作出決定', 'SFC decision', '证监会作出决定')]} />
              <FaqBlock locale={locale} faqs={faqsBySubTab['sfc']} />
            </div>
          </div>
        )}

        {activeTab === 'hk-other' && (
          <div className="sg-wrap sg-tab">
            <div>
              <Lead>{t(
                '不同行業各有監管機構及申請要求。我們協助貴金屬及寶石商、保險中介人及放債人準備登記或牌照申請。',
                'Each industry has its own regulator and application rules. We help precious metals and stones dealers, insurance intermediaries and money lenders prepare their registration or licence application.',
                '不同行业各有监管机构及申请要求。我们协助贵金属及宝石商、保险中介人及放债人准备登记或牌照申请。')}</Lead>
              <GroupTitle>{t('牌照類別', 'Licence types', '牌照类别')}</GroupTitle>
              <SvcItem icon="shield" title={t('貴金屬及寶石交易商註冊（DPMS）', 'Dealers in Precious Metals and Stones (DPMS)', '贵金属及宝石交易商注册（DPMS）')} enSub="Dealers in Precious Metals and Stones" desc={t('根據《打擊洗錢條例》，從事貴金屬、寶石或貴重產品交易的商戶須向香港海關註冊。', 'Under the AMLO, businesses dealing in precious metals, precious stones or precious products must register with Hong Kong Customs (C&ED).', '根据《打击洗钱条例》，从事贵金属、宝石或贵重产品交易的商户须向香港海关注册。')} />
              <SvcItem icon="users" title={t('保險中介人牌照', 'Insurance Intermediary Licence', '保险中介人牌照')} enSub="Insurance Authority (IA)" desc={t('向保險業監管局申請個人或公司的保險代理、經紀牌照。', 'Individual and company licences for insurance agents and brokers, issued by the Insurance Authority.', '向保险业监管局申请个人或公司的保险代理、经纪牌照。')} />
              <SvcItem icon="briefcase" title={t('放債人牌照', 'Money Lenders Licence', '放债人牌照')} enSub="Money Lenders Ordinance (Cap. 163)" desc={t('根據《放債人條例》（第 163 章），在香港經營放債業務須領取牌照。', 'Required under the Money Lenders Ordinance (Cap. 163) to run a money lending business in Hong Kong.', '根据《放债人条例》（第 163 章），在香港经营放债业务须领取牌照。')} />
            </div>
            <div className="sg-side">
              <WaCta locale={locale} href={waHref} label={t('WhatsApp 查詢香港牌照', 'WhatsApp us about HK licences', 'WhatsApp 咨询香港牌照')} />
              <ClientTypeBox title={t('服務客戶', 'Who this is for', '服务客户')} items={[t('貴金屬及寶石商', 'Precious metals and stones dealers', '贵金属及宝石商'), t('保險代理及經紀', 'Insurance agents and brokers', '保险代理及经纪'), t('放債業務公司', 'Money lending firms', '放债业务公司')]} />
              <ProcessBar locale={locale} steps={[t('初步諮詢', 'First consultation', '初步咨询'), t('準備文件', 'Prepare documents', '准备文件'), t('遞交申請', 'Submit the application', '递交申请'), t('監管機構審查', 'Regulator\'s review', '监管机构审查'), t('監管機構作出決定', 'Regulator\'s decision', '监管机构作出决定')]} />
              <FaqBlock locale={locale} faqs={faqsBySubTab['hk-other']} />
            </div>
          </div>
        )}

        {activeTab === 'overseas' && (
          <div className="sg-wrap sg-tab">
            <div>
              <Lead>{t(
                '在美國經營匯款業務，一般須先向 FinCEN 作聯邦登記，再按營運所在州份領取牌照。加拿大則由 FINTRAC 負責登記。',
                'A US money transmission business generally needs federal registration with FinCEN, then licences in the states where it operates. In Canada, registration is with FINTRAC.',
                '在美国经营汇款业务，一般须先向 FinCEN 作联邦登记，再按营运所在州份领取牌照。加拿大则由 FINTRAC 负责登记。')}</Lead>
              <GroupTitle>{t('海外牌照服務', 'Overseas licence services', '海外牌照服务')}</GroupTitle>
              <SvcItem icon="globe" title={t('美國 MSB 聯邦登記（FinCEN）', 'US Federal MSB Registration (FinCEN)', '美国 MSB 联邦登记（FinCEN）')} enSub="US MSB Registration – FinCEN" desc={t('貨幣服務業務須向美國財政部轄下的 FinCEN 登記。', 'Money services businesses must register with FinCEN, part of the US Treasury.', '货币服务业务须向美国财政部辖下的 FinCEN 登记。')} />
              <SvcItem icon="doc" title={t('美國州級匯款牌照（MTL）', 'US State Money Transmitter Licences (MTL)', '美国州级汇款牌照（MTL）')} enSub="US Money Transmitter Licence" desc={t('按目標州份規劃及準備申請。各州的要求、費用及時間差異很大。', 'Planning and preparing applications for your target states. Requirements, fees and timing differ widely by state.', '按目标州份规划及准备申请。各州的要求、费用及时间差异很大。')} />
              <SvcItem icon="globe" title={t('加拿大 MSB 登記（FINTRAC）', 'Canada MSB Registration (FINTRAC)', '加拿大 MSB 登记（FINTRAC）')} enSub="Canada MSB – FINTRAC" desc={t('按加拿大財長於 2026 年 12 月 7 日的指示，FINTRAC 已暫停接納新登記；現有登記仍可續期及更新資料。我們協助現有登記公司，並為重新開放作準備。', 'On the Finance Minister\'s direction of 7 December 2026, FINTRAC has temporarily stopped adding new registrations. Existing ones can still be renewed or updated. We support registered businesses and help others prepare for reopening.', '按加拿大财长于 2026 年 12 月 7 日的指示，FINTRAC 已暂停接纳新登记；现有登记仍可续期及更新资料。我们协助现有登记公司，并为重新开放作准备。')} />
              <p className="sg-note">
                {t('加拿大資料來源：', 'Source for Canada: ', '加拿大资料来源：')}
                <a href="https://fintrac-canafe.canada.ca/msb-esm/register-inscrire/reg-ins-eng" target="_blank" rel="noopener noreferrer">FINTRAC</a>
                {t('（2026 年 12 月 19 日查閱）', ' (checked 19 December 2026)', '（2026 年 12 月 19 日查阅）')}
              </p>
            </div>
            <div className="sg-side">
              <WaCta locale={locale} href={waHref} label={t('WhatsApp 查詢海外牌照', 'WhatsApp us about overseas', 'WhatsApp 咨询海外牌照')} />
              <ClientTypeBox title={t('涵蓋範圍', 'What we cover', '涵盖范围')} items={[t('FinCEN 聯邦登記', 'FinCEN federal registration', 'FinCEN 联邦登记'), t('美國各州 MTL 規劃', 'State-by-state MTL planning', '美国各州 MTL 规划'), t('加拿大 FINTRAC', 'Canada: FINTRAC', '加拿大 FINTRAC')]} />
              <ProcessBar locale={locale} steps={[t('評估目標市場', 'Review your target markets', '评估目标市场'), t('設立公司', 'Set up the entity', '设立公司'), t('聯邦登記', 'Federal registration', '联邦登记'), t('州級牌照申請', 'State licence applications', '州级牌照申请'), t('持續合規', 'Ongoing compliance', '持续合规')]} />
              <FaqBlock locale={locale} faqs={faqsBySubTab['overseas']} />
            </div>
          </div>
        )}

        <EnquirySection locale={locale} sourcePage="licensing" waNumber={waNumber} />
      </main>
      <SiteFooter locale={locale} waNumber={waNumber} />
    </>
  );
}
