import { m } from 'motion/react'
import { facts, profile } from '../data'
import { useI18n } from '../i18n'
import { Counter, ease, Reveal, ScrubText } from './fx'

export function About() {
  const { t } = useI18n()
  return (
    <section id="about" className="section-pad relative py-20 sm:py-32 lg:py-48">
      <Reveal>
        <p className="eyebrow mb-8 sm:mb-10">{t.about.eyebrow}</p>
      </Reveal>

      <ScrubText
        key={t.about.text}
        text={t.about.text}
        className="display max-w-6xl text-[clamp(1.5rem,3.7vw,3.6rem)] leading-[1.18]"
      />

      <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:mt-24 lg:grid-cols-4">
        {profile.stats.map((s, i) => (
          <m.div
            key={i}
            className="group relative bg-ink/70 p-5 transition-colors hover:bg-ink-2 sm:p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: i * 0.1 }}
          >
            <div className="font-serif text-7xl italic text-acid sm:text-8xl lg:text-9xl">
              <Counter to={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.15em] text-mute sm:mt-3 sm:text-xs sm:tracking-[0.18em]">{t.about.stats[i]}</div>
          </m.div>
        ))}
      </div>

      <div className="mt-16 sm:mt-24">
        <Reveal>
          <h2 className="display mb-6 text-2xl sm:mb-8 sm:text-4xl">{t.about.factsTitle}</h2>
        </Reveal>
        <div className="border-t border-white/10">
          {facts.map((f, i) => (
            <Reveal key={f.value} delay={i * 0.08} y={28}>
              <a
                href={f.link}
                target={f.link.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-2 border-b border-white/10 py-6 text-paper no-underline sm:gap-x-10 sm:py-8 lg:grid-cols-[12rem_16rem_1fr_auto]"
              >
                <bdi className="display text-5xl text-acid sm:text-7xl">{f.value}</bdi>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute sm:text-xs">{t.about.facts[i].label}</span>
                <span aria-hidden className="text-xl transition-transform duration-300 group-hover:-translate-y-1 rtl:-scale-x-100 lg:order-last">↗</span>
                <span className="col-span-3 max-w-xl text-base leading-relaxed text-paper/85 sm:text-lg lg:col-span-1">{t.about.facts[i].story}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-8 sm:mt-16 sm:gap-10 md:grid-cols-3">
        <Reveal>
          <p className="eyebrow mb-3">{t.about.basedIn}</p>
          <p className="text-xl sm:text-2xl">{t.about.location}</p>
        </Reveal>
        <Reveal delay={0.1}>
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
