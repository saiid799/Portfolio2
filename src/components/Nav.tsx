import { AnimatePresence, m, useMotionValueEvent, useScroll } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { LANGS, useI18n } from '../i18n'
import { evidence } from '../evidence'
import { setMotion, usePerf } from '../perf'
import { ease, Magnetic } from './fx'
import { play, setSoundOn, soundOn } from '../sound'
import { openCv } from './Cv'

function SoundToggle() {
  const { t } = useI18n()
  const [on, setOn] = useState(false)
  useEffect(() => {
    const sync = () => setOn(soundOn())
    sync()
    window.addEventListener('sound-change', sync)
    return () => window.removeEventListener('sound-change', sync)
  }, [])
  return (
    <button
      type="button"
      data-silent
      aria-pressed={on}
      aria-label={t.nav.sound}
      title={t.nav.sound}
      onClick={() => {
        setSoundOn(!on)
        setOn(!on)
        play('right') // silent when just turned off
      }}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 text-white/80 hover:text-white"
    >
      <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 9v6h4l5 4V5L8 9z" />
        <path d={on ? 'M16.5 8.5a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12' : 'M17 9l5 6M22 9l-5 6'} />
      </svg>
    </button>
  )
}

/** Pill switcher with a sliding highlight. */
function LangSwitch({ className = '' }: { className?: string }) {
  const { lang, setLang } = useI18n()
  return (
    <div dir="ltr" className={`relative grid grid-cols-4 rounded-full border border-white/25 p-0.5 ${className}`} role="group" aria-label="Language">
      <span
        aria-hidden
        className="absolute inset-y-0.5 left-0.5 w-[calc(25%-0.125rem)] rounded-full bg-acid transition-transform duration-300 ease-out"
        style={{ transform: `translateX(${LANGS.findIndex((x) => x.code === lang) * 100}%)` }}
      />
      {LANGS.map((l) => (
        <button
          key={l.code}
          onClick={() => setLang(l.code)}
          title={l.native}
          aria-pressed={lang === l.code}
          lang={l.code}
          dir={l.code === 'ar' ? 'rtl' : 'ltr'}
          className={`relative z-10 min-w-9 rounded-full px-2.5 py-1.5 font-mono text-[0.6875rem] uppercase transition-colors ${l.code === 'ar' ? '' : 'tracking-wider'} ${
            lang === l.code ? 'text-black' : 'text-white/80 hover:text-white'
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  )
}

/** A− / A+ : three text sizes, remembered. Everything is rem-based, so scaling the root scales the whole page. */
const SIZES = [100, 115, 130]
function TextSize({ className = '' }: { className?: string }) {
  const { t } = useI18n()
  const [i, setI] = useState(0)
  useEffect(() => {
    const saved = Number(localStorage.getItem('fs'))
    if (saved >= 0 && saved < SIZES.length) setI(saved)
  }, [])
  useEffect(() => {
    document.documentElement.style.fontSize = SIZES[i] === 100 ? '' : `${SIZES[i]}%`
    localStorage.setItem('fs', String(i))
  }, [i])
  const btn = 'flex h-8 w-8 items-center justify-center rounded-full font-mono text-white/80 transition-colors hover:text-white disabled:opacity-30'
  return (
    <div dir="ltr" className={`items-center rounded-full border border-white/25 p-0.5 ${className}`} role="group" aria-label={t.nav.textSize}>
      <button type="button" className={`${btn} text-[0.6875rem]`} disabled={i === 0} onClick={() => setI(i - 1)} aria-label={`${t.nav.textSize} −`}>
        A−
      </button>
      <button type="button" className={`${btn} text-sm`} disabled={i === SIZES.length - 1} onClick={() => setI(i + 1)} aria-label={`${t.nav.textSize} +`}>
        A+
      </button>
    </div>
  )
}

function MotionToggle() {
  const { lang } = useI18n()
  const { calm } = usePerf()
  return (
    <button type="button" role="switch" aria-checked={!calm} aria-label={evidence[lang].settings.motion} onClick={() => setMotion(calm)} className={`relative h-8 w-14 shrink-0 rounded-full transition-colors duration-200 ${calm ? 'bg-white/25' : 'bg-acid'}`}>
      <span className={`absolute left-1 top-1 h-6 w-6 rounded-full transition-transform duration-200 ${calm ? 'bg-paper' : 'translate-x-6 bg-ink'}`} />
    </button>
  )
}

function SettingsRows() {
  const { t, lang } = useI18n()
  const s = evidence[lang].settings
  const row = 'flex min-h-12 items-center justify-between gap-6'
  return (
    <div className="grid w-full gap-2">
      <div className={row}><span>{s.language}</span><LangSwitch /></div>
      <div className={row}><span>{t.nav.textSize}</span><TextSize className="flex" /></div>
      <div className={row}><span>{s.motion}</span><MotionToggle /></div>
      <div className={row}><span>{t.nav.sound}</span><SoundToggle /></div>
    </div>
  )
}

/** Language, text size, animation and sound in one place. The button shows the current language. */
function Settings() {
  const { lang } = useI18n()
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const away = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false)
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('pointerdown', away)
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('pointerdown', away)
      window.removeEventListener('keydown', key)
    }
  }, [open])
  return (
    <div ref={box} className="relative hidden lg:block">
      <button type="button" aria-expanded={open} aria-label={evidence[lang].settings.open} onClick={() => setOpen(!open)} className="flex h-10 items-center gap-2 rounded-full border border-white/30 px-3.5 text-sm font-medium transition-colors duration-200 hover:border-white">
        <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg>
        {LANGS.find((l) => l.code === lang)!.native}
      </button>
      <div inert={!open} className={`popover absolute end-0 top-12 w-80 rounded-3xl border border-white/15 bg-ink-2 p-5 ${open ? 'is-open' : ''}`}>
        <SettingsRows />
      </div>
    </div>
  )
}

export function Nav() {
  const { t, dir } = useI18n()
  const origin = dir === 'rtl' ? '10% 5%' : '90% 5%'
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [last, setLast] = useState(0)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useMotionValueEvent(scrollY, 'change', (v) => {
    const y = Math.max(0, v) // iOS rubber-banding reports negative values
    if (Math.abs(y - last) < 8 && y > 24) return // ignore jitter so the bar doesn't flicker
    setHidden(y > last && y > 200)
    setLast(y)
    setScrolled(y > 24)
  })

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  const links: [string, string][] = [
    [t.nav.work, '#work'],
    [t.nav.about, '#about'],
    [t.nav.skills, '#skills'],
    [t.nav.journey, '#journey'],
    [t.nav.contact, '#contact'],
  ]

  return (
    <>
      <m.header
        className={`fixed inset-x-0 top-0 z-[70] flex items-center justify-between gap-3 border-b px-4 py-3 transition-colors duration-300 sm:px-10 sm:py-4 ${
          scrolled && !open ? 'border-white/10 bg-ink/75 backdrop-blur-md' : 'border-transparent'
        }`}
        initial={false}
        animate={{ y: hidden && !open ? -90 : 0 }}
        transition={{ duration: 0.35, ease }}
      >
        <a href="#top" onClick={() => setOpen(false)} className="display text-2xl text-white no-underline" dir="ltr">
          Ali<span className="text-acid">.</span>
        </a>

        <nav className="hidden gap-4 lg:flex xl:gap-7">
          {links.map(([l, h]) => (
            <a key={h} href={h} className="group relative font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-white no-underline xl:text-xs xl:tracking-[0.18em]">
              {l}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-acid transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button type="button" onClick={openCv} aria-label={t.cv.open} className="flex h-10 shrink-0 items-center rounded-full border border-acid px-3.5 font-mono text-xs font-semibold text-acid hover:bg-acid hover:text-ink">
            CV
          </button>
          <Settings />
          <Magnetic strength={0.25}>
            <a
              href="#contact"
              className="hidden rounded-full border border-white/60 px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-white no-underline transition hover:bg-white hover:text-black md:inline-block lg:hidden xl:inline-block"
            >
              {t.nav.talk}
            </a>
          </Magnetic>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? t.nav.close : t.nav.menu}
            aria-expanded={open}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/50 lg:hidden"
          >
            <span className={`absolute h-px w-4 bg-white transition-transform duration-300 ${open ? 'rotate-45' : '-translate-y-1'}`} />
            <span className={`absolute h-px w-4 bg-white transition-transform duration-300 ${open ? '-rotate-45' : 'translate-y-1'}`} />
          </button>
        </div>
      </m.header>

      {/* full-screen mobile / tablet menu */}
      <AnimatePresence>
        {open && (
          <m.div
            className="fixed inset-0 z-[65] flex flex-col justify-between gap-6 overflow-y-auto overscroll-contain bg-ink px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-24 lg:hidden"
            initial={{ clipPath: `circle(0% at ${origin})` }}
            animate={{ clipPath: `circle(150% at ${origin})` }}
            exit={{ clipPath: `circle(0% at ${origin})` }}
            transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
          >
            <nav className="flex flex-col">
              {links.map(([l, h], i) => (
                <m.a
                  key={h}
                  href={h}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 display border-b border-white/10 py-2.5 text-[clamp(1.5rem,min(9vw,5.4vh),4rem)] leading-tight text-paper no-underline"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease, delay: 0.1 + i * 0.04 }}
                >
                  <span className="font-mono text-xs text-acid" dir="ltr">0{i + 1}</span>
                  {l}
                </m.a>
              ))}
            </nav>
            <div className="flex flex-col items-start gap-5">
              <SettingsRows />
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="rounded-full bg-acid px-7 py-3.5 font-medium text-black no-underline"
              >
                {t.nav.talk}
              </a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}
