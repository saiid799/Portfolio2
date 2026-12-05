import { m } from 'motion/react'
import { useState } from 'react'
import { focusAreas } from '../data'
import { useI18n } from '../i18n'
import { AreaIcon } from './AreaIcon'
import { ease, Reveal } from './fx'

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
        <div role="group" className="glass inline-flex rounded-full p-1">
          {(['simple', 'tech'] as const).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={mode === k}
              onClick={() => setMode(k)}
              className={`min-h-10 rounded-full px-4 text-sm font-medium transition-colors sm:px-5 ${mode === k ? 'bg-acid text-ink' : 'text-paper/80 hover:text-paper'}`}
            >
              {t.focus[k]}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-5 lg:grid-cols-12">
        {focusAreas.map((area, i) => {
          const item = t.focus.items[i]
          const external = area.link.startsWith('http')
          return (
            <m.article
              key={area.link}
              className={`relative flex flex-col overflow-hidden rounded-3xl border border-white/10 p-6 sm:p-9 ${i === 0 || i === 3 ? 'lg:col-span-7' : 'lg:col-span-5'}`}
              style={{ background: `radial-gradient(80% 90% at 100% 0%, ${area.accent}26, transparent 62%), linear-gradient(150deg, #0e1550, #070a22 78%)` }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8, ease, delay: (i % 2) * 0.1 }}
            >
              <span aria-hidden className="absolute inset-x-8 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${area.accent}, transparent)` }} />
              <AreaIcon index={i} color={area.accent} />
              <h3 className="display text-2xl sm:text-4xl">{item.title}</h3>

              <div className="mt-4 grid sm:mt-5">
                {(['simple', 'tech'] as const).map((k) => (
                  <p
                    key={k}
                    aria-hidden={mode !== k}
                    className={`col-start-1 row-start-1 max-w-xl leading-relaxed transition-[opacity,transform,visibility] duration-300 ${
                      k === 'simple' ? 'text-lg text-paper sm:text-xl' : 'text-base text-paper/85'
                    } ${mode === k ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0'}`}
                  >
                    {item[k]}
                  </p>
                ))}
              </div>

              <ul className="mt-5 flex flex-wrap gap-2 sm:mt-6" dir="ltr">
                {area.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] text-paper/75">
                    {tag}
                  </li>
                ))}
              </ul>

              <a
                href={area.link}
                target={external ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="group mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-6 font-semibold no-underline"
                style={{ color: area.accent }}
              >
                {item.link}
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100">→</span>
              </a>
            </m.article>
          )
        })}
      </div>
    </section>
  )
}
