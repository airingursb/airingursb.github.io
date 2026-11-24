// Reading covers live on R2 and are referenced by URL from Supabase rows that
// are synced from Notion. If one object is missing, Astro's image pipeline
// throws at build time and the whole deploy dies. Check each cover up front:
// fall back to the other language's cover when only one is missing, and drop
// the item (with a warning) when neither loads.

export interface CoverFields {
  slug: string;
  cover_url: string;
  cover_url_en: string | null;
}

export type CoverCheck = (url: string) => Promise<boolean>;

export async function repairReadingCovers<T extends CoverFields>(
  items: T[],
  check: CoverCheck,
  concurrency = 16,
): Promise<{ items: T[]; warnings: string[] }> {
  const urls = [...new Set(items.flatMap((i) => [i.cover_url, i.cover_url_en]).filter(Boolean) as string[])];
  const ok = new Map<string, boolean>();
  let next = 0;
  async function worker() {
    while (next < urls.length) {
      const url = urls[next++];
      ok.set(url, await check(url).catch(() => false));
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, urls.length) }, worker));

  const warnings: string[] = [];
  const repaired: T[] = [];
  for (const item of items) {
    const zh = item.cover_url && ok.get(item.cover_url) ? item.cover_url : null;
    const en = item.cover_url_en && ok.get(item.cover_url_en) ? item.cover_url_en : null;
    if (!zh && !en) {
      warnings.push(`[reading] dropped ${item.slug}: no cover loads (${item.cover_url})`);
      continue;
    }
    if (zh && en) {
      repaired.push(item);
      continue;
    }
    const missing = zh ? item.cover_url_en : item.cover_url;
    if (missing) warnings.push(`[reading] ${item.slug}: cover missing, using fallback (${missing})`);
    repaired.push({ ...item, cover_url: zh || en!, cover_url_en: en || zh });
  }
  return { items: repaired, warnings };
}

// Use a 1-byte ranged GET, not HEAD: the R2 CDN has been seen answering HEAD
// with 200 for an object whose GET is 404, which is what Astro actually does.
export const coverCheck: CoverCheck = async (url) => {
  const res = await fetch(url, { headers: { Range: 'bytes=0-0' }, signal: AbortSignal.timeout(10_000) });
  await res.body?.cancel();
  return res.ok;
};
