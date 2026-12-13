import { Roll, useThumb } from '../components/fx'
import { Icon } from '../components/Icon'
import { createFileRoute, Link } from '@tanstack/react-router'
import { m, domAnimation, LazyMotion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { useState, type CSSProperties, type PointerEvent } from 'react'
import { openCv } from '../components/Cv'
import { Depth, useSink } from '../components/Depth'
import { Evidence } from '../components/Evidence'
import { Screen } from '../components/Screen'
import { facts, projects, type Project } from '../data'
import { useI18n } from '../i18n'
import { ui } from '../ui'

export const Route = createFileRoute('/')({ component: Home })

const ease = [0.16, 1, 0.3, 1] as const
const full = 'h-[calc(100dvh-var(--top)-var(--bottom))] lg:h-[calc(100dvh-5rem)]'

/** where the three proofs float: beside the head and shoulders, never on the face */
const PLACES = ['start-2 top-[56%] lg:-start-20 lg:top-[50%]', 'end-2 top-[14%] lg:-end-6 lg:top-[20%]', 'end-2 top-[62%] lg:-end-12 lg:top-[66%]']

/** The first scene: my name runs behind me, the claim stands in front. The layers follow the pointer. */
function Opening() {
  const { t, lang } = useI18n()
  const x = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 })
  const near = useTransform(x, (v) => v * 26)
  const far = useTransform(x, (v) => v * -44)
  const front = useTransform(x, (v) => v * 72)
  // scrolling away, the layers part: the far name lags, the portrait follows, the words leave first
  const { scrollY } = useScroll()
  const flat = useReducedMotion()
  const farY = useTransform(scrollY, [0, 700], [0, flat ? 0 : 260])
  const midY = useTransform(scrollY, [0, 700], [0, flat ? 0 : 140])
  const midScale = useTransform(scrollY, [0, 700], [1, flat ? 1 : 0.86])
  const fade = useTransform(scrollY, [120, 620], [1, flat ? 1 : 0.15])
  const move = (e: PointerEvent<HTMLElement>) => e.pointerType === 'mouse' && x.set(e.clientX / window.innerWidth - 0.5)
  const line = (text: string, delay: number, className = '') => (
    <span className="block overflow-hidden pb-[0.08em]">
      <m.span className={`block ${className}`} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1.1, delay, ease }}>
        {text}
      </m.span>
    </span>
  )

  return (
    <section onPointerMove={move} className="relative flex min-h-[calc(100dvh-var(--top)-var(--bottom))] flex-col overflow-hidden lg:block lg:h-[calc(100dvh-5rem)] lg:min-h-[36rem]">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_70%_40%,#232c9a_0%,transparent_70%)] rtl:-scale-x-100" />

      <Depth />

      <m.div aria-hidden style={{ x: far, y: farY }} className="pointer-events-none absolute inset-x-0 top-[6%] overflow-hidden" dir="ltr">
        <div className="drift flex w-max whitespace-nowrap">
          {[0, 1].map((i) => (
            <span key={i} className="display outline-word pe-[0.3em] text-[clamp(7rem,24vw,22rem)] leading-none">
              ALI MAHMOUD ALI
            </span>
          ))}
        </div>
      </m.div>

      <m.div style={{ y: midY, scale: midScale, opacity: fade }} className="relative min-h-[14rem] flex-1 lg:absolute lg:inset-y-0 lg:end-[6%] lg:z-[1]">
        <m.div style={{ x: near }} initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, ease }} className="absolute inset-0 lg:static lg:h-full">
        <img
          src="/images/portrait.webp"
          alt={t.name}
          width={819}
          height={1024}
          fetchPriority="high"
          className="absolute left-1/2 top-0 h-full w-auto max-w-none -translate-x-1/2 [mask-image:radial-gradient(52%_60%_at_50%_42%,#000_55%,transparent_100%)] lg:static lg:translate-x-0"
        />
        </m.div>

        <m.ul style={{ x: front }} className="pointer-events-none absolute inset-0 m-0 p-0">
          {facts.map((f, i) => (
            <m.li key={f.value} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.9 + i * 0.18, ease }} className={`absolute list-none ${PLACES[i]}`}>
              <span className="proof glass flex max-w-[6.5rem] flex-col rounded-2xl px-3 py-2 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.9)] sm:max-w-[9.5rem] sm:px-4 sm:py-3" style={{ '--i': i } as CSSProperties}>
                <bdi className="display text-2xl text-lime sm:text-4xl">{f.value}</bdi>
                <span className="text-[0.6875rem] leading-tight text-paper/80 sm:text-sm">{t.about.facts[i].label}</span>
              </span>
            </m.li>
          ))}
        </m.ul>
      </m.div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink via-ink/80 to-transparent max-lg:hidden" />

      <div className="relative -mt-6 flex flex-col justify-end px-5 pb-5 sm:px-10 lg:z-[2] lg:mt-0 lg:h-full lg:pb-12">
        <p className="m-0 mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <span className="flex items-center gap-2 rounded-lg bg-lime/12 px-2.5 py-1 font-semibold text-lime">
            <span aria-hidden className="size-2 animate-pulse rounded-full bg-lime" />
            {t.hero.available}
          </span>
          <span className="text-mute">{t.role}</span>
        </p>
        <h1 key={lang} aria-label={`${t.hero.l2} ${t.hero.l3}${t.hero.accent}`}className="display m-0 max-w-[14ch] text-[clamp(2.3rem,min(10.5vw,6.4vh),4.5rem)] leading-[1.02] lg:text-[clamp(3.5rem,min(7vw,12vh),8rem)]">
          {line(t.hero.l2, 0.15)}
          {line(t.hero.l3.trim(), 0.25)}
          {line(t.hero.accent, 0.35, 'shine')}
        </h1>
        <p className="m-0 mt-3 max-w-md leading-relaxed text-paper/80 sm:text-lg">{t.hero.sub}</p>
        <div className="mt-4 flex flex-wrap items-center gap-3 max-sm:[&>.btn]:flex-1 max-sm:[&>.btn]:basis-52">
          <a href="#scene-0" className="btn btn-lime">
            <Roll>{t.hero.cta1}</Roll>
            <span aria-hidden className="disc"><Icon name="down" className="size-5" /></span>
          </a>
          <button type="button" onClick={openCv} className="btn btn-line">
            <Roll>{t.cv.hero}</Roll>
            <span aria-hidden className="disc"><Icon name="doc" className="size-5" /></span>
          </button>
          <span className="sr-only">{ui[lang].me}</span>
        </div>
      </div>
    </section>
  )
}

