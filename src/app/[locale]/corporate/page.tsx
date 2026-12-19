export const dynamic = 'force-dynamic';
import type { Metadata } from 'next';
import { getWhatsappNumber, getPageFaqsBySubTab } from '@/lib/cached';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import SubTabNav from '@/components/SubTabNav';
import { OrgJsonLd, ServiceJsonLd, BreadcrumbJsonLd, FaqPageJsonLd } from '@/components/JsonLd';
import { hreflang, localeUrl, openGraphMeta } from '@/lib/seo';
import { prisma } from '@/lib/prisma';
import { getSeoMeta } from '@/lib/getSeoMeta';
import { localisePrice, publicPackages } from '@/lib/content-filter';
import {
  ClientTypeBox, EnquirySection, FaqBlock, GroupTitle, Lead, OverviewCard, PageHero, PkgCard, ProcessBar, SectionHead, SvcItem, WaCta,
  localeHref, tri, waLink, type Locale,
} from '@/components/ServiceUI';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const lk = locale === 'en' ? 'en' : locale === 'zh-Hans' ? 'sc' : 'tc';
  const { title, description, keywords } = await getSeoMeta('corporate', lk, {
    title: tri(locale, '香港公司成立及秘書服務', 'Company Incorporation & Secretary, Hong Kong', '香港公司成立及秘书服务'),
    description: tri(locale,
      '香港公司成立、公司秘書、簿記及報稅、周年申報、公司撤銷、人才招聘及簽證服務，持牌TCSP企業服務提供商。',
      'Hong Kong company incorporation, company secretary, bookkeeping and tax filing, annual returns, deregistration, recruitment and visas from a TCSP-licensed provider.',
      '香港公司成立、公司秘书、记账及报税、周年申报、公司撤销、人才招聘及签证服务，持牌TCSP企业服务提供商。'),
    keywords: ['香港公司成立', '公司秘書', '簿記', '報稅', '周年申報', '企業服務', 'TCSP牌照', '撤銷公司', '香港開公司', 'Hong Kong company incorporation', 'company secretary Hong Kong', 'bookkeeping Hong Kong', 'TCSP licence', 'company deregistration Hong Kong', 'annual return filing'],
  });
  return {
    title,
    description,
    keywords,
    alternates: hreflang('/corporate', locale),
    openGraph: openGraphMeta(title, description, '/corporate', locale),
    twitter: { card: 'summary_large_image', title, description },
  };
}

const TAB_KEYS = ['overview', 'incorporation', 'comsec', 'accounting', 'deregistration', 'hr'];

