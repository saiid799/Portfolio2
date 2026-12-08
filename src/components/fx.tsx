import {
  m,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  animate,
  useInView,
  type MotionValue,
} from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useI18n } from '../i18n'
import { hintedLite, usePerf } from '../perf'

export const ease = [0.16, 1, 0.3, 1] as const

/* ───────── Preloader: counter + curtain ───────── */
export function Preloader({ onDone }: { onDone: () => void }) {
  const { t } = useI18n()
  const [n, setN] = useState(0)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden'
    let seen = false
    try {
      seen = sessionStorage.getItem('seen') === '1'
      sessionStorage.setItem('seen', '1')
    } catch {}
    const duration = seen ? 0.25 : hintedLite() ? 0.6 : 1.2
    let done = false
    const finish = () => {
      if (done) return
      done = true
      setN(100)
      setGone(true)
      document.documentElement.style.overflow = ''
      if (!window.location.hash) window.scrollTo(0, 0)
      onDone()
    }
    const c = animate(0, 100, {
      duration,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setN(Math.round(v)),
      onComplete: finish,
    })
    // frames can stall (background tab, power saving): never leave the curtain down
    const fallback = setTimeout(finish, duration * 1000 + 900)
    return () => {
      c.stop()
      clearTimeout(fallback)
      document.documentElement.style.overflow = ''
    }
  }, [onDone])

  return (
    <div
      dir="ltr"
      className={`preloader fixed inset-0 z-[100] flex items-end justify-between gap-4 bg-ink p-5 transition-[transform,visibility] duration-[850ms] ease-[cubic-bezier(0.76,0,0.24,1)] sm:p-12 ${
        gone ? 'pointer-events-none invisible -translate-y-full' : ''
      }`}
    >
      <div className="font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-mute sm:text-xs">
        {t.name}
        <br />
        {t.preloader} — {new Date().getFullYear()}
      </div>
      <div className="display text-[22vw] leading-[0.8] text-paper sm:text-[13vw]">
        {String(n).padStart(2, '0')}
        <span className="accent">%</span>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1 origin-left bg-acid" style={{ transform: `scaleX(${n / 100})` }} />
    </div>
  )
}

/* ───────── Custom cursor (fine pointers only) ───────── */
export function Cursor() {
  const { lite } = usePerf()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })
  const rx = useSpring(x, { stiffness: 140, damping: 18, mass: 0.6 })
  const ry = useSpring(y, { stiffness: 140, damping: 18, mass: 0.6 })
  const [big, setBig] = useState(false)
  const [label, setLabel] = useState('')
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (lite || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      setEnabled(false)
      return
    }
    setEnabled(true)
    document.body.classList.add('has-cursor')
    const root = document.documentElement
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      root.style.setProperty('--mx', e.clientX + 'px')
      root.style.setProperty('--my', e.clientY + 'px')
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>('a,button,[data-cursor]')
      setBig(!!t)
      setLabel(t?.dataset.cursor ?? '')
    }
    window.addEventListener('pointermove', move)
    return () => {
      window.removeEventListener('pointermove', move)
      document.body.classList.remove('has-cursor')
    }
  }, [x, y, lite])

  if (!enabled) return null
  return (
    <>
      <m.div
        className="pointer-events-none fixed left-0 top-0 z-[95] h-2 w-2 rounded-full bg-acid"
        style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
      />
      <m.div
        className="pointer-events-none fixed left-0 top-0 z-[94] flex items-center justify-center rounded-full border border-acid/70 font-mono text-[0.6875rem] uppercase tracking-widest text-ink"
        style={{ x: rx, y: ry, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: label ? 88 : big ? 56 : 34,
          height: label ? 88 : big ? 56 : 34,
          backgroundColor: label ? 'rgba(217,255,67,1)' : big ? 'rgba(217,255,67,0.15)' : 'rgba(217,255,67,0)',
        }}
        transition={{ duration: 0.25, ease }}
      >
        {label}
      </m.div>
    </>
  )
}

/* ───────── Scroll progress bar ───────── */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <m.div
      className="fixed inset-x-0 top-0 z-[80] h-[3px] origin-left bg-acid rtl:origin-right"
      style={{ scaleX }}
    />
  )
}

/* ───────── Magnetic wrapper ───────── */
export function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 15, mass: 0.3 })
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 15, mass: 0.3 })
  return (
    <m.div
      ref={ref}
      className="inline-block"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = ref.current!.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </m.div>
  )
}

