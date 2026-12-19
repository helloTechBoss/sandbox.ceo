'use client';
import { useState } from 'react';
import { ClientTypeBox, WaCta, WaIcon, localeHref, tri, waLink, type Locale } from '@/components/ServiceUI';

type LK = 'tc' | 'en' | 'sc';

interface Service { id: string; group: string; name: string; price: string; featured: boolean }

const REV: Record<LK, [string, string][]> = {
  tc: [['none_op','無業務（≤5年）'],['zero','零申報（休眠公司）'],['1_2','港元 1M – 2M'],['2_5','港元 2M – 5M'],['5_10','港元 5M – 10M'],['10_20','港元 10M – 20M'],['20_50','港元 20M – 50M'],['50_100','港元 50M – 100M'],['100_200','港元 100M – 200M']],
  en: [['none_op','No Operation (≤5 yrs)'],['zero','Zero Filing (Dormant)'],['1_2','HKD 1M – 2M'],['2_5','HKD 2M – 5M'],['5_10','HKD 5M – 10M'],['10_20','HKD 10M – 20M'],['20_50','HKD 20M – 50M'],['50_100','HKD 50M – 100M'],['100_200','HKD 100M – 200M']],
  sc: [['none_op','无业务（≤5年）'],['zero','零申报（休眠公司）'],['1_2','港元 1M – 2M'],['2_5','港元 2M – 5M'],['5_10','港元 5M – 10M'],['10_20','港元 10M – 20M'],['20_50','港元 20M – 50M'],['50_100','港元 50M – 100M'],['100_200','港元 100M – 200M']],
};

const TXN: Record<LK, [number, string][]> = {
  tc: [[200,'≤ 200 宗交易'],[500,'201–500 宗交易'],[800,'501–800 宗交易'],[1000,'801–1,000 宗交易']],
  en: [[200,'≤ 200 transactions'],[500,'201–500 transactions'],[800,'501–800 transactions'],[1000,'801–1,000 transactions']],
  sc: [[200,'≤ 200 宗交易'],[500,'201–500 宗交易'],[800,'501–800 宗交易'],[1000,'801–1,000 宗交易']],
};

const EXT: Record<LK, string[]> = {
  tc: ['投資收益／財富管理帳戶收益','股票、基金、加密貨幣或其他金融資產交易','固定資產','無形資產','附屬公司或聯營公司','多層公司架構','股東或關聯方貸款','存貨／庫存管理','電商會計（Shopify、Amazon、淘寶等）','薪酬及強積金處理','其他複雜會計安排'],
  en: ['Investment income / wealth management income','Stocks, funds, crypto or other financial assets','Fixed assets','Intangible assets','Subsidiaries or associated companies','Multi-layer company structure','Shareholder or related-party loans','Inventory / stock management','E-commerce (Shopify, Amazon, Taobao, etc.)','Payroll and MPF handling','Other complex accounting arrangements'],
  sc: ['投资收益／财富管理账户收益','股票、基金、加密货币或其他金融资产交易','固定资产','无形资产','附属公司或联营公司','多层公司架构','股东或关联方贷款','存货／库存管理','电商会计（Shopify、Amazon、淘宝等）','薪酬及强积金处理','其他复杂会计安排'],
};

const GROUPS: Record<string, [string, string, string]> = {
  A: ['公司成立', 'Company formation', '公司成立'],
  B: ['公司秘書', 'Company secretary', '公司秘书'],
  C: ['會計', 'Accounting', '会计'],
  E: ['稅務', 'Tax', '税务'],
  F: ['商務中心', 'Business centre', '商务中心'],
  G: ['其他企業服務', 'Other corporate services', '其他企业服务'],
  H: ['簽證及入境', 'Visas and immigration', '签证及入境'],
};

