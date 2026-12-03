export const LANGS = ['tr', 'sq', 'en'] as const;
export type Lang = (typeof LANGS)[number];

export const T = {
  tr: {
    navLabel: 'Bölümler', langLabel: 'Dil', all: 'Tümü',
    hikaye: 'Hikaye', yazi: 'Yazı', foto: 'Fotoğraf', arsiv: 'Arşiv',
    hikayeler: 'Hikayeler', yazilar: 'Yazılar', fotograflar: 'Fotoğraflar',
    intro: 'Kısa hikayeler, yazılar, fotoğraflar ve yıllar içinde biriktirdiğim arşiv görüntüleri.',
    empty: 'Bu bölüme henüz bir şey eklenmedi.',
    read: 'Devamını oku', back: 'Tüm içerik', next: 'Sonraki', nextLabel: 'Sonraki içerik',
    mins: (n: number) => `${n} dakikalık okuma`,
    series: (n: number, k: number) => (n > k ? `${n} fotoğraflık seriden ${k} kare` : `${k} fotoğraf`),
    place: 'Yer', period: 'Dönem', source: 'Kaynak',
  },
  sq: {
    navLabel: 'Seksionet', langLabel: 'Gjuha', all: 'Të gjitha',
    hikaye: 'Tregim', yazi: 'Shkrim', foto: 'Fotografi', arsiv: 'Arkivi',
    hikayeler: 'Tregime', yazilar: 'Shkrime', fotograflar: 'Fotografi',
    intro: 'Tregime të shkurtra, shkrime, fotografi dhe pamje arkivore që i kam mbledhur ndër vite.',
    empty: 'Në këtë seksion ende nuk është shtuar asgjë.',
    read: 'Lexo më tej', back: 'E gjithë përmbajtja', next: 'Tjetri', nextLabel: 'Përmbajtja tjetër',
    mins: (n: number) => `${n} minuta lexim`,
    series: (n: number, k: number) => (n > k ? `${k} fotografi nga një seri prej ${n}` : `${k} fotografi`),
    place: 'Vendi', period: 'Periudha', source: 'Burimi',
  },
  en: {
    navLabel: 'Sections', langLabel: 'Language', all: 'All',
    hikaye: 'Story', yazi: 'Writing', foto: 'Photographs', arsiv: 'Archive',
    hikayeler: 'Stories', yazilar: 'Writings', fotograflar: 'Photographs',
    intro: 'Short stories, writings, photographs and archive footage I have gathered over the years.',
    empty: 'Nothing has been added to this section yet.',
    read: 'Keep reading', back: 'All work', next: 'Next', nextLabel: 'Next piece',
    mins: (n: number) => `${n} min read`,
    series: (n: number, k: number) => (n > k ? `${k} from a series of ${n} photographs` : `${k} photographs`),
    place: 'Place', period: 'Period', source: 'Source',
  },
};

export const base = (lang: Lang) => (lang === 'tr' ? '' : `/${lang}`);
