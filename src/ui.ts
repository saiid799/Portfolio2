import type { Lang } from './i18n'

/** Words the two-half layout needs on top of i18n.tsx */
export const ui = {
  en: { home: 'Home', tryIt: 'Try', me: 'Me', all: 'All projects', story: 'My journey' },
  ar: { home: 'الرئيسية', tryIt: 'جرّب', me: 'من أنا', all: 'كل المشاريع', story: 'مسيرتي' },
  tr: { home: 'Ana sayfa', tryIt: 'Dene', me: 'Ben', all: 'Tüm projeler', story: 'Yolculuğum' },
  so: { home: 'Bogga', tryIt: 'Tijaabi', me: 'Aniga', all: 'Dhammaan mashaariicda', story: 'Safarkayga' },
} satisfies Record<Lang, Record<string, string>>
