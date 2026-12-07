import { facts } from '../data'
import { useI18n } from '../i18n'
import { Reveal } from './fx'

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
