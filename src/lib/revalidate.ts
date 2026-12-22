import { revalidatePath, revalidateTag } from 'next/cache';
import { PUBLIC_CACHE_TAG } from '@/lib/cached';

export function revalidatePublicContent() {
  revalidateTag(PUBLIC_CACHE_TAG, { expire: 0 });
  revalidatePath('/', 'layout');
}
