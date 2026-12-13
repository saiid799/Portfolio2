import type { CSSProperties } from 'react'
import type { Project } from '../data'
import { useI18n, type Lang } from '../i18n'
import { Icon, type IconName } from './Icon'

type Kind = Project['kind']

const ICONS: Record<Kind, [IconName, IconName, IconName]> = {
  proof: ['money', 'bill', 'check'],
  scan: ['puzzle', 'search', 'alert'],
  bench: ['list', 'search', 'star'],
  ring: ['camera', 'spark', 'flame'],
  wave: ['word', 'sound', 'check'],
  plan: ['target', 'spark', 'days'],
}

const WORDS: Record<Lang, Record<Kind, [string, string, string]>> = {
  en: {
    proof: ['Payment', 'Bill', 'Matched'],
    scan: ['AI add-on', 'Check', 'Danger found'],
    bench: ['Test cases', 'Scanner', 'Score'],
    ring: ['Food photo', 'AI', 'Calories'],
    wave: ['New word', 'Listen', 'Quiz'],
    plan: ['Your goal', 'AI', 'Day plan'],
  },
  ar: {
    proof: ['دفعة', 'فاتورة', 'تطابق'],
    scan: ['إضافة ذكاء', 'فحص', 'كشف الخطر'],
    bench: ['حالات اختبار', 'الماسح', 'النتيجة'],
    ring: ['صورة الطعام', 'ذكاء', 'السعرات'],
    wave: ['كلمة جديدة', 'استمع', 'اختبار'],
    plan: ['هدفك', 'ذكاء', 'خطة الأيام'],
  },
  tr: {
    proof: ['Ödeme', 'Fatura', 'Eşleşti'],
    scan: ['AI eklentisi', 'Tarama', 'Tehlike bulundu'],
    bench: ['Test örnekleri', 'Tarayıcı', 'Puan'],
    ring: ['Yemek fotoğrafı', 'Yapay zekâ', 'Kalori'],
    wave: ['Yeni kelime', 'Dinle', 'Sınav'],
    plan: ['Hedefin', 'Yapay zekâ', 'Günlük plan'],
  },
  so: {
    proof: ['Lacag', 'Qaansheeg', 'Waa isu aadan'],
    scan: ['Kaabaha AI', 'Baadhis', 'Khatar la helay'],
    bench: ['Tijaabooyin', 'Baadhaha', 'Dhibcaha'],
    ring: ['Sawirka cuntada', 'AI', 'Kalooriga'],
    wave: ['Eray cusub', 'Dhegeyso', 'Imtixaan'],
    plan: ['Hadafkaaga', 'AI', 'Jadwalka maalmaha'],
  },
}

const DOTS = ['bg-paper text-ink', 'bg-violet text-ink', 'bg-lime text-ink']

export function Evidence({ p }: { p: Project }) {
  const { lang } = useI18n()
  return (
    <ol className="on-ink m-0 flex items-start justify-between gap-1 glass rounded-2xl px-3 py-4 text-paper sm:px-5">
      {WORDS[lang][p.kind].map((word, i) => (
        <li key={word} className="contents">
          <span className="flex min-w-0 flex-1 list-none flex-col items-center gap-2 text-center">
            <span className={`step grid size-14 place-items-center rounded-full ${DOTS[i]}`} style={{ '--i': i } as CSSProperties}>
              <Icon name={ICONS[p.kind][i]} className="size-7" />
            </span>
            <span className="text-sm font-medium leading-snug">{word}</span>
          </span>
          {i < 2 && (
            <span aria-hidden className="wire" style={{ '--i': i } as CSSProperties} />
          )}
        </li>
      ))}
    </ol>
  )
}
