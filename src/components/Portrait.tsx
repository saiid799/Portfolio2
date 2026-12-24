import { useI18n } from '../i18n'
import { ProofCard } from './ProofCard'

/** A calm portrait: a plain 4:5 photo, the name under it, nothing over the face. */
export function Portrait() {
  const { t } = useI18n()

  return (
    <figure
      className="portrait relative z-[1] m-0 mx-auto mb-3 w-[min(52vw,calc(var(--svh)*18))] self-center justify-self-center md:w-[min(46vw,calc(var(--svh)*30))] lg:absolute lg:end-[7vw] lg:top-[calc(50%-1svh)] lg:mb-0 lg:w-[min(32vw,calc(var(--svh)*52))] lg:-translate-y-1/2"
    >
      <img
        src="/images/portrait.webp"
        srcSet="/images/portrait-sm.webp 480w, /images/portrait.webp 819w"
        sizes="(min-width: 1024px) 32vw, 40vw"
        alt={t.name}
        width={819}
        height={1024}
        fetchPriority="high"
        decoding="async"
        draggable={false}
        className="portrait-photo block aspect-[4/5] h-auto w-full rounded-xl object-cover"
      />
      <figcaption className="mt-2 flex items-center justify-center gap-4 leading-tight md:justify-between lg:justify-end lg:gap-6">
        <span className="max-md:text-center">
          <span className="display block text-base lg:text-xl">{t.name}</span>
          {/* phones: the greeting drops the job title, so the caption carries it */}
          <span className="mt-0.5 block text-xs text-paper/85 sm:hidden">{t.role}</span>
        </span>
        <a href="#work" className="hidden items-center gap-2 text-sm text-mute no-underline hover:text-acid md:flex lg:hidden">
          <img src="/favicon-daliil.svg" alt="" width={24} height={24} className="size-6 rounded-md" />
          <span>
            {t.hero.latest}: <bdi className="font-semibold text-paper">Daliil</bdi>
          </span>
        </a>
      </figcaption>
      {/* touches the shirt only, never the face */}
      <ProofCard className="absolute -bottom-[2%] -start-[42%] hidden w-[17rem] lg:block" />
    </figure>
  )
}
