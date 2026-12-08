import { m } from 'motion/react'
import { useI18n } from '../i18n'
import { ease } from './fx'

/** A calm portrait: a plain 4:5 photo, the name under it, nothing over the face. */
export function Portrait({ start }: { start: boolean }) {
  const { t } = useI18n()

  return (
    <m.figure
      className="portrait relative z-[1] m-0 mx-auto mb-3 w-[min(52vw,calc(var(--svh)*20))] self-center justify-self-center md:w-[min(46vw,calc(var(--svh)*30))] lg:absolute lg:end-[7vw] lg:top-[calc(50%-1svh)] lg:mb-0 lg:w-[min(32vw,calc(var(--svh)*52))] lg:-translate-y-1/2"
      initial={{ opacity: 0 }}
      animate={start ? { opacity: 1 } : {}}
      transition={{ duration: 0.6, ease, delay: 0.15 }}
    >
      <img
        src="/images/portrait.webp"
        alt={t.name}
        width={819}
        height={1024}
        fetchPriority="high"
        decoding="async"
        draggable={false}
        className="portrait-photo block aspect-[4/5] h-auto w-full rounded-xl object-cover"
      />
      <figcaption className="mt-2 flex items-center justify-center gap-4 leading-tight md:justify-between">
        <span className="max-md:text-center">
          <span className="display block text-base lg:text-xl">{t.name}</span>
          {/* phones: the greeting drops the job title, so the caption carries it */}
          <span className="mt-0.5 block text-xs text-paper/85 sm:hidden">{t.role}</span>
        </span>
        <a href="#work" className="hidden items-center gap-2 text-sm text-mute no-underline hover:text-acid md:flex">
          <img src="/favicon-daliil.svg" alt="" width={24} height={24} className="size-6 rounded-md" />
          <span>
            {t.hero.latest}: <bdi className="font-semibold text-paper">Daliil</bdi>
          </span>
        </a>
      </figcaption>
    </m.figure>
  )
}
