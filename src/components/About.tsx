import { useI18n } from '../i18n'
import { Reveal } from './fx'

export function About() {
  const { t } = useI18n()
  return (
    <section id="about" className="section-pad relative py-20 sm:py-28">
      <Reveal>
        <p className="eyebrow mb-8 sm:mb-10">{t.about.eyebrow}</p>
      </Reveal>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <h2 className="display text-[clamp(1.9rem,3.8vw,3.6rem)] leading-[1.12]">{t.about.lead}</h2>
        </Reveal>
        <div>
          <Reveal>
            <h3 className="mb-4 text-sm text-mute">{t.about.doTitle}</h3>
          </Reveal>
          <dl>
            {t.about.does.map((x, i) => (
              <Reveal key={x.k} delay={i * 0.05} y={14}>
                <div className="lit border-t border-white/15 py-5">
                  <dt className="display text-xl text-acid sm:text-2xl">{x.k}</dt>
                  <dd className="ms-0 mt-1.5 max-w-xl leading-relaxed text-paper/85 sm:text-lg">{x.v}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-12 grid gap-8 border-t border-white/15 pt-8 sm:mt-16 sm:gap-10 md:grid-cols-2">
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
