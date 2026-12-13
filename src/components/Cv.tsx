import { Icon } from './Icon'
import { Roll } from './fx'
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
    open && (
        <div className="on-ink fixed inset-0 z-[110] flex items-center justify-center p-3 text-paper sm:p-6" role="dialog" aria-modal="true" aria-label={t.cv.hero}>
          <div className="absolute inset-0 bg-black/80" onClick={close} />
          <div className="relative flex max-h-full w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-ink">
            <div className="flex items-start justify-between gap-4 p-4 sm:p-6">
              <div>
                <h2 className="display text-xl sm:text-2xl">{t.cv.hero}</h2>
                <p className="mt-1 text-sm text-paper/70">{t.cv.intro}</p>
              </div>
              <button ref={closeBtn} type="button" onClick={close} aria-label={t.cv.close} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25">
                ✕
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 pb-4 sm:px-5">
              <div role="group" aria-label={t.cv.language} className="flex flex-wrap gap-2">
                {LANGS.map(([code, name]) => (
                  <button key={code} type="button" lang={code} aria-pressed={cvLang === code} onClick={() => setCvLang(code)} className={`min-h-11 rounded-full border px-4 text-base font-medium ${cvLang === code ? 'border-lime bg-lime text-ink' : 'border-white/20 text-paper'}`}>
                    {name}
                  </button>
                ))}
              </div>
              <label className="flex min-h-11 cursor-pointer items-center gap-2 text-base">
                <input type="checkbox" checked={photo} onChange={(e) => setPhoto(e.target.checked)} className="size-5 accent-lime" />
                {t.cv.photo}
              </label>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-4 sm:px-5">
              <a href={pdf} target="_blank" rel="noopener">
                <img src={`/cv/preview${tag(cvLang, photo)}.png`} alt="CV — Ali Mahmoud Ali" width={1191} height={1685} className="w-full rounded-xl border-2 border-white/30 bg-white transition hover:border-lime" />
              </a>
            </div>
            <div className="flex flex-wrap gap-3 p-4 sm:p-5">
              <a href={pdf} download className="btn btn-lime">
                <Roll>{t.cv.download}</Roll>
                <span aria-hidden className="disc"><Icon name="down" className="size-5" /></span>
              </a>
              <a href={pdf} target="_blank" rel="noopener" className="btn btn-line">
                <Roll>{t.cv.full}</Roll>
                <span aria-hidden className="disc"><Icon name="out" className="size-5" /></span>
              </a>
            </div>
          </div>
        </div>
    )
  )
}
