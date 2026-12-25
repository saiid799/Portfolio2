import { AnimatePresence, m } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useI18n } from '../i18n'

/** one A4 file per language, with and without photo — exported by cv/build.mjs */
const LANGS = [['en', 'English'], ['ar', 'العربية'], ['tr', 'Türkçe'], ['so', 'Soomaali']] as const
const tag = (lang: string, photo: boolean) => `${lang === 'en' ? '' : `-${lang}`}${photo ? '' : '-no-photo'}`

/** Opening the CV sets #cv, so `yoursite/#cv` is a link you can send straight to a recruiter. */
export const openCv = () => {
  location.hash = 'cv'
}

export function Cv() {
  const { t, lang } = useI18n()
  const [cvLang, setCvLang] = useState<string>(lang)
  const [photo, setPhoto] = useState(true)
  const pdf = `/cv/Ali-Mahmoud-Ali-CV${tag(cvLang, photo)}.pdf`
  // follows the site language until the reader picks another one
  useEffect(() => setCvLang(lang), [lang])
  const [open, setOpen] = useState(false)
  const closeBtn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const sync = () => setOpen(location.hash === '#cv')
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  const close = () => {
    history.replaceState(null, '', location.pathname + location.search)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    const before = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    const key = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', key)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', key)
      before?.focus()
    }
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <m.div className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label={t.cv.hero}>
          <div className="absolute inset-0 bg-black/85 backdrop-blur-sm" onClick={close} />
          <m.div
            className="relative flex max-h-full w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-ink"
            initial={{ y: 60, scale: 0.94 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 30, scale: 0.96 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-start justify-between gap-4 p-4 sm:p-5">
              <div>
                <h2 className="display text-xl sm:text-2xl">{t.cv.hero}</h2>
                <p className="mt-1 text-sm text-paper/70">{t.cv.intro}</p>
              </div>
              <button ref={closeBtn} type="button" onClick={close} aria-label={t.cv.close} className="btn glass flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
                ✕
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 pb-4 sm:px-5">
              <div role="group" aria-label={t.cv.language} className="flex flex-wrap gap-2">
                {LANGS.map(([code, name]) => (
                  <button key={code} type="button" lang={code} aria-pressed={cvLang === code} onClick={() => setCvLang(code)} className={`min-h-11 rounded-full border px-3 text-sm sm:px-4 sm:text-base font-medium ${cvLang === code ? 'border-acid bg-acid text-ink' : 'btn border-white/20 text-paper'}`}>
                    {name}
                  </button>
                ))}
              </div>
              <label className="flex min-h-11 cursor-pointer items-center gap-2 text-base">
                <input type="checkbox" checked={photo} onChange={(e) => setPhoto(e.target.checked)} className="size-5 accent-acid" />
                {t.cv.photo}
              </label>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-4 sm:px-5">
              <a href={pdf} target="_blank" rel="noopener" className="group block">
                <img src={`/cv/preview${tag(cvLang, photo)}.jpg`} alt="CV — Ali Mahmoud Ali" width={1191} height={1685} className="w-full rounded-xl bg-white transition-transform duration-300 ease-out group-hover:scale-[1.012]" />
              </a>
            </div>
            <div className="flex flex-wrap gap-3 p-4 sm:p-5">
              <a href={pdf} download className="btn btn-lime rounded-full bg-acid px-4 py-3 text-center max-sm:flex-1 max-sm:text-sm sm:px-6 font-semibold text-ink no-underline">
                {t.cv.download} ↓
              </a>
              <a href={pdf} target="_blank" rel="noopener" className="btn glass rounded-full px-4 py-3 text-center max-sm:flex-1 max-sm:text-sm sm:px-6 font-medium text-paper no-underline">
                {t.cv.full} ↗
              </a>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
