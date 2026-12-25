import { evidence } from '../evidence'
import { useI18n } from '../i18n'
import { setMotion, usePerf } from '../perf'
import { ProofCard } from './ProofCard'

/**
 * The portrait has no frame: it melts into the night. This plain photo is what search engines, slow
 * devices and the first paint get; portrait3d.ts then draws the living version in exactly the same place.
 */
export function Portrait() {
  const { t, lang } = useI18n()
  const { calm } = usePerf()

  return (
    <figure className="portrait">
      <img
        src="/images/portrait.webp"
        srcSet="/images/portrait-sm.webp 480w, /images/portrait.webp 819w"
        sizes="(min-width: 1024px) 45vw, 80vw"
        alt={t.name}
        width={819}
        height={1024}
        fetchPriority="high"
        decoding="async"
        draggable={false}
        className="portrait-photo"
      />
      <figcaption className="portrait-name">
        <span className="display block text-base lg:text-xl">{t.name}</span>
        {/* phones: the greeting drops the job title, so the caption carries it */}
        <span className="mt-0.5 block text-xs text-paper/85 sm:hidden">{t.role}</span>
        {calm && (
          <button type="button" onClick={() => setMotion(true)} className="mt-1 inline-flex min-h-10 items-center gap-2 link-dots text-sm font-semibold text-acid">
            <span aria-hidden>▶</span>
            {evidence[lang].settings.play}
          </button>
        )}
      </figcaption>
      {/* touches the shirt only, never the face */}
      <ProofCard className="portrait-proof" />
    </figure>
  )
}