export default async function CorporatePage({ params, searchParams }: {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  const { locale } = await params;
  const { tab } = await searchParams;
  const t = (tc: string, en: string, sc: string) => tri(locale, tc, en, sc);
  const activeTab = tab && TAB_KEYS.includes(tab) ? tab : 'overview';
  const lk = locale === 'en' ? 'en' : locale === 'zh-Hans' ? 'sc' : 'tc';

  const [waNumber, dbFaqs, dbPackages] = await Promise.all([
    getWhatsappNumber(),
    getPageFaqsBySubTab('corporate'),
    prisma.package.findMany({ where: { group: { in: ['C', 'E'] } }, orderBy: [{ group: 'asc' }, { order: 'asc' }] }).catch(() => []),
  ]);
  const wa = (tc: string, en: string, sc: string) => waLink(waNumber, t(tc, en, sc));
  const waHref = wa('Hi，我想查詢企業服務', 'Hi, I would like to ask about corporate services', 'Hi，我想咨询企业服务');

  const faqsBySubTab: Record<string, { question: string; answer: string }[]> = {};
  for (const f of dbFaqs) {
    const q = f.question as Record<string, string>;
    const a = f.answer as Record<string, string>;
    (faqsBySubTab[f.subTab || 'overview'] ??= []).push({ question: q[lk] || q.tc, answer: a[lk] || a.tc });
  }
  const accountingPlans = publicPackages(dbPackages);
  const monthly = (amount: string) => localisePrice(`${amount}/月`, lk);

  const tabs = [
    { key: 'overview', label: t('概覽', 'Overview', '概览') },
    { key: 'incorporation', label: t('公司成立', 'Incorporation', '公司注册') },
    { key: 'comsec', label: t('公司秘書', 'Company Secretary', '公司秘书') },
    { key: 'accounting', label: t('會計及稅務', 'Accounting & Tax', '会计及税务') },
    { key: 'deregistration', label: t('撤銷登記', 'Deregistration', '撤销登记') },
    { key: 'hr', label: t('人才及簽證', 'HR & Visa', '人才及签证') },
  ];

  return (
    <>
      <OrgJsonLd />
      <ServiceJsonLd
        name={t('香港公司成立及秘書服務', 'Company Incorporation & Secretary Services Hong Kong', '香港公司成立及秘书服务')}
        description={t('香港公司成立、秘書、會計、報稅及人才服務。', 'Company incorporation, secretary, accounting, tax filing and talent services in Hong Kong.', '香港公司成立、秘书、会计、报税及人才服务。')}
        url="/corporate"
      />
      <BreadcrumbJsonLd items={[
        { name: t('主頁', 'Home', '主页'), item: localeUrl('/', locale) },
        { name: t('企業服務', 'Corporate Services', '企业服务'), item: localeUrl('/corporate', locale) },
      ]} />
      <FaqPageJsonLd faqs={Object.values(faqsBySubTab).flat()} />
      <SiteHeader locale={locale} waNumber={waNumber} />
      <main>
        <PageHero
          locale={locale}
          eyebrow="Sandbox Corporate · TCSP TC011116"
          title={t('企業及商業服務', 'Corporate & Business Services', '企业及商业服务')}
          intro={t(
            '由成立公司、委任公司秘書、簿記報稅，到招聘及簽證，一個團隊跟進。適合初創企業、中小企及來港發展的海外公司。',
            'One team for setting up a company, the company secretary, bookkeeping and tax, hiring and visas. For startups, SMEs and overseas companies coming to Hong Kong.',
            '由成立公司、委任公司秘书、记账报税，到招聘及签证，一个团队跟进。适合初创企业、中小企及来港发展的海外公司。')}
          image="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=80"
          waHref={waHref}
        />
        <SubTabNav tabs={tabs} activeTab={activeTab} />

        {activeTab === 'overview' && (
          <>
            <section className="sg-section">
              <div className="sg-wrap">
                <SectionHead title={t('由開業到日常營運', 'From setup to day-to-day running', '由开业到日常营运')}
                  intro={t('選擇您目前需要的服務，其他項目可日後再加。', 'Pick what you need now and add the rest later.', '选择您目前需要的服务，其他项目可日后再加。')} />
                <div className="sg-grid">
                  <OverviewCard href="?tab=incorporation" locale={locale} icon="building" enTitle="Incorporation" title={t('公司成立', 'Company Incorporation', '公司注册')} desc={t('成立香港有限公司，並處理商業登記及法定文件。', 'Set up a Hong Kong limited company, with business registration and statutory documents.', '成立香港有限公司，并处理商业登记及法定文件。')} />
                  <OverviewCard href="?tab=comsec" locale={locale} icon="doc" enTitle="Company secretary" title={t('公司秘書', 'Company Secretary', '公司秘书')} desc={t('根據《公司條例》（第 622 章）提供法定公司秘書服務。', 'Statutory company secretary services under the Companies Ordinance (Cap. 622).', '根据《公司条例》（第 622 章）提供法定公司秘书服务。')} />
                  <OverviewCard href="?tab=accounting" locale={locale} icon="chart" enTitle="Accounting & tax" title={t('會計及稅務', 'Accounting & Tax', '会计及税务')} desc={t('簿記、財務報表及報稅表遞交服務。', 'Bookkeeping, financial statements and tax return filing.', '记账、财务报表及报税表递交服务。')} />
                  <OverviewCard href="?tab=deregistration" locale={locale} icon="refresh" enTitle="Deregistration" title={t('公司撤銷登記', 'Company Deregistration', '公司撤销登记')} desc={t('妥善結束不再營運的公司，避免持續的申報責任。', 'Close a company you no longer need, so filing duties do not keep running.', '妥善结束不再营运的公司，避免持续的申报责任。')} />
                  <OverviewCard href="?tab=hr" locale={locale} icon="users" enTitle="HR & visa" title={t('人才招聘及簽證', 'Recruitment & Visas', '人才招聘及签证')} desc={t('合規人才搜尋及香港工作簽證申請。', 'Compliance recruitment and Hong Kong work visa applications.', '合规人才搜寻及香港工作签证申请。')} />
                </div>
              </div>
            </section>
            <section className="sg-section sg-section--navy">
              <div className="sg-wrap">
                <SectionHead title={t('先了解價錢？', 'Want to see prices first?', '先了解价钱？')}
                  intro={t('報價頁列出各項服務的收費，並可索取會計報價；可網上付款的項目在服務市場。', 'The quotation page lists our fees and lets you request an accounting quote. Services you can pay for online are in the Marketplace.', '报价页列出各项服务的收费，并可索取会计报价；可网上付款的项目在服务市场。')} />
                <div className="sg-actions">
                  <a className="sg-btn sg-btn--red" href={localeHref(locale, '/packages')}>{t('瀏覽服務市場', 'Browse the Marketplace', '浏览服务市场')}</a>
                  <a className="sg-btn sg-btn--ghost" href={localeHref(locale, '/quotation/corporate')}>{t('收費及報價', 'Fees and quotation', '收费及报价')}</a>
                </div>
              </div>
            </section>
          </>
        )}

        {activeTab === 'incorporation' && (
          <div className="sg-wrap sg-tab">
            <div>
              <Lead>{t(
                '有限公司的股東責任以其出資額為限，是在香港營商最常用的公司形式。我們處理由查核名稱到領取證書的整個過程。',
                'In a limited company, shareholders are liable only up to what they put in, which is why it is the usual choice for doing business in Hong Kong. We handle the process from the name check to the certificates.',
                '有限公司的股东责任以其出资额为限，是在香港营商最常用的公司形式。我们处理由查核名称到领取证书的整个过程。')}</Lead>
              <GroupTitle>{t('成立服務', 'Incorporation services', '成立服务')}</GroupTitle>
              <SvcItem icon="building" title={t('香港有限公司成立', 'Hong Kong Limited Company Formation', '香港有限公司成立')} enSub="Hong Kong Limited Company Incorporation" desc={t('向公司註冊處登記私人有限公司，包括公司章程及法定文件。', 'Registering a private limited company with the Companies Registry, including the articles of association and statutory documents.', '向公司注册处登记私人有限公司，包括公司章程及法定文件。')} />
              <SvcItem icon="doc" title={t('公司秘書服務', 'Company Secretary', '公司秘书服务')} enSub="Company Secretarial" desc={t('按《公司條例》要求擔任法定公司秘書，處理周年申報及政府通知。', 'Acting as the company secretary required by the Companies Ordinance, and handling annual filings and official notices.', '按《公司条例》要求担任法定公司秘书，处理周年申报及政府通知。')} />
              <SvcItem icon="shield" title={t('TCSP 牌照申請', 'TCSP Licence Application', 'TCSP 牌照申请')} enSub="Trust or Company Service Provider Licence" desc={t('向他人提供公司成立或秘書服務的公司，須根據《打擊洗錢條例》領取此牌照。', 'The AMLO licence needed by firms that provide company formation or secretarial services to others.', '向他人提供公司成立或秘书服务的公司，须根据《打击洗钱条例》领取此牌照。')} />
              <SvcItem icon="transfer" title={t('股權轉讓及收購', 'Share Transfer & Acquisition', '股权转让及收购')} enSub="Share Transfer & Acquisition" desc={t('準備股權轉讓文件、處理印花稅及向監管機構作出通知。', 'Transfer documents, stamp duty and the notices that follow a change of ownership.', '准备股权转让文件、处理印花税及向监管机构作出通知。')} />
              <GroupTitle>{t('收費套餐', 'Packages', '收费套餐')}</GroupTitle>
              <div className="sg-prices">
                <PkgCard locale={locale} name={t('基礎', 'Basic', '基础')} price="HK$1,800" features={[t('公司成立申請', 'Company registration', '公司成立申请'), t('股本安排', 'Share capital set-up', '股本安排'), t('公司章程', 'Articles of association', '公司章程'), t('電子公司文件', 'Electronic company documents', '电子公司文件')]} />
                <PkgCard locale={locale} highlight name={t('標準', 'Standard', '标准')} price="HK$3,200" features={[t('基礎套餐全部內容', 'Everything in Basic', '基础套餐全部内容'), t('首年公司秘書', 'First-year company secretary', '首年公司秘书'), t('商業登記', 'Business registration', '商业登记'), t('首年周年申報表', 'First annual return', '首年周年申报表')]} />
                <PkgCard locale={locale} name={t('高級', 'Premium', '高级')} price="HK$5,500" features={[t('標準套餐全部內容', 'Everything in Standard', '标准套餐全部内容'), t('銀行開戶協助', 'Help with opening a bank account', '银行开户协助'), t('虛擬辦公室', 'Virtual office', '虚拟办公室'), t('合規初步諮詢', 'First compliance consultation', '合规初步咨询')]} />
              </div>
            </div>
            <div className="sg-side">
              <WaCta locale={locale} href={wa('Hi，我想查詢公司成立服務', 'Hi, I would like to ask about company incorporation', 'Hi，我想咨询公司成立服务')} label={t('WhatsApp 查詢公司成立', 'WhatsApp us to set up a company', 'WhatsApp 咨询公司成立')} />
              <ClientTypeBox title={t('適合對象', 'Who this suits', '适合对象')} items={[t('初創企業及創業者', 'Startups and entrepreneurs', '初创企业及创业者'), t('進入香港市場的海外公司', 'Overseas companies entering Hong Kong', '进入香港市场的海外公司'), t('金融科技及支付公司', 'Fintech and payment firms', '金融科技及支付公司'), t('資產管理公司', 'Asset managers', '资产管理公司'), t('貿易公司', 'Trading companies', '贸易公司')]} />
              <ProcessBar locale={locale} steps={[t('查核公司名稱', 'Company name check', '查核公司名称'), t('準備文件', 'Prepare documents', '准备文件'), t('遞交公司註冊處', 'Submit to the Companies Registry', '递交公司注册处'), t('領取公司註冊證書', 'Certificate of Incorporation issued', '领取公司注册证书'), t('商業登記及銀行開戶', 'Business registration and bank account', '商业登记及银行开户')]} />
              <FaqBlock locale={locale} faqs={faqsBySubTab['incorporation']} />
            </div>
          </div>
        )}

        {activeTab === 'comsec' && (
          <div className="sg-wrap sg-tab">
            <div>
              <Lead>{t(
                '根據《公司條例》（第 622 章），每間香港有限公司都必須委任公司秘書，負責法定記錄及申報，並非老闆的私人助理。',
                'Under the Companies Ordinance (Cap. 622), every Hong Kong limited company must have a company secretary. The role looks after statutory records and filings. It is not a personal assistant.',
                '根据《公司条例》（第 622 章），每间香港有限公司都必须委任公司秘书，负责法定记录及申报，并非老板的私人助理。')}</Lead>
              <GroupTitle>{t('秘書服務', 'Secretarial services', '秘书服务')}</GroupTitle>
              <SvcItem icon="calendar" title={t('周年申報表遞交', 'Annual Return Filing', '周年申报表递交')} enSub="Annual Return (Form NAR1)" desc={t('準時向公司註冊處遞交周年申報表（NAR1）。', 'Filing the annual return (Form NAR1) with the Companies Registry on time.', '准时向公司注册处递交周年申报表（NAR1）。')} />
              <SvcItem icon="refresh" title={t('商業登記證續期', 'Business Registration Renewal', '商业登记证续期')} enSub="Business Registration Renewal" desc={t('向稅務局辦理一年或三年期商業登記證續期。', 'One-year or three-year certificate renewal with the Inland Revenue Department.', '向税务局办理一年或三年期商业登记证续期。')} />
              <SvcItem icon="user" title={t('重要控制人登記冊', 'Significant Controllers Register', '重要控制人登记册')} enSub="Significant Controllers Register (SCR)" desc={t('按《公司條例》要求備存及更新登記冊。', 'Keeping and updating the register required by the Companies Ordinance.', '按《公司条例》要求备存及更新登记册。')} />
              <SvcItem icon="users" title={t('董事及秘書變更', 'Director & Secretary Changes', '董事及秘书变更')} enSub="Director & Secretary Changes" desc={t('準備及遞交委任、辭任及資料變更的法定表格。', 'Preparing and filing the forms for appointments, resignations and changes of details.', '准备及递交委任、辞任及资料变更的法定表格。')} />
              <GroupTitle>{t('月費計劃', 'Monthly plans', '月费计划')}</GroupTitle>
              <div className="sg-prices">
                <PkgCard locale={locale} name={t('基礎', 'Basic', '基础')} price={monthly('HK$350')} features={[t('周年申報表遞交', 'Annual return filing', '周年申报表递交'), t('商業登記證續期', 'Business registration renewal', '商业登记证续期'), t('重要控制人登記冊', 'Significant Controllers Register', '重要控制人登记册')]} />
                <PkgCard locale={locale} highlight name={t('精英', 'Elite', '精英')} price={monthly('HK$680')} features={[t('基礎計劃全部內容', 'Everything in Basic', '基础计划全部内容'), t('董事／秘書變更', 'Director and secretary changes', '董事／秘书变更'), t('董事會決議', 'Board resolutions', '董事会决议'), t('註冊地址', 'Registered address', '注册地址')]} />
                <PkgCard locale={locale} name={t('高級', 'Premium', '高级')} price={monthly('HK$1,200')} features={[t('精英計劃全部內容', 'Everything in Elite', '精英计划全部内容'), t('無限次董事會決議', 'Unlimited board resolutions', '无限次董事会决议'), t('股份轉讓文件', 'Share transfer documents', '股份转让文件'), t('優先處理', 'Priority handling', '优先处理')]} />
              </div>
            </div>
            <div className="sg-side">
              <WaCta locale={locale} href={wa('Hi，我想查詢公司秘書服務', 'Hi, I would like to ask about company secretary services', 'Hi，我想咨询公司秘书服务')} label={t('WhatsApp 查詢公司秘書', 'WhatsApp us about a secretary', 'WhatsApp 咨询公司秘书')} />
              <ClientTypeBox title={t('法定要求', 'What the law requires', '法定要求')} items={[t('周年申報表：公司成立周年日起 42 日內', 'Annual return: within 42 days of the incorporation anniversary', '周年申报表：公司成立周年日起 42 日内'), t('商業登記證：到期前續期', 'Business registration: renew before expiry', '商业登记证：到期前续期'), t('重要控制人登記冊：資料變更後更新', 'Significant Controllers Register: update after any change', '重要控制人登记册：资料变更后更新'), t('須有香港註冊地址', 'A registered address in Hong Kong', '须有香港注册地址')]} />
              <FaqBlock locale={locale} faqs={faqsBySubTab['comsec']} />
            </div>
          </div>
        )}

        {activeTab === 'accounting' && (
          <div className="sg-wrap sg-tab">
            <div>
              <Lead>{t(
                '根據《稅務條例》第 51C 條，在香港營業的企業須保存足夠的業務記錄最少 7 年。我們協助您整理日常賬目、編製財務報表及準時報稅。',
                'Under section 51C of the Inland Revenue Ordinance, businesses in Hong Kong must keep sufficient records for at least 7 years. We help you keep the books in order, prepare financial statements and file tax returns on time.',
                '根据《税务条例》第 51C 条，在香港营业的企业须保存足够的业务记录最少 7 年。我们协助您整理日常账目、编制财务报表及准时报税。')}</Lead>
              <GroupTitle>{t('服務內容', 'What we do', '服务内容')}</GroupTitle>
              <SvcItem icon="book" title={t('簿記', 'Bookkeeping', '记账')} enSub="Bookkeeping" desc={t('整理收支單據、記錄交易及核對銀行賬目。費用按每月交易量報價。', 'Sorting receipts, recording transactions and reconciling bank accounts. Quoted on your monthly volume.', '整理收支单据、记录交易及核对银行账目。费用按每月交易量报价。')} />
              <SvcItem icon="chart" title={t('管理賬目及財務報表', 'Management Accounts & Financial Statements', '管理账目及财务报表')} enSub="Management Accounts & Financial Statements" desc={t('編製管理賬目及年度財務報表，讓您清楚掌握業務狀況。', 'Management accounts and annual financial statements, so you can see how the business is doing.', '编制管理账目及年度财务报表，让您清楚掌握业务状况。')} />
              <SvcItem icon="doc" title={t('報稅及稅務代理', 'Tax Filing & Representation', '报税及税务代理')} enSub="Tax Filing & Representation" desc={t('準備利得稅報稅表、稅務計算及僱主報稅表，並回覆稅務局查詢。', 'Profits tax returns, tax computations and employer\'s returns, plus replies to Inland Revenue Department queries.', '准备利得税报税表、税务计算及雇主报税表，并回复税务局查询。')} />
              {accountingPlans.length > 0 && (
                <>
                  <GroupTitle>{t('收費', 'Fees', '收费')}</GroupTitle>
                  <div className="sg-prices">
                    {accountingPlans.map(p => {
                      const name = p.name as Record<string, string>;
                      return <PkgCard key={p.id} locale={locale} name={name[lk] || name.tc} price={localisePrice(p.price, lk)} features={[]} />;
                    })}
                  </div>
                </>
              )}
            </div>
            <div className="sg-side">
              <WaCta locale={locale} href={wa('Hi，我想查詢會計及稅務服務', 'Hi, I would like to ask about accounting and tax services', 'Hi，我想咨询会计及税务服务')} label={t('WhatsApp 查詢會計服務', 'WhatsApp us about accounting', 'WhatsApp 咨询会计服务')} />
              <ClientTypeBox title={t('重要日期', 'Key dates', '重要日期')} items={[t('利得稅報稅表：一般為發出後 1 個月內', 'Profits tax return: usually within 1 month of issue', '利得税报税表：一般为发出后 1 个月内'), t('僱主報稅表：每年 4 月發出', 'Employer\'s return: issued each April', '雇主报税表：每年 4 月发出'), t('業務記錄：保存最少 7 年', 'Business records: keep for at least 7 years', '业务记录：保存最少 7 年')]} />
              <ProcessBar locale={locale} steps={[t('了解業務及交易量', 'Understand your business and volume', '了解业务及交易量'), t('確認服務及報價', 'Agree the service and fee', '确认服务及报价'), t('收集單據', 'Collect the documents', '收集单据'), t('處理賬目', 'Prepare the accounts', '处理账目'), t('準時遞交', 'File on time', '准时递交')]} />
              <FaqBlock locale={locale} faqs={faqsBySubTab['accounting']} />
            </div>
          </div>
        )}

        {activeTab === 'deregistration' && (
          <div className="sg-wrap sg-tab">
            <div>
              <Lead>{t(
                '不再營運的公司應主動申請撤銷註冊。單單停止營業而不處理，公司仍有申報及稅務責任。',
                'If a company is no longer needed, it should apply to be deregistered. Simply stopping business leaves its filing and tax duties running.',
                '不再营运的公司应主动申请撤销注册。单单停止营业而不处理，公司仍有申报及税务责任。')}</Lead>
              <GroupTitle>{t('撤銷登記服務', 'Deregistration services', '撤销登记服务')}</GroupTitle>
              <SvcItem icon="doc" title={t('撤銷註冊申請', 'Deregistration Application', '撤销注册申请')} enSub="Deregistration (Companies Registry)" desc={t('準備法定文件，向公司註冊處遞交申請並跟進。', 'Preparing the statutory documents, applying to the Companies Registry and following up.', '准备法定文件，向公司注册处递交申请并跟进。')} />
              <SvcItem icon="users" title={t('成員同意文件', 'Members\' Approval', '成员同意文件')} enSub="Members' Approval" desc={t('草擬全體成員同意撤銷註冊的文件。', 'Drafting the documents recording that all members agree to deregister.', '草拟全体成员同意撤销注册的文件。')} />
              <SvcItem icon="chart" title={t('稅務局不反對通知書', 'Inland Revenue Notice of No Objection', '税务局不反对通知书')} enSub="Notice of No Objection (IRD)" desc={t('處理未完成的報稅事宜，並向稅務局申請所需的不反對通知書。', 'Clearing outstanding returns and applying to the Inland Revenue Department for the notice you need before deregistering.', '处理未完成的报税事宜，并向税务局申请所需的不反对通知书。')} />
              <SvcItem icon="globe" title={t('新加坡公司稅務結算', 'Singapore Tax Clearance', '新加坡公司税务结算')} enSub="IRAS Tax Clearance (Singapore)" desc={t('協助結束營運的新加坡公司處理 IRAS 稅務結算及取消 GST 登記。', 'Help with IRAS tax clearance and GST cancellation for Singapore companies that are closing.', '协助结束营运的新加坡公司处理 IRAS 税务结算及取消 GST 登记。')} />
            </div>
            <div className="sg-side">
              <WaCta locale={locale} href={wa('Hi，我想查詢公司撤銷登記', 'Hi, I would like to ask about company deregistration', 'Hi，我想咨询公司撤销登记')} label={t('WhatsApp 查詢撤銷登記', 'WhatsApp us about closing', 'WhatsApp 咨询撤销登记')} />
              <ClientTypeBox title={t('申請條件', 'Before you can apply', '申请条件')} items={[t('公司已停止營運', 'The company has stopped operating', '公司已停止营运'), t('沒有未清償債項', 'No outstanding debts', '没有未清偿债项'), t('沒有進行中的法律程序', 'No ongoing legal proceedings', '没有进行中的法律程序'), t('稅款已結清', 'All taxes settled', '税款已结清'), t('全體成員同意', 'All members agree', '全体成员同意')]} />
              <ProcessBar locale={locale} steps={[t('清理資產及債項', 'Clear assets and debts', '清理资产及债项'), t('取得成員同意', 'Obtain members\' approval', '取得成员同意'), t('申請稅務局不反對通知書', 'Apply for the IRD notice', '申请税务局不反对通知书'), t('遞交公司註冊處', 'Apply to the Companies Registry', '递交公司注册处'), t('刊憲及撤銷註冊', 'Gazette notice and deregistration', '刊宪及撤销注册')]} />
              <FaqBlock locale={locale} faqs={faqsBySubTab['deregistration']} />
            </div>
          </div>
        )}

        {activeTab === 'hr' && (
          <div className="sg-wrap sg-tab">
            <div>
              <Lead>{t(
                '受監管行業的關鍵人員，其資歷直接影響牌照申請及日後的監管表現。我們協助您招聘合規人才，並處理來港工作的簽證。',
                'In regulated industries, the people in key roles directly affect licence applications and later supervision. We help you hire compliance staff and handle visas for those coming to work in Hong Kong.',
                '受监管行业的关键人员，其资历直接影响牌照申请及日后的监管表现。我们协助您招聘合规人才，并处理来港工作的签证。')}</Lead>
              <GroupTitle>{t('人才及簽證服務', 'Recruitment and visa services', '人才及签证服务')}</GroupTitle>
              <SvcItem icon="users" title={t('合規人才招聘', 'Compliance Recruitment', '合规人才招聘')} enSub="Compliance Recruitment & Executive Search" desc={t('為持牌機構及 MSO 物色合規主管、洗錢報告主任、KYC 分析員及合規主任。', 'Finding heads of compliance, MLROs, KYC analysts and compliance officers for licensed firms and MSOs.', '为持牌机构及 MSO 物色合规主管、洗钱报告主任、KYC 分析员及合规主任。')} />
              <SvcItem icon="briefcase" title={t('一般就業政策（GEP）簽證', 'General Employment Policy (GEP) Visa', '一般就业政策（GEP）签证')} enSub="General Employment Policy (GEP)" desc={t('協助海外專業人士申請來港工作，包括準備文件及與入境事務處聯絡。', 'For overseas professionals coming to work in Hong Kong, including documents and contact with the Immigration Department.', '协助海外专业人士申请来港工作，包括准备文件及与入境事务处联络。')} />
              <SvcItem icon="globe" title={t('輸入內地人才計劃（ASMTP）', 'Admission Scheme for Mainland Talents (ASMTP)', '输入内地人才计划（ASMTP）')} enSub="Admission Scheme for Mainland Talents and Professionals" desc={t('協助僱主為內地專業人士申請來港工作。', 'For employers bringing Mainland professionals to work in Hong Kong.', '协助雇主为内地专业人士申请来港工作。')} />
              <SvcItem icon="user" title={t('高才通及優才計劃', 'Top Talent Pass & Quality Migrant Schemes', '高才通及优才计划')} enSub="TTPS & QMAS" desc={t('評估申請資格、整理證明文件及遞交申請。是否批准由入境事務處決定。', 'Checking eligibility, organising evidence and submitting the application. The Immigration Department decides the outcome.', '评估申请资格、整理证明文件及递交申请。是否批准由入境事务处决定。')} />
            </div>
            <div className="sg-side">
              <WaCta locale={locale} href={wa('Hi，我想查詢人才及簽證服務', 'Hi, I would like to ask about recruitment and visas', 'Hi，我想咨询人才及签证服务')} label={t('WhatsApp 查詢人才及簽證', 'WhatsApp us about HR & visas', 'WhatsApp 咨询人才及签证')} />
              <ClientTypeBox title={t('招聘職位', 'Roles we recruit for', '招聘职位')} items={[t('合規主管／洗錢報告主任', 'Head of Compliance / MLRO', '合规主管／洗钱报告主任'), t('KYC 分析員', 'KYC analysts', 'KYC 分析员'), t('合規主任', 'Compliance officers', '合规主任'), t('SFC 負責人員', 'Responsible Officers (SFC)', 'SFC 负责人员')]} />
              <ProcessBar locale={locale} steps={[t('了解職位需要', 'Understand the role', '了解职位需要'), t('物色人選', 'Find candidates', '物色人选'), t('篩選及推薦', 'Screen and shortlist', '筛选及推荐'), t('安排面試', 'Arrange interviews', '安排面试'), t('錄用及入職', 'Offer and onboarding', '录用及入职')]} />
              <FaqBlock locale={locale} faqs={faqsBySubTab['hr']} />
            </div>
          </div>
        )}

        <EnquirySection locale={locale} sourcePage="corporate" waNumber={waNumber} />
      </main>
      <SiteFooter locale={locale} waNumber={waNumber} />
    </>
  );
}
