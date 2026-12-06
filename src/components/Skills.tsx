import { skills } from '../data'
import { useI18n } from '../i18n'
import { Reveal } from './fx'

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
  return (
    <section id="skills" className="section-pad relative py-16 sm:py-24 lg:py-40">
      <Reveal>
        <p className="eyebrow mb-5 sm:mb-6">{t.skills.eyebrow}</p>
        <h2 className="mb-12 display max-w-4xl text-[clamp(2.1rem,5.4vw,5.4rem)] leading-[1.02] sm:mb-20">
          {t.skills.a}
          <span className="accent">{t.skills.b}</span>
          {t.skills.c}
        </h2>
      </Reveal>

      <ol className="border-b border-white/15">
        {skills.map((items, gi) => (
          <Reveal key={gi} delay={gi * 0.03} y={20}>
            <li className="group grid gap-6 border-t border-white/15 py-8 sm:py-10 md:grid-cols-[minmax(0,19rem)_1fr] md:gap-12">
              <div>
                <div className="flex items-center gap-3">
                  <SkillIcon index={gi} />
                  <h3 className="display text-2xl transition-colors group-hover:text-acid sm:text-3xl">{t.skills.groups[gi]}</h3>
                </div>
                <p className="mt-3 max-w-sm text-base leading-relaxed text-paper/70">{t.skills.hints[gi]}</p>
                <p className="mt-4 flex items-baseline gap-2 font-mono text-xs text-mute">
                  <span dir="ltr">0{gi + 1}</span>
                  <span aria-hidden className="h-px w-8 bg-white/25" />
                  <span dir="ltr">{items.length}</span>
                </p>
              </div>
              <ul className="grid grid-cols-2 gap-x-5 self-start sm:gap-x-8 xl:grid-cols-3" dir="ltr">
                {items.map((x) => (
                  <li key={x} className="flex items-baseline gap-3 border-b border-white/10 py-3 text-base text-paper transition-colors hover:text-acid sm:text-xl">
                    <span aria-hidden className="size-1.5 shrink-0 translate-y-[-2px] rounded-full bg-acid/70" />
                    {x}
                  </li>
                ))}
              </ul>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