export default function CorporateCalculator({ locale, waNumber, services }: { locale: Locale; waNumber: string; services: Service[] }) {
  const t = (tc: string, en: string, sc: string) => tri(locale, tc, en, sc);
  const lk: LK = locale === 'en' ? 'en' : locale === 'zh-Hans' ? 'sc' : 'tc';

  const [rev, setRev] = useState('none_op');
  const [txn, setTxn] = useState(200);
  const [banks, setBanks] = useState(1);
  const [extras, setExtras] = useState<number[]>([]);
  const toggle = (i: number) => setExtras(prev => (prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i].sort((a, b) => a - b)));

  const noTxn = rev === 'none_op' || rev === 'zero';
  const sep = locale === 'en' ? ': ' : '：';
  const message = [
    t('Hi Sandbox Corporate，我想索取會計服務報價：', 'Hi Sandbox Corporate, I would like a quotation for accounting services:', 'Hi Sandbox Corporate，我想索取会计服务报价：'),
    `${t('年營業額', 'Annual revenue', '年营业额')}${sep}${REV[lk].find(r => r[0] === rev)?.[1]}`,
    noTxn ? '' : `${t('年交易量', 'Transactions a year', '年交易量')}${sep}${TXN[lk].find(r => r[0] === txn)?.[1]}`,
    `${t('銀行帳戶', 'Bank accounts', '银行账户')}${sep}${banks}`,
    extras.length ? `${t('其他項目', 'Also involves', '其他项目')}${sep}${extras.map(i => EXT[lk][i]).join(locale === 'en' ? '; ' : '；')}` : '',
  ].filter(Boolean).join('\n');

  const enquire = (s: Service) => waLink(waNumber, t(
    `Hi Sandbox Corporate，我想查詢：${s.name}（${s.price}）`,
    `Hi Sandbox Corporate, I would like to ask about: ${s.name} (${s.price})`,
    `Hi Sandbox Corporate，我想咨询：${s.name}（${s.price}）`,
  ));

  const groups = Object.keys(GROUPS).filter(g => services.some(s => s.group === g));

  return (
    <main>
      <section className="sg-hero">
        <div className="sg-wrap sg-hero__body">
          <p className="sg-eyebrow sg-eyebrow--light">Sandbox Corporate</p>
          <h1 className="sg-hero__title">{t('企業服務收費及報價', 'Corporate Service Fees and Quotation', '企业服务收费及报价')}</h1>
          <p className="sg-hero__intro">{t('查看公司成立、公司秘書、稅務及簽證等服務的收費。會計服務按交易量及複雜程度報價，填寫以下資料即可索取。', 'See fees for company formation, company secretary, tax, visas and more. Accounting is quoted by volume and complexity, so fill in the short form below to ask for a price.', '查看公司成立、公司秘书、税务及签证等服务的收费。会计服务按交易量及复杂程度报价，填写以下资料即可索取。')}</p>
          <div className="sg-actions">
            <a href="#calc-section" className="sg-btn sg-btn--red">{t('索取會計報價', 'Request an accounting quote', '索取会计报价')}</a>
            <a href="#fees" className="sg-btn sg-btn--ghost">{t('查看服務收費', 'See service fees', '查看服务收费')}</a>
          </div>
        </div>
      </section>

      <section className="sg-section sg-section--tint" id="fees">
        <div className="sg-wrap">
          {groups.map(g => (
            <div key={g} className="sg-feegroup">
              <h2 className="sg-group">{t(...GROUPS[g])}</h2>
              <ul className="sg-fees">
                {services.filter(s => s.group === g).map(s => (
                  <li key={s.id}>
                    <span className="sg-fees__name">{s.name}{s.featured && <em>{t('熱門', 'Popular', '热门')}</em>}</span>
                    <span className="sg-fees__price">{s.price}</span>
                    <a href={enquire(s)} target="_blank" rel="noopener noreferrer" aria-label={`${t('查詢', 'Enquire', '咨询')}: ${s.name}`}>{t('查詢', 'Enquire', '咨询')}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <a href={localeHref(locale, '/packages')} className="sg-btn sg-btn--line" style={{ marginTop: 28 }}>{t('到服務市場網上付款', 'Pay online in the marketplace', '到服务市场网上付款')}</a>
        </div>
      </section>

      <div id="calc-section" className="sg-wrap sg-tab">
        <div>
          <h2 className="sg-h2">{t('索取會計服務報價', 'Request an accounting quotation', '索取会计服务报价')}</h2>
          <div className="sg-rule" />
          <div className="sg-form">
            <div className="sg-form__row">
              <label className="sg-field">{t('年營業額', 'Annual revenue', '年营业额')}
                <select value={rev} onChange={e => setRev(e.target.value)}>{REV[lk].map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
              </label>
              <label className="sg-field">{t('年交易量', 'Transactions a year', '年交易量')}
                <select value={txn} disabled={noTxn} onChange={e => setTxn(Number(e.target.value))}>{TXN[lk].map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
              </label>
            </div>
            <label className="sg-field" style={{ maxWidth: 220, marginBottom: 24 }}>{t('銀行帳戶數目', 'Number of bank accounts', '银行账户数目')}
              <input type="number" min={1} max={50} value={banks} onChange={e => setBanks(Math.min(50, Math.max(1, Number(e.target.value) || 1)))} />
            </label>
            <fieldset className="sg-options">
              <legend>{t('帳目涉及以下項目嗎？', 'Do your accounts involve any of these?', '账目涉及以下项目吗？')}</legend>
              {EXT[lk].map((label, i) => (
                <label key={label}><input type="checkbox" checked={extras.includes(i)} onChange={() => toggle(i)} /> <span>{label}</span></label>
              ))}
            </fieldset>
            <a href={waLink(waNumber, message)} target="_blank" rel="noopener noreferrer" className="sg-btn sg-btn--red" style={{ width: '100%', marginTop: 24 }}>
              <WaIcon /> {t('以 WhatsApp 發送資料索取報價', 'Send these details by WhatsApp', '以 WhatsApp 发送资料索取报价')}
            </a>
            <p className="sg-note">{t('按下後會開啟 WhatsApp 並預先填好訊息，由您確認才會發送。', 'This opens WhatsApp with the message filled in. Nothing is sent until you confirm.', '按下后会打开 WhatsApp 并预先填好信息，由您确认才会发送。')}</p>
          </div>
        </div>
        <div className="sg-side">
          <WaCta locale={locale} href={waLink(waNumber, t('Hi Sandbox Corporate，我想預約免費初步諮詢。', 'Hi Sandbox Corporate, I would like a free initial consultation.', 'Hi Sandbox Corporate，我想预约免费初步咨询。'))} label={t('WhatsApp 查詢', 'WhatsApp us', 'WhatsApp 咨询')} />
          <ClientTypeBox title={t('關於 Sandbox Corporate', 'About Sandbox Corporate', '关于 Sandbox Corporate')} items={[
            t('持牌信託或公司服務提供者（TC011116）', 'Licensed trust or company service provider (TC011116)', '持牌信托或公司服务提供者（TC011116）'),
            t('前銀行合規主任帶領', 'Led by former bank compliance officers', '前银行合规主任带领'),
            t('公司成立、秘書、會計、稅務及簽證', 'Formation, secretary, accounting, tax and visas', '公司成立、秘书、会计、税务及签证'),
            t('政府費用另行列明', 'Government fees listed separately', '政府费用另行列明'),
          ]} />
        </div>
      </div>
    </main>
  );
}
