import { m } from 'motion/react'
import { profile } from '../data'
import { useI18n } from '../i18n'
import { ease } from './fx'
import { World } from './World'

/**
 * A clear, human-first portrait: one big honest photo, a lime offset frame behind it for a modern
 * editorial look, the name and role right on the photo, and two plain-language badges.
 * No tilt, no flipping, no moving decoration: everyone, of any age, understands it at a glance.
 * Layout: centred above the copy on phones & tablets, anchored to the end side on desktop.
 */
export function Portrait({ start }: { start: boolean }) {
  const { t } = useI18n()

  return (
    <div className="portrait group relative z-[1] mx-auto mb-5 lg:mb-0 aspect-[4/5] w-[min(62vw,calc(var(--svh)*30))] self-center justify-self-center md:w-[min(46vw,calc(var(--svh)*34))] lg:absolute lg:end-[7vw] lg:top-[calc(50%-1svh)] lg:w-[min(32vw,calc(var(--svh)*54))] lg:-translate-y-1/2">
      {/* a calm planet behind the photo; on wide screens its left edge fades out so the headline stays clean */}
      <World className="absolute -inset-[45%] z-0 h-[190%] w-[190%] max-w-none lg:-inset-[80%] lg:h-[260%] lg:w-[260%] lg:[mask-image:linear-gradient(to_right,transparent_6%,#000_30%)] rtl:lg:[mask-image:linear-gradient(to_left,transparent_6%,#000_30%)]" />

      {/* soft light behind everything */}
      <div aria-hidden className="portrait-glow pointer-events-none absolute -inset-[30%]" />

      {/* lime offset frame: sits behind the photo, shifted toward the corner */}
      <m.div
        aria-hidden
        className="absolute inset-0 translate-x-[5%] translate-y-[4%] rounded-[1.75rem] border-2 border-acid/80 transition-transform duration-500 ease-out group-hover:translate-x-[7%] group-hover:translate-y-[5%] rtl:-translate-x-[5%] rtl:group-hover:-translate-x-[7%] sm:rounded-[2.25rem]"
        initial={{ opacity: 0 }}
        animate={start ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, ease, delay: 0.5 }}
      />

      {/* the photo */}
      <m.div
        className="portrait-photo absolute inset-0 overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem]"
        initial={{ opacity: 0, y: 40 }}
        animate={start ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease, delay: 0.15 }}
      >
        <m.img
          src="/images/portrait.webp"
          alt={t.name}
          width={819}
          height={1024}
          fetchPriority="high"
          decoding="async"
          draggable={false}
          className="block h-full w-full object-cover [filter:brightness(1.1)_contrast(1.03)_saturate(1.05)]"
          initial={{ scale: 1.12 }}
          animate={start ? { scale: 1 } : {}}
          transition={{ duration: 1.6, ease, delay: 0.15 }}
        />
        {/* a gentle fade so the name reads on any photo */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-ink/85 via-ink/35 to-transparent" />
        <div className="absolute inset-x-4 bottom-3 leading-tight sm:inset-x-6 sm:bottom-5">
          <p className="display text-lg sm:text-2xl lg:text-3xl">{t.name}</p>
          <p className="mt-0.5 text-xs text-paper/85 sm:text-sm lg:text-base">{t.role}</p>
        </div>
      </m.div>

      {/* badges: plain words, only where there is room */}
      <m.div
        className="glass absolute -start-[10%] top-[14%] hidden items-center gap-3 rounded-2xl px-4 py-3 md:flex lg:-start-[14%]"
        initial={{ opacity: 0, x: -20 }}
        animate={start ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, ease, delay: 0.9 }}
      >
        <span className="display text-3xl text-acid" dir="ltr">
          {profile.stats[2].value}
        </span>
        <span className="max-w-[9ch] text-xs leading-tight text-paper/85">{t.about.stats[2]}</span>
      </m.div>

      <m.a
        href="#work"
        className="glass absolute -end-[6%] bottom-[24%] hidden items-center gap-3 rounded-2xl py-2.5 pe-4 ps-2.5 text-paper no-underline md:flex"
        initial={{ opacity: 0, x: 20 }}
        animate={start ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, ease, delay: 1.05 }}
      >
        <img src="/favicon-daliil.svg" alt="" width={40} height={40} className="h-10 w-10 rounded-[10px]" />
        <span className="leading-tight">
          <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-acid">{t.hero.latest}</span>
          <span className="block text-sm font-semibold">
            <bdi>Daliil</bdi>
          </span>
        </span>
        <span aria-hidden className="text-acid rtl:-scale-x-100">↗</span>
      </m.a>
    </div>
  )
}
