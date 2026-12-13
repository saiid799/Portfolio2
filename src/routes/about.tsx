import { createFileRoute } from '@tanstack/react-router'
import { Page } from '../components/Shell'
import { SkillLogo } from '../components/SkillLogo'
import { facts, skills } from '../data'
import { useI18n } from '../i18n'
import { ui } from '../ui'

export const Route = createFileRoute('/about')({
  head: () => ({ meta: [{ title: 'About — Ali Mahmoud Ali' }] }),
  component: About,
})

const h2 = 'display mt-16 mb-6 text-3xl'

function About() {
  const { t, lang } = useI18n()
  return (
    <Page title={t.about.lead}>
      <dl className="m-0 grid gap-x-10 sm:grid-cols-2">
        {t.about.does.map((x) => (
          <div key={x.k} className="reveal border-t border-line py-5">
            <dt className="display text-xl">{x.k}</dt>
            <dd className="m-0 mt-2 leading-relaxed text-soft">{x.v}</dd>
          </div>
        ))}
      </dl>

      <h2 className={h2}>{t.about.factsTitle}</h2>
      <ol className="m-0 grid gap-3 p-0 md:grid-cols-3">
        {facts.map((f, i) => (
          <li key={f.value} className="reveal list-none">
            <a href={f.link === '#contact' ? '/contact' : f.link} className="card flex h-full flex-col p-6 text-paper no-underline">
              <bdi className="display text-6xl">
                <span className="mark">{f.value}</span>
              </bdi>
              <span className="mt-3 font-semibold">{t.about.facts[i].label}</span>
              <span className="mt-2 text-sm leading-relaxed text-soft">{t.about.facts[i].story}</span>
            </a>
          </li>
        ))}
      </ol>

      <h2 className={h2}>{ui[lang].story}</h2>
      <ol className="m-0 p-0">
        {t.journey.items.map((e) => (
          <li key={e.period} className="reveal grid list-none gap-2 border-t border-line py-6 md:grid-cols-[11rem_1fr] md:gap-8">
            <p className="font-mono text-sm text-electric">{e.period}</p>
            <div>
              <h3 className="display text-2xl">{e.title}</h3>
              <p className="text-soft">{e.place}</p>
              <p className="mt-3 leading-relaxed">{e.text}</p>
              <p className="mt-2 text-sm text-soft">{e.points.join(' · ')}</p>
            </div>
          </li>
        ))}
      </ol>

      <h2 className={h2}>{t.nav.skills}</h2>
      <div className="rounded-3xl bg-card px-5 text-paper sm:px-8">
        {skills.map((items, i) => (
          <div key={i} className="grid gap-4 border-b border-white/10 py-6 last:border-0 md:grid-cols-[13rem_1fr]">
            <div>
              <h3 className="display text-xl text-lime">{t.skills.groups[i]}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{t.skills.hints[i]}</p>
            </div>
            <ul className="m-0 flex flex-wrap content-start gap-2 p-0" dir="ltr">
              {items.map((x) => (
                <li key={x} className="chip list-none text-sm">
                  <SkillLogo name={x} />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h2 className={h2}>{t.about.languages}</h2>
      <p className="text-xl">{t.about.languagesList}</p>
    </Page>
  )
}
