import { useI18n } from '../i18n'
import { Reveal } from './fx'

/** briefcase for work, graduation cap for study: same order as t.journey.items */
function TimelineIcon({ index }: { index: number }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {index % 2 === 0 ? (
        <>
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M9 7V5h6v2" />
        </>
      ) : (
        <>
          <path d="M2 9l10-5 10 5-10 5z" />
          <path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
        </>
      )}
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-acid" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12l4 4 10-10" />
    </svg>
  )
}

export function Journey() {
  const { t } = useI18n()
  return (
    <section id="journey" className="section-pad relative py-16 sm:py-28">
      <Reveal>
        <p className="eyebrow mb-5 sm:mb-6">{t.journey.eyebrow}</p>
        <h2 className="display mb-12 text-[clamp(2.1rem,5.4vw,5.4rem)] leading-[1.02] sm:mb-16">
          {t.journey.a}
          <span className="accent">{t.journey.b}</span>
          {t.journey.c}
        </h2>
      </Reveal>

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        {t.journey.items.map((e, i) => (
          <Reveal key={i} delay={i * 0.08} y={24}>
            <article className="border-t border-white/20">
              <p className="flex items-center gap-3 text-acid">
                <span className="-mt-px grid h-10 w-10 place-items-center rounded-b-xl bg-acid text-ink"><TimelineIcon index={i} /></span>
                <span className="font-mono text-sm">{e.period}</span>
              </p>
              <h3 className="display mt-6 text-3xl sm:text-4xl">{e.title}</h3>
              <p className="mt-1 font-serif text-xl italic text-mute sm:text-2xl">{e.place}</p>
              <p className="mt-5 max-w-xl text-lg leading-snug sm:text-2xl">{e.hook}</p>
              <p className="mt-3 max-w-xl leading-relaxed text-paper/75 sm:text-lg">{e.text}</p>
              <ul className="mt-5 grid gap-2">
                {e.points.map((p) => (
                  <li key={p} className="flex items-center gap-2.5">
                    <CheckIcon />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
