import { m, useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'
import { useI18n } from '../i18n'
import { ease, Reveal } from './fx'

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
  const { t, dir } = useI18n()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.6'] })
  const h = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })
  const slide = dir === 'rtl' ? -40 : 40
  return (
    <section id="journey" className="section-pad relative py-16 sm:py-24 lg:py-40">
      <Reveal>
        <p className="eyebrow mb-5 sm:mb-6">{t.journey.eyebrow}</p>
        <h2 className="mb-12 display text-[clamp(2.1rem,5.4vw,5.4rem)] leading-[1.02] sm:mb-20">
          {t.journey.a}
          <span className="accent">{t.journey.b}</span>
          {t.journey.c}
        </h2>
      </Reveal>

      <div ref={ref} className="relative ps-7 sm:ps-16">
        <div className="absolute bottom-0 start-0 top-0 w-px bg-white/10" />
        <m.div className="absolute start-0 top-0 w-0.5 origin-top bg-gradient-to-b from-acid via-violet to-electric" style={{ scaleY: h, height: '100%' }} />

        {t.journey.items.map((e, i) => (
          <m.article
            key={i}
            className="facet relative mb-8 rounded-3xl border border-white/10 bg-ink-2/40 p-5 last:mb-0 sm:mb-12 sm:p-9"
            initial={{ opacity: 0, x: slide }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, ease, delay: i * 0.05 }}
          >
            <span className="absolute -start-[45px] top-5 grid h-9 w-9 place-items-center rounded-full border-2 border-acid bg-ink text-acid sm:-start-[81px] sm:top-9">
              <TimelineIcon index={i} />
            </span>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-acid">{e.period}</p>
            <h3 className="mt-3 display text-3xl sm:text-4xl lg:text-5xl">{e.title}</h3>
            <p className="mt-1 font-serif text-xl italic text-mute sm:text-2xl">{e.place}</p>
            <p className="mt-5 max-w-2xl text-lg leading-snug text-paper sm:mt-6 sm:text-2xl">{e.hook}</p>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-paper/70 sm:text-lg">{e.text}</p>
            <ul className="mt-5 flex flex-wrap gap-2 sm:mt-6 sm:gap-3">
              {e.points.map((p) => (
                <li key={p} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-sm sm:px-4 sm:py-2">
                  <CheckIcon />
                  {p}
                </li>
              ))}
            </ul>
          </m.article>
        ))}
      </div>
    </section>
  )
}
