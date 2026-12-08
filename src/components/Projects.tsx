import { AnimatePresence, m, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { createPortal } from 'react-dom'
import { usePerf } from '../perf'
import { projects, type Project } from '../data'
import { useI18n } from '../i18n'
import { Reveal } from './fx'

type P = Project

/* ───────── Daliil: a payment meets its invoice, an arc draws, the proof appears ─────────
   Illustrative records (the app itself ships with made-up demo data). */
function Proof({ logo, accent }: { logo: string; accent: string }) {
  const once = { once: true, amount: 0.5 } as const
  const out = [0.23, 1, 0.32, 1] as const
  const records = [
    { tag: 'bank.csv', name: 'NUUR LOGISTICS', value: '1,250.00 USD' },
    { tag: 'INV-2026-0168', name: 'Nuur Logistics', value: '1,250.00 USD' },
  ]
  return (
    <div className="relative flex w-[88%] max-w-sm flex-col items-center gap-3 py-5">
      <img src={logo} alt="Daliil" width={380} height={143} loading="lazy" className="mb-1 h-9 w-auto sm:h-11" />
      {records.map((r, i) => (
        <div key={r.tag} className="contents">
          {i === 1 && (
            <m.span
              className="-my-1 flex h-9 w-9 items-center justify-center rounded-full text-lg font-bold text-black"
              style={{ background: accent }}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={once}
              transition={{ duration: 0.45, delay: 0.85, ease: out }}
            >
              =
            </m.span>
          )}
          <m.div
            className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5"
            initial={{ opacity: 0, y: i ? 18 : -18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={once}
            transition={{ duration: 0.7, delay: 0.15 + i * 0.2, ease: out }}
          >
            <div className="font-mono text-[0.6875rem] text-mute">{r.tag}</div>
            <div className="mt-1 flex items-center justify-between gap-3 text-[13px]">
              <span className="truncate font-semibold">{r.name}</span>
              <span className="shrink-0 font-mono">{r.value}</span>
            </div>
          </m.div>
        </div>
      ))}
      <div className="mt-1 flex flex-wrap justify-center gap-2">
        {['Same amount', 'Same name', 'Invoice no.'].map((label, i) => (
          <m.span
            key={label}
            className="flex items-center gap-1.5 rounded-full border border-[#2ea99a]/50 bg-[#2ea99a]/15 px-3 py-1 font-mono text-[0.6875rem] uppercase tracking-wider"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={once}
            transition={{ duration: 0.45, delay: 1.1 + i * 0.12, ease: out }}
          >
            <span className="text-[#4fd6c4]">✓</span>
            {label}
          </m.span>
        ))}
      </div>
    </div>
  )
}

/* ───────── Built-in animated visual per project ───────── */
function Visual({ p }: { p: P }) {
  const { t } = useI18n()
  const { weak } = usePerf()
  const box = useRef<HTMLDivElement>(null)
  // infinite loops only run while the card is on screen (and never in lite mode)
  const onScreen = useInView(box, { margin: '100px' })
  const run = onScreen && !weak
  const c = p.accent
  const soft = `${p.accent}2e`
  const loop = { repeat: run ? Infinity : 0, ease: 'easeInOut' as const }

  return (
    <div ref={box} dir="ltr" className="relative flex h-full min-h-[240px] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black/30 sm:min-h-[300px]">
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.06) 1px,transparent 1px)',
          backgroundSize: '36px 36px',
          maskImage: 'radial-gradient(circle at 50% 50%, #000, transparent 70%)',
        }}
      />
      <div aria-hidden className="absolute h-full w-full rounded-full" style={{ background: `radial-gradient(circle, ${soft}, transparent 62%)` }} />

      {p.kind === 'ring' && (
        <div className="relative flex flex-col items-center gap-5">
          <svg viewBox="0 0 120 120" className="h-36 w-36 -rotate-90 sm:h-44 sm:w-44">
            <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="9" />
            <m.circle
              cx="60" cy="60" r="50" fill="none" stroke={c} strokeWidth="9" strokeLinecap="round"
              strokeDasharray="314"
              initial={{ strokeDashoffset: 314 }}
              whileInView={{ strokeDashoffset: 314 * 0.28 }}
              viewport={{ once: false, amount: 0.6 }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            />
          </svg>
          <div className="absolute top-[2.6rem] text-center sm:top-[3.3rem]">
            <div className="display text-3xl sm:text-4xl">1,840</div>
            <div className="font-mono text-[0.6875rem] uppercase tracking-widest text-mute">kcal</div>
          </div>
          <div className="flex gap-2">
            {['Protein', 'Carbs', 'Fat'].map((label, i) => (
              <m.span
                key={label}
                className="rounded-full border border-white/15 px-3 py-1 font-mono text-[0.6875rem] uppercase tracking-wider"
                animate={run ? { y: [0, -5, 0] } : { y: 0 }}
                transition={{ duration: 3, delay: i * 0.3, ...loop }}
              >
                {label}
              </m.span>
            ))}
          </div>
        </div>
      )}

      {p.kind === 'wave' && (
        <div className="relative flex flex-col items-center gap-6">
          <div className="flex h-28 items-center gap-1 sm:h-32 sm:gap-1.5">
            {Array.from({ length: 22 }).map((_, i) => (
              <m.span
                key={i}
                className="w-1 rounded-full sm:w-1.5"
                style={{ background: c, height: 24 }}
                animate={run ? { scaleY: [0.3, 1 + ((i * 7) % 5) / 4, 0.4] } : { scaleY: 0.3 + ((i * 7) % 5) / 6 }}
                transition={{ duration: 1.4 + (i % 4) * 0.2, delay: i * 0.07, ...loop }}
              />
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-2 px-3">
            {['English', 'Español', '日本語', 'العربية', 'Türkçe'].map((l, i) => (
              <m.span
                key={l}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs"
                animate={run ? { y: [0, -4, 0] } : { y: 0 }}
                transition={{ duration: 3, delay: i * 0.25, ...loop }}
              >
                {l}
              </m.span>
            ))}
          </div>
        </div>
      )}

      {p.kind === 'plan' && (
        <div className="relative flex w-[80%] max-w-xs flex-col gap-2.5 py-5">
          {[1, 2, 3, 4].map((day, i) => (
            <m.div
              key={day}
              className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, delay: i * 0.09, ease: [0.23, 1, 0.32, 1] }}
            >
              <span className="font-mono text-[0.6875rem] text-mute">Day {day}</span>
              <span className="h-1.5 flex-1 rounded-full" style={{ background: `linear-gradient(90deg, ${c}, ${soft})`, maxWidth: `${[82, 64, 90, 52][i]}%` }} />
            </m.div>
          ))}
          <span className="self-center rounded-full px-4 py-1 font-mono text-[0.6875rem] font-bold text-black" style={{ background: c }}>
            PDF ↓
          </span>
        </div>
      )}

      {p.kind === 'proof' && <Proof logo={p.logo!} accent={c} />}

      {/* example lines taken from the mcp-verdict README */}
      {p.kind === 'scan' && (
        <div className="relative w-[88%] max-w-sm overflow-hidden rounded-xl border border-white/15 bg-black/50 p-4 font-mono text-[0.6875rem] leading-relaxed">
          {['$ npx mcp-verdict', '● remote-bridge · mcp-remote 0.1.15', 'CONFIRMED critical', 'GHSA-6xpm-ggf7-wc3p', 'fix → update to 0.1.16'].map((line, i) => (
            <m.div
              key={line}
              className="truncate"
              style={{ color: i === 2 ? '#ff8a7a' : i === 4 ? c : undefined }}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.35, delay: 0.2 + i * 0.35 }}
            >
              {line}
            </m.div>
          ))}
          {run && (
            <m.span aria-hidden className="absolute inset-x-0 h-px" style={{ background: c, boxShadow: `0 0 14px 2px ${c}` }} animate={{ top: ['0%', '100%'] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }} />
          )}
        </div>
      )}

      {p.kind === 'bench' && (
        <div className="relative flex w-[84%] max-w-sm flex-col items-center gap-4 py-5">
          <div className="display text-5xl" style={{ color: c }}>685</div>
          <div className="grid w-full grid-cols-[repeat(20,1fr)] gap-1">
            {Array.from({ length: 100 }, (_, i) => (
              <m.span
                key={i}
                className="aspect-square rounded-full"
                style={{ background: (i * 7) % 20 < 13 ? c : 'rgba(255,255,255,.2)' }}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.3, delay: i * 0.012 }}
              />
            ))}
          </div>
          <div className="font-mono text-[0.6875rem] uppercase tracking-widest text-mute">vulnerable · clean</div>
        </div>
      )}

      {p.kind !== 'scan' && p.kind !== 'bench' && (
      <span className="absolute bottom-2 start-3 font-mono text-[0.6875rem] uppercase tracking-wider text-mute" dir="auto">
        {t.work.illustration}
      </span>
      )}

      {(p.kind === 'ring' || p.kind === 'wave' || p.kind === 'plan') && (
        <span aria-hidden className="pointer-events-none absolute -bottom-10 -right-2 font-serif text-[10rem] italic leading-none opacity-[0.08] sm:text-[12rem]">
          {p.title[0]}
        </span>
      )}
    </div>
  )
}

