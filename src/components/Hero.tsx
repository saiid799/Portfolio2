import { m, useScroll, useTransform, useSpring, useMotionValue } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { profile } from '../data'
import { useI18n } from '../i18n'
import { usePerf } from '../perf'
import { Counter, ease, Magnetic, Marquee, SplitLetters } from './fx'
import { Portrait } from './Portrait'
import { openCv } from './Cv'

/** The proof you can try: copies the command that runs my published scanner. */
function CopyCommand() {
  const [done, setDone] = useState(false)
  const command = 'npx mcp-verdict'
  return (
    <button
      type="button"
      dir="ltr"
      aria-label={command}
      onClick={() =>
        navigator.clipboard?.writeText(command).then(() => {
          setDone(true)
          setTimeout(() => setDone(false), 1600)
        })
      }
      className="glass flex items-center gap-3 rounded-xl px-4 py-2.5 font-mono text-sm text-paper transition hover:border-acid"
    >
      <span aria-hidden className="text-acid">$</span>
      {command}
      <span aria-hidden className="ms-2 w-4 text-mute">{done ? '✓' : '⧉'}</span>
    </button>
  )
}

/**
 * One-screen hero (calc(var(--svh)*100)). Phones/tablets: portrait on top, copy below. Desktop: copy start,
 * portrait end. Headline size scales with viewport width AND height, and shrinks for longer
 * translations so every language fits without scrolling.
 */
