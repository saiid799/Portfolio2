import { facts } from '../data'
import { useI18n } from '../i18n'
import { Reveal } from './fx'

export function About() {
  const { t } = useI18n()
  return (
    <section id="about" className="section-pad relative py-20 sm:py-28 lg:py-36">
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
                <div className="border-t border-white/15 py-5">
                  <dt className="display text-xl text-acid sm:text-2xl">{x.k}</dt>
                  <dd className="ms-0 mt-1.5 max-w-xl leading-relaxed text-paper/85 sm:text-lg">{x.v}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>

      <Reveal>
        <h2 className="display mb-6 mt-16 text-3xl leading-[1.05] sm:mb-8 sm:mt-24 sm:text-5xl">{t.about.factsTitle}</h2>
      </Reveal>
      {/* the biggest claim gets the biggest panel; every number is drawn one dot per unit */}
      <ol className="grid gap-3 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        {facts.map((f, i) => {
          const n = Number(f.value)
          const external = f.link.startsWith('http')
          return (
            <li key={f.value} className={i === 0 ? 'lg:row-span-2' : ''}>
              <Reveal delay={i * 0.06} y={20} className="h-full">
                <a
                  href={f.link}
                  target={external ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="facet group flex h-full flex-col rounded-3xl border border-white/10 bg-ink-2/50 p-5 text-paper no-underline transition-colors duration-200 hover:border-acid/60 sm:p-8"
                >
                  <span className="flex items-start justify-between gap-4">
                    <bdi className={`font-serif italic leading-[0.85] text-acid ${i === 0 ? 'text-8xl sm:text-[10rem]' : 'text-7xl sm:text-8xl'}`}>{f.value}</bdi>
                    <span aria-hidden className="font-mono text-xl text-acid transition-transform duration-200 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1">→</span>
                  </span>
                  <span className="display mt-4 block text-xl sm:text-3xl">{t.about.facts[i].label}</span>
                  <span className="mt-3 block text-lg font-semibold leading-snug">{t.about.facts[i].short}</span>
                  <span className="mt-2 block max-w-xl leading-relaxed text-paper/75">{t.about.facts[i].story}</span>
                  <span className="mt-auto block pt-6">
                    <span aria-hidden className={`flex flex-wrap ${n < 10 ? 'gap-2' : i === 0 ? 'gap-[3px] lg:gap-1.5' : 'gap-[3px]'}`}>
                      {Array.from({ length: n }, (_, k) => (
                        <span key={k} className={`block rounded-full bg-acid ${n < 10 ? 'size-3.5' : i === 0 ? 'size-[5px] opacity-80 lg:size-[7px]' : 'size-[5px] opacity-80'}`} />
                      ))}
                    </span>
                    <span className="mt-3 block font-mono text-[0.6875rem] text-mute">{t.about.facts[i].unit}</span>
                  </span>
                </a>
              </Reveal>
            </li>
          )
        })}
      </ol>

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
