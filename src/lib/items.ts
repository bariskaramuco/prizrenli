import { getCollection } from 'astro:content';
import type { Lang } from './i18n';

export type Kind = 'yazi' | 'foto' | 'arsiv';
export interface Item {
  kind: Kind;
  slug: string;
  cat: 'hikaye' | 'yazi' | 'foto' | 'arsiv';
  title: { tr: string; sq: string; en: string };
  date: Date;
  hasImg: boolean;
  cover?: string;
  photos: string[];
  total?: number;
  excerpt?: string;
  verse?: boolean;
  minutes?: number;
  body?: string;
  meta?: { yer?: string; donem?: string; kaynak?: string };
  entry?: any;
}

const plain = (md: string) =>
  md.replace(/\\\*/g, '*').replace(/[*_`>#]/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim();

function excerptOf(body: string, verse: boolean, custom?: string) {
  if (custom) return custom;
  const paras = body.split(/\n\s*\n/).map(plain).filter((p) => p.length > 3 && !/^[IVX]+\.?$/.test(p));
  if (verse) return paras.slice(0, 3).join('\n');
  const first = paras.find((p) => p.length > 40) ?? paras[0] ?? '';
  if (first.length <= 230) return first;
  const cut = first.slice(0, 230);
  const i = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '));
  return i > 80 ? cut.slice(0, i + 1) : cut.slice(0, cut.lastIndexOf(' ')) + '…';
}

export async function getItems(): Promise<Item[]> {
  const prod = import.meta.env.PROD;
  const yazilar = (await getCollection('yazilar')).filter((e) => !(prod && e.data.taslak));
  const foto = (await getCollection('fotograflar')).filter((e) => !(prod && e.data.taslak));
  const arsiv = (await getCollection('arsiv')).filter((e) => !(prod && e.data.taslak));

  const texts: Item[] = yazilar.map((e) => {
    const body = e.body ?? '';
    const words = plain(body).split(/\s+/).filter(Boolean).length;
    return {
      kind: 'yazi', slug: e.id, cat: e.data.tur, date: e.data.tarih, hasImg: false, photos: [],
      title: { tr: e.data.baslik, sq: e.data.baslik, en: e.data.baslik },
      excerpt: excerptOf(body, e.data.siir, e.data.ozet), verse: e.data.siir,
      minutes: Math.max(1, Math.round(words / 200)), entry: e,
    };
  });
  const images: Item[] = [
    ...foto.map((e) => ({
      kind: 'foto' as Kind, slug: e.id, cat: 'foto' as const, date: e.data.tarih, hasImg: true,
      cover: e.data.kareler[0], photos: e.data.kareler, total: e.data.toplam,
      title: { tr: e.data.baslik, sq: e.data.baslik_sq || e.data.baslik, en: e.data.baslik_en || e.data.baslik },
      entry: e,
    })),
    ...arsiv.map((e) => ({
      kind: 'arsiv' as Kind, slug: e.id, cat: 'arsiv' as const, date: e.data.tarih, hasImg: true,
      cover: e.data.kareler[0], photos: e.data.kareler,
      title: { tr: e.data.baslik, sq: e.data.baslik_sq || e.data.baslik, en: e.data.baslik_en || e.data.baslik },
      meta: { yer: e.data.yer, donem: e.data.donem, kaynak: e.data.kaynak }, entry: e,
    })),
  ];
  const byDate = (a: Item, b: Item) => b.date.getTime() - a.date.getTime();
  texts.sort(byDate);
  images.sort(byDate);

  // Görsel ve metin sırayla yer değiştirir: [görsel, metin], [metin, görsel], ...
  const out: Item[] = [];
  let r = 0;
  while (texts.length || images.length) {
    const pair = r % 2 === 0 ? [images.shift(), texts.shift()] : [texts.shift(), images.shift()];
    for (const p of pair) if (p) out.push(p);
    r++;
  }
  return out;
}

export const pathOf = (it: Item, lang: Lang) =>
  `${lang === 'tr' ? '' : '/' + lang}/${it.kind === 'yazi' ? 'yazi' : it.kind === 'foto' ? 'foto' : 'arsiv'}/${it.slug}/`;

// Dağınık yerleşim: her içerik kendi satırında, 12 sütunluk ızgarada farklı konumlarda.
// [başlangıç sütunu, genişlik]
export const IMG_SLOTS = [[1, 7], [6, 7], [2, 6], [5, 8], [1, 6], [7, 6]];
export const TXT_SLOTS = [[7, 5], [2, 5], [8, 5], [3, 5], [6, 5], [1, 5]];
export function place(list: { hasImg: boolean }[]) {
  let im = 0, tx = 0;
  return list.map((it) => (it.hasImg ? IMG_SLOTS[im++ % IMG_SLOTS.length] : TXT_SLOTS[tx++ % TXT_SLOTS.length]));
}