/** One project, one world: its colour lights the stage and its screen stands up as you arrive. */
function Scene({ p, i }: { p: Project; i: number }) {
  const { t } = useI18n()
  const info = t.work.items[i]
  const view = { once: false, amount: 0.3 } as const
  return (
    <section
      id={`scene-${i}`}
      className={`scene sticky top-14 min-h-[34rem] overflow-hidden rounded-t-[2rem] border-t border-white/10 lg:top-20 ${full}`}
      style={{ background: `radial-gradient(85% 75% at 68% 38%, color-mix(in oklab, ${p.accent} 42%, #070a1f) 0%, #070a1f 76%)` }}
    >
      <Depth className="opacity-60" />
      <div className="relative mx-auto grid h-full max-w-[100rem] content-center gap-4 px-5 sm:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-12">
        <div className="relative z-10 min-w-0">
          <m.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={view} className="m-0 font-mono text-sm" style={{ color: p.accent }}>
            <bdi dir="ltr">
              {String(i + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </bdi>
          </m.p>
          <m.h2 initial={{ opacity: 0, x: -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={view} transition={{ duration: 0.9, ease }} className="display m-0 mt-2 text-[clamp(2.4rem,6.4vw,7rem)] leading-[0.95] lg:whitespace-nowrap lg:text-[clamp(2.4rem,4.9vw,6rem)]">
            <bdi>{p.title}</bdi>
          </m.h2>
          <p className="mt-3 max-w-md leading-relaxed text-paper/85 sm:text-xl">{info.plain}</p>
          <div className="mt-5 max-w-md max-lg:hidden">
            <Evidence p={p} />
          </div>
          <div className="mt-5 flex flex-wrap gap-3 max-lg:hidden">
            <Actions p={p} />
          </div>
        </div>

        <div className="min-w-0 [perspective:1400px]">
          <m.div
            initial={{ opacity: 0, rotateX: 38, scale: 0.82, y: 60 }}
            whileInView={{ opacity: 1, rotateX: 0, scale: 1, y: 0 }}
            viewport={view}
            transition={{ duration: 1.1, ease }}
            className="mx-auto w-full max-w-[min(100%,95vh)] lg:[rotate:y_-8deg] lg:rtl:[rotate:y_8deg]"
          >
            <div className="layers" style={{ '--accent': p.accent } as CSSProperties}>
              <Screen p={p} />
            </div>
          </m.div>
        </div>

        <div className="flex flex-wrap gap-3 lg:hidden">
          <Actions p={p} />
        </div>
      </div>
    </section>
  )
}

function Actions({ p }: { p: Project }) {
  const { t } = useI18n()
  return (
    <>
      <a href={p.demo ?? p.code} target="_blank" rel="noopener noreferrer" className="btn btn-main">
        <Roll>{(p.demo ? t.work.live : t.work.github).replace(' ↗', '')}</Roll>
        <span aria-hidden className="disc"><Icon name="out" className="size-5" /></span>
      </a>
      <Link to="/work" search={{ p: p.title }} className="btn btn-line">
        <Roll>{t.work.expand}</Roll>
      </Link>
    </>
  )
}

/** The same work as a quiet list, for people who want to scan. */
function List() {
  const { t } = useI18n()
  return (
    <ul className="m-0 mx-auto max-w-5xl px-5 pb-28 pt-6">
      {projects.map((p, i) => (
        <li key={p.title} className="reveal list-none border-t border-line">
          <Link to="/work" search={{ p: p.title }} className="group flex items-center gap-5 py-5 text-paper no-underline">
            <span className="w-28 shrink-0 sm:w-44">
              <Screen p={p} />
            </span>
            <span className="min-w-0 flex-1">
              <bdi className="display block text-2xl group-hover:text-lime sm:text-4xl">{p.title}</bdi>
              <span className="block text-sm text-mute sm:text-base">{t.work.items[i].plain}</span>
            </span>
            <span aria-hidden className="disc"><Icon name="go" className="size-5" /></span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

function Home() {
  const { t, lang } = useI18n()
  const [list, setList] = useState(false)
  const thumb = useThumb()
  const stack = useSink(!list)
  return (
    <LazyMotion features={domAnimation}>
      <Opening />

      <div className="flex justify-center py-4">
        <div ref={thumb} role="group" className="seg glass flex rounded-full p-1 text-sm font-semibold">
          {[t.work.eyebrow.replace(/^\(.*?\)\s*/, ''), ui[lang].all].map((label, i) => (
            <button key={label} type="button" aria-pressed={list === !!i} onClick={() => setList(!!i)} className={`min-h-11 rounded-full px-5 ${list === !!i ? 'text-ink' : 'text-mute'}`}>
              {label}
            </button>
          ))}
        </div>
      </div>

      {list ? (
        <List />
      ) : (
        <div ref={stack}>
          {projects.map((p, i) => (
            <Scene key={p.title} p={p} i={i} />
          ))}
        </div>
      )}

      <section className="relative z-10 flex min-h-[60dvh] flex-col items-center justify-center gap-8 rounded-t-[2rem] bg-ink px-5 py-20 text-center">
        <Depth />
        <h2 className="display relative m-0 text-[clamp(3rem,9vw,9rem)] leading-[0.98]">
          {t.contact.l1}
          <span className="shine block">{t.contact.l2}</span>
        </h2>
        <Link to="/contact" className="btn btn-lime !relative text-lg">
          <Roll>{t.nav.talk}</Roll>
          <span aria-hidden className="disc"><Icon name="go" className="size-5" /></span>
        </Link>
      </section>
    </LazyMotion>
  )
}
