import { m } from 'motion/react'
import { useI18n } from '../i18n'
import { ease } from './fx'

/**
 * The portrait stands inside the cut-crystal gateway painted in hero-bg. The photo is positioned in the
 * painting's own coordinates (see .gate-* in styles.css), so it stays in the opening at every size.
 */
export function Portrait({ start }: { start: boolean }) {
  const { t } = useI18n()

  return (
    <m.figure
      className="gate portrait relative z-[1] m-0"
      initial={{ opacity: 0 }}
      animate={start ? { opacity: 1 } : {}}
      transition={{ duration: 0.6, ease, delay: 0.15 }}
    >
      <div className="gate-window">
        <div className="gate-scene">
          <img
            src="/images/hero-bg.webp"
            srcSet="/images/hero-bg-sm.webp 1376w, /images/hero-bg.webp 2688w"
            sizes="(min-width: 1024px) 100vw, 190vw"
            alt=""
            width={2688}
            height={1512}
            decoding="async"
            draggable={false}
            className="gate-art"
          />
          <span aria-hidden className="gate-gem" />
          <img
            src="/images/portrait.webp"
            alt={t.name}
            width={819}
            height={1024}
            fetchPriority="high"
            decoding="async"
            draggable={false}
            className="gate-photo"
          />
          <figcaption className="gate-caption leading-tight">
            <span className="display block text-base lg:text-xl">{t.name}</span>
            {/* phones: the greeting drops the job title, so the caption carries it */}
            <span className="mt-0.5 block text-xs text-paper/85 sm:hidden">{t.role}</span>
            <a href="#work" className="mt-1.5 hidden items-center justify-center gap-2 text-sm text-mute no-underline hover:text-acid lg:flex">
              <img src="/favicon-daliil.svg" alt="" width={20} height={20} className="size-5 rounded-md" />
              <span>
                {t.hero.latest}: <bdi className="font-semibold text-paper">Daliil</bdi>
              </span>
            </a>
          </figcaption>
        </div>
      </div>
    </m.figure>
  )
}