const ARABIC = /[؀-ۿ]/

/* ───────── Text rise. Latin → per-letter; Arabic → per-word (keeps letters joined) ───────── */
export function SplitLetters({
  text,
  delay = 0,
  className = '',
  start = true,
}: {
  text: string
  delay?: number
  className?: string
  start?: boolean
}) {
  const perf = usePerf()
  // frozen once the intro starts, so a late tier change never replays it
  const mode = useRef(perf.lite)
  if (!start) mode.current = perf.lite
  if (mode.current) {
    const words = text.split(' ')
    return (
      <span className={className} aria-label={text}>
        {words.map((w, i) => (
          <span key={i} aria-hidden>
            <span className="-my-[0.14em] inline-block overflow-hidden py-[0.14em] align-bottom">
              <m.span
                className="inline-block"
                initial={{ y: '115%' }}
                animate={start ? { y: '0%' } : undefined}
                transition={{ duration: 0.85, ease, delay: delay * 0.7 + i * 0.08 }}
              >
                {w}
              </m.span>
            </span>
            {i < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </span>
    )
  }
  const byWord = ARABIC.test(text)
  const tokens = byWord ? text.split(' ') : text.split(/(?<= )/)
  return (
    <span className={className} aria-label={text}>
      {tokens.map((word, wi) => {
        const offset = tokens.slice(0, wi).join(byWord ? ' ' : '').length
        const pieces = byWord ? [word] : word.split('')
        return (
          <span key={wi} className={`inline-block ${byWord ? 'me-[0.25em]' : 'whitespace-nowrap'}`} aria-hidden>
            {pieces.map((ch, i) => (
              <span key={i} className="inline-block overflow-hidden align-bottom" style={byWord ? { paddingBlock: '0.15em', marginBlock: '-0.15em' } : undefined}>
                <m.span
                  className="inline-block"
                  initial={{ y: '110%', rotate: byWord ? 0 : 8 }}
                  animate={start ? { y: 0, rotate: 0 } : undefined}
                  transition={{ duration: 1, ease, delay: delay + (byWord ? wi * 0.12 : (offset + i) * 0.045) }}
                >
                  {ch === ' ' ? ' ' : ch}
                </m.span>
              </span>
            ))}
          </span>
        )
      })}
    </span>
  )
}

/* ───────── Scroll-scrubbed word reveal ───────── */
export function ScrubText({ text, className = '' }: { text: string; className?: string }) {
  const { weak } = usePerf()
  if (weak) return <p className={className}>{text}</p>
  return <ScrubTextFull text={text} className={className} />
}
function ScrubTextFull({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.4'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  )
}
function Word({
  children,
  progress,
  range,
}: {
  children: string
  progress: MotionValue<number>
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0.12, 1])
  return (
    <m.span style={{ opacity }} className="me-[0.25em] inline-block">
      {children}
    </m.span>
  )
}

/* ───────── Fade/slide in view ───────── */
export function Reveal({
  children,
  delay = 0,
  y = 40,
  className = '',
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </m.div>
  )
}

/* ───────── Counter ───────── */
export function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.8, ease, onUpdate: (n) => setV(Math.round(n)) })
    return () => c.stop()
  }, [inView, to])
  return (
    <span ref={ref} dir="ltr" className="inline-block">
      {v}
      {suffix}
    </span>
  )
}

/* ───────── Velocity-reactive marquee (always LTR so the loop works in RTL pages) ───────── */
export function Marquee({ items, className = '', mark = 'text-acid' }: { items: string[]; className?: string; mark?: string }) {
  const { lite } = usePerf()
  const { scrollY } = useScroll()
  const velocity = useVelocity(scrollY)
  const smooth = useSpring(velocity, { damping: 50, stiffness: 300 })
  const skew = useTransform(smooth, [-3000, 3000], [-10, 10])
  const row = [...items, ...items]
  return (
    <m.div dir="ltr" style={{ skewX: lite ? 0 : skew }} className={`overflow-hidden ${className}`}>
      <div className="marquee-track flex w-max gap-8 whitespace-nowrap pe-8 sm:gap-10 sm:pe-10">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-8 sm:gap-10">
            {t}
            <span aria-hidden className={mark}>✦</span>
          </span>
        ))}
      </div>
    </m.div>
  )
}
