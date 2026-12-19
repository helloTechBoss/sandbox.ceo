import { prisma } from '@/lib/prisma';
import { unstable_cache } from 'next/cache';
import { getSeoMeta } from '@/lib/getSeoMeta';
import CorporateCalculator from '@/components/CorporateCalculator';
import SiteHeader from '@/components/SiteHeader';
import { OrgJsonLd, ServiceJsonLd, BreadcrumbJsonLd } from '@/components/JsonLd';
import SiteFooter from '@/components/SiteFooter';
import { localisePrice, publicPackages } from '@/lib/content-filter';
import { hreflang, localeUrl, openGraphMeta } from '@/lib/seo';

export const dynamic = 'force-dynamic';

type Locale = 'zh-Hant' | 'en' | 'zh-Hans';
type LK = 'tc' | 'en' | 'sc';

function lkOf(locale: Locale): LK {
  return locale === 'en' ? 'en' : locale === 'zh-Hans' ? 'sc' : 'tc';
}

const getSetting = unstable_cache(
  async (key: string): Promise<string> => {
    try {
      const row = await prisma.setting.findUnique({ where: { key } });
      return (row?.value as string) || '';
    } catch {
      return '';
    }
  },
  ['quotation-setting'],
  { revalidate: 300 },
);

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const lk = lkOf(locale);
  const seo = await getSeoMeta('quotation-corporate', lk, {
    title: lk === 'en'
      ? 'Corporate Services Fees and Quotation Hong Kong'
      : lk === 'sc'
      ? '企业服务收费及报价 — Sandbox Corporate 香港'
      : '企業服務收費及報價 — Sandbox Corporate 香港',
    description: lk === 'en'
      ? 'Fees for Hong Kong company formation, company secretary, tax and visa services, plus a short form to request an accounting quotation.'
      : lk === 'sc'
      ? '香港公司成立、公司秘书、税务及签证服务收费一览，并可填写简单资料获取会计服务报价。'
      : '香港公司成立、公司秘書、稅務及簽證服務收費一覽，並可填寫簡單資料獲取會計服務報價。',
  });
  return {
    title: seo.title,
    description: seo.description,
    alternates: hreflang('/quotation/corporate', locale),
    openGraph: openGraphMeta(seo.title, seo.description, '/quotation/corporate', locale),
  };
}

export default async function CorporateQuotationPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;

  const [waNumber, dbServices] = await Promise.all([
    getSetting('whatsapp_number').then(v => v || '+85292318254'),
    prisma.package.findMany({
      where: { group: { in: ['A', 'B', 'C', 'E', 'F', 'G', 'H'] } },
      orderBy: [{ group: 'asc' }, { order: 'asc' }],
      select: {
        id: true,
        group: true,
        name: true,
        price: true,
        featured: true,
        stripeAmount: true,
        order: true,
      },
    }).catch(() => []),
  ]);

  const lk = lkOf(locale);
  const services = publicPackages(dbServices).map(p => {
    const name = p.name as Record<LK, string>;
    return { id: p.id, group: p.group, name: name[lk] || name.tc, price: localisePrice(p.price, lk), featured: p.featured };
  });

  return (
    <>
      <OrgJsonLd />
      <ServiceJsonLd
        name={locale === 'en' ? 'Hong Kong Corporate Services Quotation' : locale === 'zh-Hans' ? '香港企业服务报价' : '香港企業服務報價'}
        description={locale === 'en' ? 'Fees and quotations for Hong Kong company formation, company secretary, bookkeeping and tax filing.' : locale === 'zh-Hans' ? '香港公司成立、公司秘书、记账及报税收费及报价。' : '香港公司成立、公司秘書、簿記及報稅收費及報價。'}
        url={`${locale === 'en' ? '/en' : locale === 'zh-Hans' ? '/zh-Hans' : ''}/quotation/corporate`}
      />
      <BreadcrumbJsonLd items={[
        { name: locale === 'en' ? 'Home' : locale === 'zh-Hans' ? '主页' : '主頁', item: `https://www.sandbox.ceo${locale === 'en' ? '/en' : locale === 'zh-Hans' ? '/zh-Hans' : ''}` },
        { name: locale === 'en' ? 'Corporate Quotation' : locale === 'zh-Hans' ? '企业服务报价' : '企業服務報價', item: `https://www.sandbox.ceo${locale === 'en' ? '/en' : locale === 'zh-Hans' ? '/zh-Hans' : ''}/quotation/corporate` },
      ]} />
      <SiteHeader locale={locale} waNumber={waNumber} />
      <CorporateCalculator
        locale={locale}
        waNumber={waNumber}
        services={services}
      />
      <SiteFooter locale={locale} waNumber={waNumber} />
    </>
  );
}
