import { Roll } from '../components/fx'
import { Icon } from '../components/Icon'
import { createFileRoute, Link } from '@tanstack/react-router'
import { Evidence } from '../components/Evidence'
import { Screen } from '../components/Screen'
import { Page } from '../components/Shell'
import { projects, type Project } from '../data'
import { useI18n } from '../i18n'

export const Route = createFileRoute('/work')({
  validateSearch: (s: Record<string, unknown>): { p?: string } => (typeof s.p === 'string' ? { p: s.p } : {}),
  head: () => ({ meta: [{ title: 'Work — Ali Mahmoud Ali' }] }),
  component: Work,
})

function Detail({ p, i }: { p: Project; i: number }) {
  const { t } = useI18n()
  const info = t.work.items[i]
  return (
    <div>
      <Screen p={p} />
      <div className="mt-4">
        <Evidence p={p} />
      </div>
      <p className="mt-5 text-sm font-semibold text-electric">{info.subtitle}</p>
      <p className="mt-2 text-xl font-medium leading-snug">{info.plain}</p>
      <p className="mt-3 leading-relaxed text-soft">{info.description}</p>
      <ul className="mt-4 flex flex-wrap gap-2 p-0" dir="ltr">
        {p.stack.map((s) => (
          <li key={s} className="chip list-none font-mono text-xs">
            {s}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={p.demo ?? p.code} target="_blank" rel="noopener noreferrer" className="btn btn-main">
          <Roll>{(p.demo ? t.work.live : t.work.github).replace(' ↗', '')}</Roll>
          <span aria-hidden className="disc"><Icon name="out" className="size-5" /></span>
        </a>
        {p.story && (
          <Link to="/daliil" className="btn btn-line">
            <Roll>{t.work.story}</Roll>
          </Link>
        )}
        {p.demo && p.code && (
          <a href={p.code} target="_blank" rel="noopener noreferrer" className="btn btn-line">
            <Roll>{t.work.code}</Roll>
          </a>
        )}
      </div>
    </div>
  )
}

/** Wide screens: list beside detail. Narrower: the chosen project opens in place. */
function Work() {
  const { t } = useI18n()
  const { p } = Route.useSearch()
  const chosen = Math.max(0, projects.findIndex((x) => x.title === p))
  return (
    <Page
      title={
        <>
          {t.work.a}
          <span className="mark">{t.work.b}</span>
        </>
      }
    >
      <div className="grid gap-10 xl:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
        <ul className="m-0 self-start p-0">
          {projects.map((x, i) => (
            <li key={x.title} className="mb-2 list-none">
              <Link
                to="/work"
                search={{ p: x.title }}
                replace
                resetScroll={false}
                viewTransition={false}
                aria-current={i === chosen || undefined}
                className={`flex min-h-16 items-center gap-3 rounded-full border px-6 py-3 no-underline ${i === chosen ? 'border-lime bg-lime text-ink shadow-[0_16px_40px_-18px_var(--color-lime)]' : 'border-line bg-card text-paper hover:translate-x-1 hover:border-lime rtl:hover:-translate-x-1'}`}
              >
                <bdi className="display flex-1 text-xl">{x.title}</bdi>
                {x.featured && (
                  <span role="img" aria-label={t.work.featured} className={i === chosen ? 'text-ink' : 'text-electric'}>
                    ★
                  </span>
                )}
              </Link>
              {i === chosen && (
                <div className="py-5 xl:hidden">
                  <Detail p={x} i={i} />
                </div>
              )}
            </li>
          ))}
        </ul>
        <div className="max-xl:hidden">
          <Detail p={projects[chosen]} i={chosen} />
        </div>
      </div>
    </Page>
  )
}