/* ───────── Focused view: the card's visual grows from where it sits into a clean detail panel ───────── */
function Focus({ p, i, from, onClose }: { p: P; i: number; from: DOMRect | null; onClose: () => void }) {
  const { t } = useI18n()
  const { lite } = usePerf()
  const info = t.work.items[i]
  const closeBtn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', key)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', key)
    }
  }, [onClose])

  // start at the card's centre, a little smaller; settle in the middle of the screen
  const dx = from && !lite ? from.left + from.width / 2 - window.innerWidth / 2 : 0
  const dy = from && !lite ? from.top + from.height / 2 - window.innerHeight / 2 : 24
  const out = [0.16, 1, 0.3, 1] as const

  return createPortal(
    <m.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      role="dialog"
      aria-modal="true"
      aria-label={p.title}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <m.div
        className="relative grid max-h-full w-full max-w-5xl overflow-y-auto rounded-[1.5rem] border border-white/10 sm:rounded-[2rem] lg:grid-cols-[1fr_1.1fr]"
        style={{ background: `radial-gradient(90% 90% at 100% 110%, ${p.accent}30, transparent 65%), linear-gradient(135deg, #0e1648, #070a16 75%)` }}
        initial={{ opacity: 0, x: dx, y: dy, scale: 0.6 }}
        animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.94, y: 16 }}
        transition={{ duration: 0.6, ease: out }}
      >
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label={t.work.close}
          className="glass absolute end-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full text-lg"
        >
          ✕
        </button>
        <div className="p-4 pb-0 pt-14 sm:p-6 sm:pt-16 lg:p-8 lg:pt-8">
          <Visual p={p} />
        </div>
        <div className="flex flex-col justify-between p-5 sm:p-8 lg:p-10">
          <div>
            <div className="mb-4 font-mono text-xs uppercase tracking-[0.18em]" style={{ color: p.accent }} dir="ltr">
              {String(i + 1).padStart(2, '0')}
            </div>
            <h3 className="display text-[clamp(2rem,4vw,3.6rem)] leading-[0.98]" dir="ltr" style={{ textAlign: 'start' }}>
              {p.title}
            </h3>
            <p className="mt-2 font-serif text-xl italic" style={{ color: p.accent }}>
              {info.subtitle}
            </p>
            <p className="mt-5 text-lg font-medium leading-snug text-paper">{info.plain}</p>
            <p className="mt-3 text-sm leading-relaxed text-paper/70">{info.description}</p>
            <div className="mt-5 flex flex-wrap gap-2" dir="ltr">
              {p.stack.map((s) => (
                <span key={s} className="rounded-full border border-white/15 px-3 py-1 font-mono text-[0.6875rem] text-paper/70">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={p.demo ?? p.code} target="_blank" rel="noopener noreferrer" className="rounded-full px-6 py-3 text-sm font-medium text-black no-underline" style={{ background: p.accent }}>
              {p.demo ? t.work.live : t.work.github}
            </a>
            {p.story && (
              <a href={p.story} className="rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-paper no-underline transition hover:border-acid hover:text-acid">
                {t.work.story}
              </a>
            )}
            {p.demo && p.code && (
              <a href={p.code} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-paper no-underline transition hover:border-acid hover:text-acid">
                {t.work.code}
              </a>
            )}
          </div>
        </div>
      </m.div>
    </m.div>,
    document.body,
  )
}

function useIsLg() {
  const { lite } = usePerf()
  const [lg, setLg] = useState(false)
  useEffect(() => {
    if (lite) {
      setLg(false)
      return
    }
    const mq = window.matchMedia('(min-width: 1024px) and (min-height: 640px)')
    const on = () => setLg(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [lite])
  return lg
}

function Card({ p, i, total }: { p: P; i: number; total: number }) {
  const { t } = useI18n()
  const { lite } = usePerf()
  const lg = useIsLg()
  const [open, setOpen] = useState(false)
  const [from, setFrom] = useState<DOMRect | null>(null)
  const visualBox = useRef<HTMLDivElement>(null)
  const openFocus = () => {
    setFrom(visualBox.current?.getBoundingClientRect() ?? null)
    setOpen(true)
  }
  const wrap = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const info = t.work.items[i]

  // stacking (desktop only): shrink + dim as the next card slides over
  const { scrollYProgress } = useScroll({ target: wrap, offset: ['start start', 'end start'] })
  const last = i === total - 1
  const scale = useTransform(scrollYProgress, [0, 1], [1, lg && !last ? 0.92 : 1])
  const dim = useTransform(scrollYProgress, [0, 1], [0, lg && !last ? 0.55 : 0])

  // tilt + glare (mouse only)
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 })
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 })
  const gx = useMotionValue(50)
  const gy = useMotionValue(50)
  const glare = useMotionTemplate`radial-gradient(500px circle at ${gx}% ${gy}%, rgba(255,255,255,0.1), transparent 55%)`

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const r = card.current!.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * 5)
    rx.set(-(py - 0.5) * 5)
    gx.set(px * 100)
    gy.set(py * 100)
  }
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  const accent = p.accent

  return (
    <m.div
      ref={wrap}
      className="mb-6 lg:sticky lg:mb-0"
      style={{ top: lg ? `${6 + i * 2.2}vh` : undefined, perspective: 1600 }}
      // scatter → settle: each card arrives tilted and off to one side, then snaps into place
      initial={lite ? { opacity: 0, y: 40 } : { opacity: 0, y: 90, x: i % 2 ? -70 : 70, rotate: i % 2 ? -5 : 5 }}
      whileInView={{ opacity: 1, y: 0, x: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={lite ? { duration: 0.7, ease: [0.16, 1, 0.3, 1] } : { type: 'spring', stiffness: 70, damping: 15, mass: 0.9 }}
    >
      <m.div
        ref={card}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{
          scale,
          rotateX: rx,
          rotateY: ry,
          transformOrigin: 'top center',
          background: `radial-gradient(90% 90% at 100% 110%, ${p.accent}30, transparent 65%), linear-gradient(135deg, #0e1648, #070a16 75%)`,
        }}
        className="relative grid overflow-hidden rounded-[1.5rem] border border-white/10 sm:rounded-[2rem] lg:mb-[10vh] lg:min-h-[68vh] lg:grid-cols-[1.05fr_1fr]"
      >
        <m.div className="pointer-events-none absolute inset-0 z-20" style={{ background: glare }} />
        <m.div className="pointer-events-none absolute inset-0 z-30 bg-black" style={{ opacity: dim }} />

        <span aria-hidden dir="ltr" className="outline-text pointer-events-none absolute end-6 top-2 z-0 hidden font-serif text-[9rem] italic leading-none opacity-50 lg:block">
          {String(i + 1).padStart(2, '0')}
        </span>

        <div className="relative z-10 flex flex-col justify-between p-5 sm:p-10 lg:p-12">
          <div>
            <div className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] sm:mb-6">
              <span style={{ color: accent }} dir="ltr">
                {String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              {p.featured && <span className="rounded-full border border-white/20 px-3 py-1 text-paper/70">{t.work.featured}</span>}
            </div>
            <h3 className="display text-[clamp(2.3rem,4.8vw,4.8rem)] leading-[0.98]" dir="ltr" style={{ textAlign: 'start' }}>
              {p.title}
            </h3>
            <p className="mt-2 font-serif text-xl italic sm:text-2xl" style={{ color: accent }}>
              {info.subtitle}
            </p>
            <p className="mt-5 max-w-md text-lg font-medium leading-snug text-paper sm:mt-6 sm:text-xl">{info.plain}</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-paper/70">{info.description}</p>
            <div className="mt-5 flex flex-wrap gap-2 sm:mt-6" dir="ltr">
              {p.stack.map((s) => (
                <span key={s} className="rounded-full border border-white/15 px-3 py-1 font-mono text-[0.6875rem] text-paper/70">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
            <a
              href={p.demo ?? p.code}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Open"
              className="rounded-full px-6 py-3 text-sm font-medium text-black no-underline"
              style={{ background: accent }}
            >
              {p.demo ? t.work.live : t.work.github}
            </a>
            {p.story && (
              <a href={p.story} className="rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-paper no-underline transition hover:border-acid hover:text-acid">
                {t.work.story}
              </a>
            )}
            {p.demo && p.code && (
              <a
                href={p.code}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-paper no-underline transition hover:border-acid hover:text-acid"
              >
                {t.work.code}
              </a>
            )}
          </div>
        </div>

        <div
          ref={visualBox}
          role="button"
          tabIndex={0}
          aria-label={`${t.work.expand}: ${p.title}`}
          data-cursor="Open"
          onClick={openFocus}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), openFocus())}
          className="relative z-10 cursor-pointer p-4 pt-0 sm:p-6 sm:pt-0 lg:p-8"
        >
          <Visual p={p} />
        </div>
      </m.div>
      <AnimatePresence>{open && <Focus p={p} i={i} from={from} onClose={() => setOpen(false)} />}</AnimatePresence>
    </m.div>
  )
}

