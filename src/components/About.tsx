import { m } from 'motion/react'
import { useState } from 'react'
import { demandLinks, facts, profile } from '../data'
import { useI18n } from '../i18n'
import { Counter, ease, Reveal } from './fx'

const LEVEL: Record<string, number> = { top: 5, big: 5, steady: 4, grow: 4, rare: 3 }

function Demand() {
  const { t } = useI18n()
  const d = t.about.demand
  const [i, setI] = useState(0)
  return (
    <div className="mt-14 sm:mt-24">
      <Reveal>
        <h2 className="display text-3xl sm:text-5xl">{d.title}</h2>
        <p className="mt-3 max-w-2xl text-base text-paper/75 sm:text-lg">{d.intro}</p>
      </Reveal>
      <ul className="mt-8 border-b border-white/15 sm:mt-10">
        {d.items.map((x, k) => {
          const open = k === i
          return (
            <li key={x.name} className="border-t border-white/15">
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setI(k)}
                className="group flex min-h-14 w-full items-baseline gap-4 py-4 text-start sm:gap-8 sm:py-5"
              >
                <span className="w-7 shrink-0 font-mono text-xs text-mute">0{k + 1}</span>
                <span className={`display flex-1 text-xl transition-colors sm:text-3xl ${open ? 'text-acid' : 'text-paper group-hover:text-acid'}`}>{x.name}</span>
                <span aria-hidden className="hidden gap-[3px] sm:flex">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span key={n} className={`h-3 w-1.5 rounded-sm ${n <= (LEVEL[x.signal] ?? 3) ? 'bg-acid' : 'bg-white/15'}`} />
                  ))}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-mute">{d.signals[x.signal as keyof typeof d.signals]}</span>
                <span aria-hidden className={`font-mono text-lg text-acid transition-transform duration-300 ${open ? 'rotate-45' : ''}`}>+</span>
              </button>
              {open && (
                <m.div
                  className="grid gap-6 pb-8 ps-11 sm:grid-cols-2 sm:gap-10 sm:ps-[3.75rem]"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease }}
                >
                  <div>
                    <p className="eyebrow mb-2">{d.why}</p>
                    <p className="text-base leading-relaxed text-paper/85 sm:text-lg">{x.why}</p>
                  </div>
                  <div>
                    <p className="eyebrow mb-2">{d.proof}</p>
                    <p className="text-base leading-relaxed text-paper/85 sm:text-lg">{x.proof}</p>
                    <a href={demandLinks[k]} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm text-acid underline underline-offset-4">
                      {d.see} <span aria-hidden className="rtl:-scale-x-100">→</span>
                    </a>
                  </div>
                </m.div>
              )}
            </li>
          )
        })}
      </ul>
      <p className="mt-4 text-xs text-mute">{d.note}</p>
    </div>
  )
}

export function About() {
  const { t } = useI18n()
  return (
    <section id="about" className="section-pad relative py-20 sm:py-32 lg:py-48">
      <Reveal>
        <p className="eyebrow mb-8 sm:mb-10">{t.about.eyebrow}</p>
      </Reveal>

      <Reveal>
        <h2 className="display max-w-4xl text-[clamp(1.9rem,4.4vw,4rem)] leading-[1.12]">{t.about.lead}</h2>
      </Reveal>

      <div className="mt-10 grid gap-6 sm:mt-14 lg:grid-cols-[minmax(0,18rem)_1fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow">{t.about.doTitle}</p>
        </Reveal>
        <dl>
          {t.about.does.map((x, i) => (
            <Reveal key={x.k} delay={i * 0.06} y={18}>
              <div className="grid gap-1 border-t border-white/15 py-5 sm:grid-cols-[14rem_1fr] sm:gap-10 sm:py-6">
                <dt className="display text-xl text-acid sm:text-2xl">{x.k}</dt>
                <dd className="max-w-xl text-lg leading-relaxed text-paper/85">{x.v}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>

      <Demand />

      <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/15 pt-8 sm:mt-24 lg:grid-cols-4">
        {profile.stats.map((s, i) => (
          <Reveal key={i} delay={i * 0.08} y={20}>
            <dd className="font-serif text-6xl italic leading-none text-acid sm:text-8xl">
              <Counter to={s.value} suffix={s.suffix} />
            </dd>
            <dt className="mt-3 text-sm text-paper/75 sm:text-base">{t.about.stats[i]}</dt>
          </Reveal>
        ))}
      </dl>

      <div className="mt-16 grid gap-8 sm:mt-24 lg:grid-cols-[minmax(0,18rem)_1fr] lg:gap-16">
        <Reveal>
          <h2 className="display text-3xl leading-[1.05] sm:text-5xl lg:sticky lg:top-28">{t.about.factsTitle}</h2>
        </Reveal>
        <ol>
          {facts.map((f, i) => (
            <Reveal key={f.value} delay={i * 0.08} y={24}>
              <li className="border-t border-white/15 first:border-t-0 lg:first:border-t">
                <a
                  href={f.link}
                  target={f.link.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[minmax(5.5rem,auto)_1fr] items-baseline gap-x-6 py-7 text-paper no-underline sm:grid-cols-[10rem_1fr] sm:gap-x-10 sm:py-10"
                >
                  <bdi className="font-serif text-6xl italic leading-none text-acid sm:text-8xl">{f.value}</bdi>
                  <span>
                    <span className="display block text-xl sm:text-3xl">{t.about.facts[i].label}</span>
                    <span className="mt-3 inline-flex items-baseline gap-2 rounded-2xl border border-acid/40 px-3 py-1.5 text-sm text-paper">
                      <span className="shrink-0 whitespace-nowrap font-mono text-[10px] uppercase tracking-wider text-acid">{t.about.inShort}</span>
                      {t.about.facts[i].short}
                    </span>
                    <span className="mt-4 block max-w-xl text-base leading-relaxed text-paper/75 sm:text-lg">{t.about.facts[i].story}</span>
                    <span aria-hidden className="mt-5 flex max-w-xl flex-wrap gap-[3px]">
                      {Array.from({ length: Number(f.value) }, (_, n) => (
                        <span key={n} className={`block rounded-full bg-acid ${Number(f.value) < 10 ? 'size-3.5' : 'size-[5px] opacity-80'}`} />
                      ))}
                    </span>
                    <span className="mt-2 block font-mono text-[11px] text-mute">{t.about.facts[i].unit}</span>
                    <span aria-hidden className="mt-3 inline-block font-mono text-sm text-acid transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1">→</span>
                  </span>
                </a>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>

      <div className="mt-12 grid gap-8 sm:mt-16 sm:gap-10 md:grid-cols-2">
        <Reveal>
          <p className="eyebrow mb-3">{t.about.languages}</p>
          <p className="text-xl sm:text-2xl">{t.about.languagesList}</p>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="eyebrow mb-3">{t.about.interests}</p>
          <div className="flex flex-wrap gap-2">
            {t.about.interestList.map((x) => (
              <span key={x} className="rounded-full border border-white/15 px-3 py-1 text-sm text-paper/80">
                {x}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
