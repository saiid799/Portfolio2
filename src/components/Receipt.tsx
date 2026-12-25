import { useCallback, useEffect, useRef, useState } from 'react'
import { evidence } from '../evidence'
import { useI18n } from '../i18n'
import { Reveal } from './fx'

type Result = { shown: number | null; kb: number; outside: number; jump: number | null; fps: number }

/** Buffered entries the browser already recorded for this visit. Empty when it does not support the type. */
function entries(type: string) {
  return new Promise<PerformanceEntry[]>((resolve) => {
    if (!PerformanceObserver.supportedEntryTypes?.includes(type)) return resolve([])
    const all: PerformanceEntry[] = []
    const o = new PerformanceObserver((l) => all.push(...l.getEntries()))
    o.observe({ type, buffered: true })
    setTimeout(() => (o.disconnect(), resolve(all)), 120)
  })
}

const frames = () =>
  new Promise<number>((resolve) => {
    let n = 0
    let start = 0
    const tick = (t: number) => {
      start ||= t
      if (t - start >= 1000) return resolve(Math.round((n * 1000) / (t - start)))
      n++
      requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  })

async function measure(): Promise<Result> {
  const [paint, shifts, fps] = await Promise.all([entries('largest-contentful-paint'), entries('layout-shift'), frames()])
  const first = performance.getEntriesByName('first-contentful-paint')[0]
  const at = paint.at(-1)?.startTime ?? first?.startTime ?? null
  const files = [...performance.getEntriesByType('navigation'), ...performance.getEntriesByType('resource')] as PerformanceResourceTiming[]
  const canShift = PerformanceObserver.supportedEntryTypes?.includes('layout-shift')
  return {
    shown: at === null ? null : at / 1000,
    kb: Math.round(files.reduce((s, f) => s + (f.encodedBodySize || 0), 0) / 1024),
    outside: files.filter((f) => /^https?:/.test(f.name) && new URL(f.name).host !== location.host).length,
    jump: canShift ? (shifts as (PerformanceEntry & { value: number; hadRecentInput: boolean })[]).reduce((s, e) => s + (e.hadRecentInput ? 0 : e.value), 0) : null,
    fps,
  }
}

/** The claim "it proves it works", applied to this very page: real browser measurements, good or bad. */
export function Receipt() {
  const { lang } = useI18n()
  const r = evidence[lang].receipt
  const box = useRef<HTMLDivElement>(null)
  const [data, setData] = useState<Result | null>(null)
  const run = useCallback(() => {
    setData(null)
    void measure().then(setData)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        run()
      },
      { threshold: 0.4 },
    )
    io.observe(box.current!)
    return () => io.disconnect()
  }, [run])

  const good = !!data && (data.shown ?? 0) <= 2.5 && (data.jump ?? 0) <= 0.1 && data.fps >= 50
  const rows: [string, string | null][] = [
    [r.shown, data && (data.shown === null ? r.unknown : `${data.shown.toFixed(2)} s`)],
    [r.size, data && `${data.kb} KB`],
    [r.outside, data && String(data.outside)],
    [r.jump, data && (data.jump === null ? r.unknown : data.jump.toFixed(2))],
    [r.smooth, data && `${data.fps} fps`],
  ]

  return (
    <section id="receipt" className="section-pad relative grid items-center gap-10 py-20 sm:py-28 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
      <Reveal>
        <p className="eyebrow mb-4">{r.eyebrow}</p>
        <h2 className="display text-[clamp(2.3rem,6vw,6rem)] leading-[1]">
          {r.a}
          <span className="accent block">{r.b}</span>
        </h2>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-paper/85">{r.intro}</p>
      </Reveal>

      <div ref={box} className="mx-auto w-full max-w-md overflow-hidden px-1 pt-3">
        <div aria-hidden className="h-3 rounded-full bg-black/60 shadow-[inset_0_2px_5px_#000,0_1px_0_rgba(255,255,255,.15)]" />
        <div className={`receipt slip mx-3 -mt-1.5 bg-paper px-5 pb-9 pt-7 text-ink sm:px-7 ${data ? 'is-printed' : ''}`} aria-live="polite">
          <p className="flex items-baseline justify-between gap-3 border-b border-dashed border-ink/35 pb-4">
            <span className="display text-xl">{r.title}</span>
            <bdi dir="ltr" className="font-mono text-xs" suppressHydrationWarning>{data ? new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}</bdi>
          </p>
          <dl className="m-0 grid gap-3.5 py-5">
            {rows.map(([label, value]) => (
              <div key={label} className="flex items-baseline justify-between gap-4">
                <dt className="text-[0.9375rem] text-ink/80">{label}</dt>
                <dd className="m-0 shrink-0 text-lg font-semibold tabular-nums"><bdi dir="ltr" className="font-mono">{value ?? '···'}</bdi></dd>
              </div>
            ))}
          </dl>
          <p className="flex min-h-[3.6em] items-start gap-2.5 border-t border-dashed border-ink/35 pt-4 font-semibold">
            {data ? (good ? r.good : r.slow) : r.measuring}
          </p>
          <button type="button" onClick={run} disabled={!data} className="btn mt-3 min-h-11 w-full rounded-full bg-ink px-5 font-semibold text-paper disabled:opacity-50">
            {r.again}
          </button>
        </div>
      </div>
    </section>
  )
}