export function Hero({ start }: { start: boolean }) {
  const { t } = useI18n()
  const { lite } = usePerf()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const bx = useSpring(useMotionValue(0), { stiffness: 40, damping: 20 })
  const by = useSpring(useMotionValue(0), { stiffness: 40, damping: 20 })
  useEffect(() => {
    if (lite || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const m = (e: PointerEvent) => {
      bx.set((e.clientX / window.innerWidth - 0.5) * 120)
      by.set((e.clientY / window.innerHeight - 0.5) * 120)
    }
    window.addEventListener('pointermove', m)
    return () => window.removeEventListener('pointermove', m)
  }, [bx, by, lite])

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: start ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.9, ease, delay },
  })

  // longer translations → slightly smaller headline (English = 1)
  const chars = Math.max(t.hero.l2.length, t.hero.l3.length + t.hero.accent.length)
  const factor = Math.min(1, 14 / chars)

  return (
    <section id="top" ref={ref} className="hero relative grid min-h-[600px] grid-cols-1 grid-rows-[1fr_auto_auto] overflow-hidden lg:grid-rows-[1fr_auto]">
      <m.div
        aria-hidden
        className="blob blob-violet pointer-events-none absolute left-[2%] top-[8%] h-[46vmin] w-[46vmin]"
        style={{ x: bx, y: by }}
      />
      <div aria-hidden className="gridlines pointer-events-none absolute inset-0" />
      <div aria-hidden className="spotlight pointer-events-none absolute inset-0" />

      <div className="hero-art relative flex min-h-0 items-center justify-center pt-16 lg:contents">
        <Portrait start={start} />
      </div>

      <m.div
        // scroll-linked parallax fights the collapsing address bar on phones: desktop only
        style={{ ...(lite ? null : { y, opacity: fade }), ['--hf' as string]: factor }}
        className="hero-copy section-pad relative z-10 flex flex-col justify-end pb-[calc(var(--svh)*3)] pt-[calc(var(--svh)*2)] lg:w-[62%] lg:justify-center lg:pb-0 lg:pt-20"
      >
        <m.p
          {...fadeUp(0.2)}
          className="glass mb-[calc(var(--svh)*2)] flex items-center gap-2.5 self-start rounded-full px-4 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.1em] sm:text-xs"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-acid opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-acid" />
          </span>
          {t.hero.available}
        </m.p>

        <h1 className="display leading-[0.98] text-[calc(clamp(2.2rem,min(11.5vw,calc(var(--svh)*8)),7.5rem)*var(--hf))] lg:text-[calc(clamp(2.6rem,min(7vw,calc(var(--svh)*12.5)),8.4rem)*var(--hf))]">
          <span className="mb-[calc(var(--svh)*1.2)] block text-[clamp(1rem,calc(var(--svh)*2.6),1.5rem)] font-semibold tracking-normal text-mute">
            {t.hero.l1} <span className="max-sm:hidden">— {t.role}</span>
          </span>
          <span className="block">
            <SplitLetters text={t.hero.l2} start={start} delay={0.2} />
          </span>
          <span className="block">
            <SplitLetters text={t.hero.l3.trim()} start={start} delay={0.6} />{' '}
            <m.span {...fadeUp(0.95)} className="accent inline-block pe-[0.08em]">
              {t.hero.accent}
            </m.span>
          </span>
        </h1>

        <m.p
          {...fadeUp(1.2)}
          className="mt-[calc(var(--svh)*2)] max-w-[38ch] text-[clamp(0.95rem,min(1.6vw,calc(var(--svh)*2.4)),1.3rem)] leading-relaxed text-paper/80 max-lg:[@media(max-height:700px)]:hidden lg:mt-[calc(var(--svh)*2.5)]"
        >
          {t.hero.sub}
        </m.p>

        <m.div {...fadeUp(1.35)} className="mt-[calc(var(--svh)*2.5)] flex flex-wrap gap-3 sm:gap-4 lg:mt-[calc(var(--svh)*3)]">
          <Magnetic>
            <a
              href="#work"
              data-cursor="View"
              className="inline-block rounded-full bg-acid px-6 py-3 font-semibold text-ink no-underline sm:px-8 sm:py-4"
            >
              {t.hero.cta1} ↓
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#contact"
              className="glass inline-block rounded-full px-6 py-3 font-medium text-paper no-underline transition hover:border-acid hover:text-acid sm:px-8 sm:py-4"
            >
              {t.hero.cta2}
            </a>
          </Magnetic>
          <button type="button" onClick={openCv} className="min-h-10 self-center px-1 py-2 text-sm text-paper underline decoration-acid decoration-2 underline-offset-8 hover:text-acid sm:text-base">
            {t.cv.hero}
          </button>
        </m.div>

        {/* newest project: on small screens it lives here instead of covering the photo */}
        <m.a {...fadeUp(1.45)} href="#work" className="mt-4 inline-flex items-center gap-2 self-start font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-paper/80 no-underline lg:hidden">
          <img src="/favicon-daliil.svg" alt="" width={24} height={24} className="h-6 w-6 rounded-lg" />
          <span className="text-acid">{t.hero.latest}</span>
          <bdi>Daliil</bdi>
          <span aria-hidden className="rtl:-scale-x-100">↗</span>
        </m.a>

        {/* real numbers and a command anyone can run, only where the screen is tall enough */}
        <m.div {...fadeUp(1.5)} className="mt-[calc(var(--svh)*4.5)] hidden flex-wrap items-center gap-x-10 gap-y-3 border-t border-white/10 pt-[calc(var(--svh)*2.2)] [@media(min-width:1024px)_and_(min-height:700px)]:flex">
          <dl className="m-0 flex gap-10">
            {[0, 2, 3].map((i) => (
              <div key={i} className="flex flex-col-reverse">
                <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-mute">{t.about.stats[i]}</dt>
                <dd className="display m-0 text-3xl 2xl:text-4xl">
                  <bdi dir="ltr">
                    <Counter to={profile.stats[i].value} suffix={profile.stats[i].suffix} />
                  </bdi>
                </dd>
              </div>
            ))}
          </dl>
          <CopyCommand />
        </m.div>
      </m.div>

      {/* the lime band: what I do, one glance; leads to the focus section */}
      <a href="#work" aria-label={t.nav.work} className="hero-marquee ribbon relative z-10 block bg-acid text-ink no-underline">
        <Marquee
          key={t.ribbon[0]}
          mark="ribbon-mark"
          className="display py-[calc(var(--svh)*1.7)] text-[clamp(1.05rem,calc(var(--svh)*3),2.1rem)]"
          items={[...t.ribbon, ...t.ribbon]}
        />
      </a>
    </section>
  )
}
