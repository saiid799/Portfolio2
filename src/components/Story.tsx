import { animate, m, useMotionValueEvent, useScroll } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useI18n } from '../i18n'
import { usePerf } from '../perf'
import { ease, Reveal } from './fx'

/**
 * "How I work": Build → Test → Prove. On large screens the section pins and the scroll picks the scene;
 * on phones and tablets the three scenes simply stack. Every scene has a small demo that starts when
 * the scene is shown and can be replayed.
 */

function usePinned() {
  const { lite } = usePerf()
  const [on, setOn] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (min-height: 640px)')
    const f = () => setOn(mq.matches)
    f()
    mq.addEventListener('change', f)
    return () => mq.removeEventListener('change', f)
  }, [lite])
  return on
}

/* 01 — two bars race to "loaded" */
function Race({ labels }: { labels: string[] }) {
  return (
    <div className="flex w-full max-w-md flex-col gap-6 px-2" dir="ltr">
      {labels.map((label, i) => {
        const fast = i === 1
        return (
          <div key={label}>
            <div className="mb-2 flex justify-between font-mono text-xs uppercase tracking-wider">
              <span className={fast ? 'text-acid' : 'text-mute'}>{label}</span>
              <m.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: fast ? 0.9 : 3.2 }}>
                {fast ? '0.9 s' : '3.2 s'}
              </m.span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-white/10">
              <m.div
                className="h-full w-full origin-left rounded-full"
                style={{ background: fast ? 'var(--color-acid)' : 'rgba(255,255,255,.35)' }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: fast ? 0.9 : 3.2, ease: fast ? [0.16, 1, 0.3, 1] : 'linear' }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* 02 — a scan ticks through three checks */
function Scan({ title, items, ok }: { title: string; items: string[]; ok: string }) {
  const [done, setDone] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setDone((d) => (d < items.length ? d + 1 : d)), 800)
    return () => clearInterval(id)
  }, [items.length])
  return (
    <div className="w-full max-w-md rounded-2xl border border-white/15 bg-black/30 p-5 font-mono text-sm">
      <p className="mb-4 flex items-center gap-2 text-mute">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-acid opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-acid" />
        </span>
        {title}
      </p>
      <ul className="flex flex-col gap-3">
        {items.map((it, i) => (
          <li key={it} className="flex items-center justify-between gap-3 border-b border-white/10 pb-2">
            <span className={i < done ? 'text-paper' : 'text-mute'}>{it}</span>
            <span className={`text-xs font-bold ${i < done ? 'text-acid' : 'text-mute'}`}>{i < done ? `✓ ${ok}` : '…'}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* 03 — numbers that count up, from this portfolio's own projects */
function Proof({ labels }: { labels: { cases: string; matched: string; wrong: string } }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    const c = animate(0, 685, { duration: 1.8, ease, onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [])
  return (
    <div className="flex w-full max-w-md flex-col items-start gap-5" dir="ltr">
      <div>
        <div className="font-serif text-8xl italic leading-none text-acid sm:text-9xl">{n}</div>
        <div className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-mute">{labels.cases}</div>
      </div>
      <div className="flex flex-wrap gap-3">
        {[
          ['≈ 88%', labels.matched],
          ['0', labels.wrong],
        ].map(([v, l], i) => (
          <m.div
            key={l}
            className="rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 + i * 0.2, duration: 0.6, ease }}
          >
            <div className="display text-2xl">{v}</div>
            <div className="font-mono text-[0.6875rem] uppercase tracking-wider text-mute">{l}</div>
          </m.div>
        ))}
      </div>
    </div>
  )
}

function Scene({ i, active, pinned }: { i: number; active: boolean; pinned: boolean }) {
  const { t } = useI18n()
  const s = t.story
  const sc = s.scenes[i]
  const [run, setRun] = useState(0)
  const box = useRef<HTMLElement>(null)
  const [seen, setSeen] = useState(false)
  // stacked layout: start the demo when the card scrolls into view
  useEffect(() => {
    if (pinned || !box.current) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.4 })
    io.observe(box.current)
    return () => io.disconnect()
  }, [pinned])
  const play = pinned ? active : seen
  // start fresh each time the scene is shown
  const key = `${run}-${play ? 'on' : 'off'}`

  return (
    <article
      ref={box}
      data-on={active}
      className="grid items-center gap-8 rounded-3xl border border-white/10 bg-ink-2/40 p-6 sm:p-10 lg:col-start-1 lg:row-start-1 lg:grid-cols-2 lg:gap-14 lg:border-0 lg:bg-transparent lg:p-0 lg:transition-[opacity,visibility] lg:duration-500 lg:data-[on=false]:invisible lg:data-[on=false]:opacity-0"
      aria-hidden={pinned && !active}
    >
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-acid">{sc.n}</p>
        <h3 className="display mt-4 text-[clamp(2rem,4.4vw,4.4rem)] leading-[1.02]">
          {sc.a}
          <span className="accent">{sc.b}</span>
        </h3>
        <p className="mt-5 max-w-md text-base leading-relaxed text-paper/80 sm:text-lg">{sc.p}</p>
      </div>
      <div className="relative flex min-h-[260px] flex-col items-center justify-center gap-4 rounded-2xl border border-white/10 bg-black/25 p-5 pb-14 sm:p-8 sm:pb-14">
        {play && (
          <div key={key} className="flex w-full justify-center">
            {i === 0 && <Race labels={s.race} />}
            {i === 1 && <Scan title={s.scan.title} items={s.scan.items} ok={s.scan.ok} />}
            {i === 2 && <Proof labels={s.proof} />}
          </div>
        )}
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          className="absolute bottom-3 end-3 flex min-h-9 items-center gap-1.5 rounded-full border border-white/20 px-3 font-mono text-[0.6875rem] uppercase tracking-wider text-paper/80 transition hover:border-acid hover:text-acid"
        >
          <span aria-hidden>↻</span> {s.replay}
        </button>
        {i === 0 && <span className="absolute bottom-3 start-4 font-mono text-[0.6875rem] uppercase tracking-wider text-mute">{s.illustration}</span>}
      </div>
    </article>
  )
}

export function Story() {
  const { t } = useI18n()
  const pinned = usePinned()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [idx, setIdx] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => setIdx(Math.min(2, Math.max(0, Math.floor(v * 3 * 0.999)))))

  return (
    <section id="story" ref={ref} className={`relative ${pinned ? 'h-[330svh]' : ''}`} aria-label={t.story.eyebrow}>
      <div className={pinned ? 'sticky top-0 flex h-svh flex-col justify-center' : 'py-16 sm:py-24'}>
        <div className="section-pad">
          <Reveal>
            <p className="eyebrow mb-5">{t.story.eyebrow}</p>
            <h2 className="display mb-8 max-w-5xl text-[clamp(2rem,5vw,4.8rem)] leading-[1.02] lg:mb-12">
              {t.story.a}
              <span className="accent">{t.story.b}</span>
              {t.story.c}
            </h2>
          </Reveal>
          <div className="grid gap-5 lg:gap-0">
            {[0, 1, 2].map((i) => (
              <Scene key={i} i={i} active={idx === i} pinned={pinned} />
            ))}
          </div>
          {pinned && (
            <ol className="mt-10 flex gap-3" aria-hidden>
              {[0, 1, 2].map((i) => (
                <li key={i} className="h-1 w-16 overflow-hidden rounded-full bg-white/15">
                  <span className="block h-full bg-acid transition-all duration-500" style={{ width: idx >= i ? '100%' : '0%' }} />
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  )
}