export function Projects() {
  const { t } = useI18n()
  return (
    <section id="work" className="section-pad relative py-16 sm:py-24 lg:py-40">
      <Reveal>
        <p className="eyebrow mb-5 sm:mb-6">{t.work.eyebrow}</p>
        <h2 className="mb-12 display max-w-5xl text-[clamp(2.1rem,5.4vw,5.4rem)] leading-[1.02] sm:mb-20">
          {t.work.a}
          <span className="accent">{t.work.b}</span>
        </h2>
      </Reveal>
      {projects.map((p, i) => p.featured && <Card key={p.title} p={p} i={i} total={projects.filter((x) => x.featured).length} />)}

      <h3 className="display mb-6 mt-14 text-2xl sm:text-3xl">{t.work.more}</h3>
      <ul className="grid gap-4 md:grid-cols-3">
        {projects.map(
          (p, i) =>
            !p.featured && (
              <li key={p.title} className="flex flex-col rounded-2xl border border-white/10 p-5 transition duration-300 hover:-translate-y-1 hover:border-acid/60">
                <h4 className="display text-xl" dir="ltr" style={{ textAlign: 'start', color: p.accent }}>{p.title}</h4>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-paper/80">{t.work.items[i].plain}</p>
                <div className="mt-4 flex flex-wrap gap-4 text-sm">
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" className="text-acid underline underline-offset-4">{t.work.live}</a>
                  <a href={p.code} target="_blank" rel="noopener noreferrer" className="text-paper underline underline-offset-4">{t.work.code}</a>
                </div>
              </li>
            ),
        )}
      </ul>
    </section>
  )
}
