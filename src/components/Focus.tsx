import { useState } from 'react'
import { focusAreas } from '../data'
import { useI18n } from '../i18n'
import { Reveal } from './fx'

type Mode = 'simple' | 'tech'

/**
 * The four areas I'm building in, readable by anyone: a switch flips every card between a
 * plain-words explanation and the developer one. Both texts share one grid cell, so the
 * cards never change height when switching.
 */
export function Focus() {
  const { t } = useI18n()
  const [mode, setMode] = useState<Mode>('simple')

  return (
    <section id="focus" className="section-pad relative py-16 sm:py-24 lg:py-36">
      <Reveal>
        <p className="eyebrow mb-5 sm:mb-6">{t.focus.eyebrow}</p>
        <h2 className="display max-w-5xl text-[clamp(2.1rem,5.4vw,5.4rem)] leading-[1.02]">
          {t.focus.a}
          <span className="accent">{t.focus.b}</span>
          {t.focus.c}
        </h2>
      </Reveal>

      <Reveal className="mt-8 flex flex-wrap items-center justify-between gap-5 sm:mt-10">
        <p className="max-w-xl text-base leading-relaxed text-paper/80 sm:text-lg">{t.focus.intro}</p>
        <div role="group" className="flex gap-6">
          {(['simple', 'tech'] as const).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={mode === k}
              onClick={() => setMode(k)}
              className={`min-h-10 border-b-2 text-sm font-medium transition-colors ${mode === k ? 'border-acid text-paper' : 'border-transparent text-paper/60 hover:text-paper'}`}
            >
              {t.focus[k]}
            </button>
          ))}
        </div>
      </Reveal>

      <ol className="mt-8 border-b border-white/15 sm:mt-12">
        {focusAreas.map((area, i) => {
          const item = t.focus.items[i]
          const external = area.link.startsWith('http')
          return (
            <Reveal key={area.link} delay={i * 0.06} y={24}>
              <li className="lit grid gap-x-10 gap-y-4 border-t border-white/15 py-8 sm:py-10 lg:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1.1fr)]">
                <span className="font-mono text-xs text-mute lg:pt-3">0{i + 1}</span>
                <h3 className="display text-3xl sm:text-4xl">{item.title}</h3>
                <div>
                  <div className="grid">
                    {(['simple', 'tech'] as const).map((k) => (
                      <p
                        key={k}
                        aria-hidden={mode !== k}
                        className={`col-start-1 row-start-1 max-w-xl leading-relaxed transition-[opacity,visibility] duration-300 ${
                          k === 'simple' ? 'text-lg text-paper sm:text-xl' : 'text-base text-paper/85'
                        } ${mode === k ? 'visible opacity-100' : 'invisible opacity-0'}`}
                      >
                        {item[k]}
                      </p>
                    ))}
                  </div>
                  <p className="mt-5 flex max-w-xl items-baseline gap-3 border-s-2 border-acid ps-4 text-base text-paper/85">
                    <span className="shrink-0 font-mono text-[0.6875rem] uppercase tracking-wider text-acid">{t.focus.likeLabel}</span>
                    <span>{item.like}</span>
                  </p>
                  <p className="mt-4 font-mono text-xs text-mute" dir="ltr">{area.tags.join(' · ')}</p>
                  <a
                    href={area.link}
                    target={external ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex min-h-11 items-center gap-2 link-dots text-acid underline underline-offset-4"
                  >
                    {item.link}
                    <span aria-hidden className="rtl:-scale-x-100">→</span>
                  </a>
                </div>
              </li>
            </Reveal>
          )
        })}
      </ol>
    </section>
  )
}
