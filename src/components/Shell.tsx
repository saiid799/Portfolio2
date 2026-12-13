import { usePointerFx, useThumb } from './fx'
import { Link } from '@tanstack/react-router'
import { MotionConfig } from 'motion/react'
import { useEffect, useState, type ReactNode } from 'react'
import { LANGS, useI18n } from '../i18n'
import { ui } from '../ui'
import { Cv, openCv } from './Cv'
import { Icon } from './Icon'

function usePages() {
  const { t, lang } = useI18n()
  return [
    { to: '/', key: 'home', label: ui[lang].home },
    { to: '/work', key: 'work', label: t.nav.work },
    { to: '/try', key: 'tryIt', label: ui[lang].tryIt },
    { to: '/about', key: 'about', label: t.nav.about },
    { to: '/contact', key: 'contact', label: t.nav.contact },
  ] as const
}

/** language, text size and CV: the same controls on the navy half and in the phone's top bar */
function Tools() {
  const { t, lang, setLang } = useI18n()
  const thumb = useThumb()
  const [size, setSize] = useState(0)
  useEffect(() => setSize(Number(localStorage.getItem('fs')) || 0), [])
  const grow = () => {
    const next = (size + 1) % 3
    setSize(next)
    localStorage.setItem('fs', String(next))
    document.documentElement.dataset.fs = String(next)
  }
  return (
    <div className="on-ink flex items-center gap-1.5 text-paper sm:gap-2">
      <div ref={thumb} role="group" aria-label="Language" dir="ltr" className="seg flex h-11 items-center rounded-full border border-white/15 bg-white/[0.07] p-0.5">
        {LANGS.map((l) => (
          <button
            key={l.code}
            type="button"
            lang={l.code}
            title={l.native}
            aria-pressed={lang === l.code}
            onClick={() => setLang(l.code)}
            className={`h-9 min-w-9 rounded-full px-1.5 text-xs font-semibold uppercase ${lang === l.code ? 'text-ink' : 'text-mute hover:text-paper'}`}
          >
            {l.label}
          </button>
        ))}
      </div>
      <button type="button" onClick={grow} aria-label={t.nav.textSize} title={t.nav.textSize} className="key">
        A{size === 2 ? '−' : '+'}
      </button>
      <button type="button" onClick={openCv} aria-label={t.cv.open} className="key key-lime">
        <Icon name="doc" className="size-4 max-[380px]:hidden" />
        CV
      </button>
    </div>
  )
}

export function Shell({ children }: { children: ReactNode }) {
  const pages = usePages()
  const { t } = useI18n()
  const top = useThumb()
  const tabs = useThumb()
  usePointerFx()

  return (
    <MotionConfig reducedMotion="user">
      <div aria-hidden className="progress" />
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex h-14 items-center justify-between gap-2 px-3 sm:px-6 lg:h-20 bg-gradient-to-b from-ink via-ink/90 to-ink/0">
        <Link to="/" className="display pointer-events-auto text-2xl text-paper no-underline" dir="ltr">
          Ali<span className="text-lime">.</span>
        </Link>
        <nav ref={top} aria-label={t.nav.menu} className="seg glass pointer-events-auto hidden gap-1 rounded-full p-1 text-sm lg:flex">
          {pages.map((p) => (
            <Link
              key={p.to}
              to={p.to}
              activeOptions={{ exact: true, includeSearch: false }}
              className="flex items-center gap-2 rounded-full px-4 py-2 text-mute no-underline hover:text-paper"
              activeProps={{ className: '!text-ink font-semibold', 'aria-current': 'page' }}
            >
              <Icon name={p.key} className="size-4" />
              {p.label}
            </Link>
          ))}
        </nav>
        <div className="pointer-events-auto">
          <Tools />
        </div>
      </header>

      <main className="content pt-14 max-lg:pb-[var(--bottom)] lg:pt-20">{children}</main>

      {/* phones: pages sit under the thumb */}
      <div aria-hidden className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-28 bg-gradient-to-t from-ink via-ink/80 to-transparent lg:hidden" />
      <nav ref={tabs} aria-label={t.nav.menu} className="seg dock inset-x-3 bottom-[max(0.625rem,env(safe-area-inset-bottom))] z-50 grid grid-cols-5 rounded-[2rem] lg:hidden">
        {pages.map((p) => (
          <Link
            key={p.to}
            to={p.to}
            activeOptions={{ exact: true, includeSearch: false }}
            className="flex h-[4.25rem] flex-col items-center justify-end gap-0.5 pb-2 text-[0.6875rem] text-mute no-underline"
            activeProps={{ className: '!text-lime font-semibold', 'aria-current': 'page' }}
          >
            <span className="tab-icon">
              <Icon name={p.key} className="size-5" />
            </span>
            {p.label}
          </Link>
        ))}
      </nav>
      <Cv />
    </MotionConfig>
  )
}

/** Shared page frame for the paper half. */
export function Page({ title, intro, children }: { title: ReactNode; intro?: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-10 lg:py-16">
      <h1 className="display text-[clamp(2.1rem,4vw,3.6rem)]">{title}</h1>
      {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-soft">{intro}</p>}
      <div className="mt-10">{children}</div>
    </div>
  )
}
