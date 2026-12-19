import { getSeoMetaRow } from '@/lib/cached';
import { mentionsAudit } from '@/lib/content-filter';

type Lk = 'tc' | 'en' | 'sc';

export async function getSeoMeta(
  slug: string,
  lk: Lk,
  defaults: { title: string; description: string; keywords?: string[] },
) {
  try {
    const seo = await getSeoMetaRow(slug);
    const storedDescription = (seo?.description as Record<string, string> | null)?.[lk];
    const hasUnsupportedMsoClaim = slug.startsWith('mso') && /Customs[- ]approved|fast approval|海[關关][認认]可|快速[審审]批|CSTB/i.test(storedDescription || '');
    const storedTitle = (seo?.title as Record<string, string> | null)?.[lk];
    return {
      title: mentionsAudit(storedTitle) ? defaults.title : storedTitle || defaults.title,
      description: hasUnsupportedMsoClaim || mentionsAudit(storedDescription) ? defaults.description : storedDescription || defaults.description,
      keywords: ((seo?.keywords as string[] | null) || defaults.keywords || []).filter(k => !mentionsAudit(k)),
    };
  } catch {
    return { title: defaults.title, description: defaults.description, keywords: defaults.keywords || [] };
  }
}
