import { useState } from 'react'
import { skills } from '../data'
import { useI18n } from '../i18n'
import { Reveal } from './fx'
import { SkillLogo } from './SkillLogo'

/** one small line icon per skill group, same order as t.skills.groups */
const ICON_PATHS: string[][] = [
  ['M8 9l-4 3 4 3', 'M16 9l4 3-4 3', 'M13.5 6l-3 12'], // programming: code brackets
  ['M8 3v3M12 3v3M16 3v3M8 18v3M12 18v3M16 18v3M3 8h3M3 12h3M3 16h3M18 8h3M18 12h3M18 16h3', 'M7 7h10v10H7z'], // computer engineering: chip
  ['M3 5h18v11H3z', 'M8 20h8', 'M12 16v4'], // frontend: screen
  ['M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z', 'M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6', 'M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3'], // backend: database
  ['M7 2h10v20H7z', 'M11 18h2'], // mobile: phone
  ['M14.5 5.5a4 4 0 0 0 4 6.5L10 20a2.1 2.1 0 0 1-3-3l8.5-8.5a4 4 0 0 1-1-3z'], // tools: wrench
  ['M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', 'M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2'], // CNC: gear
]

function SkillIcon({ index }: { index: number }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-acid" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {ICON_PATHS[index].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

export function Skills() {
  const { t } = useI18n()
  const [open, setOpen] = useState(0)
  return (
    <section id="skills" className="section-pad relative grid gap-10 py-16 sm:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
      <Reveal className="lg:sticky lg:top-28 lg:self-start">
        <p className="eyebrow mb-5 sm:mb-6">{t.skills.eyebrow}</p>
        <h2 className="display text-[clamp(2.1rem,4.8vw,4.8rem)] leading-[1.02]">
          {t.skills.a}
          <span className="accent">{t.skills.b}</span>
          {t.skills.c}
        </h2>
      </Reveal>

      <Reveal y={20}>
        <ul className="border-b border-white/15">
          {skills.map((items, gi) => {
            const on = open === gi
            return (
              <li key={gi} className="border-t border-white/15">
                <h3 className="display text-2xl sm:text-4xl">
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`skill-${gi}`}
                    onClick={() => setOpen(on ? -1 : gi)}
                    className={`skill-row lit flex w-full items-center gap-4 py-4 text-start sm:py-5 ${on ? 'text-acid' : 'text-paper'}`}
                  >
                    <SkillIcon index={gi} />
                    <span className="flex-1">{t.skills.groups[gi]}</span>
                    <svg aria-hidden viewBox="0 0 24 24" className={`h-6 w-6 shrink-0 transition-transform duration-300 ${on ? 'rotate-45' : ''}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </button>
                </h3>
                <div id={`skill-${gi}`} inert={!on} className={`fold ${on ? 'is-open' : ''}`}>
                  <div className="min-h-0 overflow-hidden">
                    <p className="max-w-xl leading-relaxed text-paper/80 sm:text-lg">{t.skills.hints[gi]}</p>
                    <ul className="grid gap-x-8 pb-7 pt-3 sm:grid-cols-2" dir="ltr">
                      {items.map((x) => (
                        <li key={x} className="flex items-center gap-3 py-2 text-base sm:text-lg">
                          <SkillLogo name={x} />
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </Reveal>
    </section>
  )
}
