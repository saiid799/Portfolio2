import { m, useMotionValue, useSpring, useTransform } from 'motion/react'
import { useEffect } from 'react'
import { profile } from '../data'
import { useI18n } from '../i18n'
import { ease } from './fx'
import { World } from './World'
import { Warp, warp } from './Warp'
import { setSoundOn, soundOn, startAmbience, whoosh } from '../sound'

/**
 * The portrait is a gateway: an arched window with a turning rim of light, stars streaming out from
 * behind it, and depth that follows the mouse. "Enter my world" jumps to warp speed.
 */
export function Portrait({ start }: { start: boolean }) {
  const { t } = useI18n()

  // depth: the gateway leans toward the mouse, the face behind its glass moves the other way
  const px = useSpring(useMotionValue(0), { stiffness: 60, damping: 16 })
  const py = useSpring(useMotionValue(0), { stiffness: 60, damping: 16 })
  const rotateY = useTransform(px, (v) => v * 16)
  const rotateX = useTransform(py, (v) => v * -12)
  const faceX = useTransform(px, (v) => v * -18)
  const faceY = useTransform(py, (v) => v * -14)
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const move = (e: PointerEvent) => {
      px.set(e.clientX / window.innerWidth - 0.5)
      py.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [px, py])

  const enter = () => {
    if (!soundOn()) {
      setSoundOn(true)
      window.dispatchEvent(new Event('sound-change'))
    }
    startAmbience()
    // wait a tick so a freshly resumed audio context is running
    setTimeout(() => whoosh(0.4, 1.8), 60)
    warp()
  }

  return (
    <div className="portrait group relative z-[1] mx-auto mb-5 lg:mb-0 aspect-[4/5] w-[min(62vw,calc(var(--svh)*30))] self-center justify-self-center md:w-[min(46vw,calc(var(--svh)*34))] lg:absolute lg:end-[7vw] lg:top-[calc(50%-1svh)] lg:w-[min(32vw,calc(var(--svh)*54))] lg:-translate-y-1/2">
      {/* a calm planet behind the photo; on wide screens its left edge fades out so the headline stays clean */}
      <World className="absolute -inset-[45%] z-0 h-[190%] w-[190%] max-w-none lg:-inset-[80%] lg:h-[260%] lg:w-[260%] lg:[mask-image:linear-gradient(to_right,transparent_6%,#000_30%)] rtl:lg:[mask-image:linear-gradient(to_left,transparent_6%,#000_30%)]" />

      {/* soft light behind everything */}
      <div aria-hidden className="portrait-glow pointer-events-none absolute -inset-[30%]" />

      {/* stars streaming out from behind the gateway */}
      <Warp className="absolute -inset-[35%] z-0 h-[170%] w-[170%] max-w-none" />

      <m.div className="absolute inset-0" style={{ rotateX, rotateY, transformPerspective: 900 }}>
        {/* two outer arches, like a tunnel going in */}
        <div aria-hidden className="portal-echo absolute -inset-[7%]" />
        <div aria-hidden className="portal-echo portal-echo-far absolute -inset-[14%]" />

        {/* the gateway opens from a point of light */}
        <m.div
          className="portal absolute inset-0"
          initial={{ clipPath: 'circle(0% at 50% 45%)', opacity: 0 }}
          animate={start ? { clipPath: 'circle(120% at 50% 45%)', opacity: 1 } : {}}
          transition={{ duration: 1.5, ease, delay: 0.15 }}
        >
          <div className="portal-inner absolute inset-[3px] overflow-hidden">
            <m.img
              src="/images/portrait.webp"
              alt={t.name}
              width={819}
              height={1024}
              fetchPriority="high"
              decoding="async"
              draggable={false}
              className="block h-full w-full object-cover [filter:brightness(1.1)_contrast(1.05)_saturate(1.08)]"
              style={{ x: faceX, y: faceY }}
              initial={{ scale: 1.5 }}
              animate={start ? { scale: 1.09 } : {}}
              transition={{ duration: 2.2, ease, delay: 0.15 }}
            />
            {/* light passing over the glass */}
            <div aria-hidden className="portal-scan pointer-events-none absolute inset-x-0 h-1/3" />
            <div aria-hidden className="portal-edge pointer-events-none absolute inset-0" />
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-ink/90 via-ink/40 to-transparent" />
            <div className="absolute inset-x-3 bottom-6 text-center leading-tight sm:bottom-9">
              <p className="display text-lg sm:text-2xl lg:text-3xl">{t.name}</p>
              <p className="mt-0.5 text-xs text-paper/85 sm:text-sm lg:text-base">{t.role}</p>
            </div>
          </div>
        </m.div>
      </m.div>

      <m.button
        type="button"
        data-silent
        onClick={enter}
        className="portal-enter absolute bottom-0 left-1/2 z-10 whitespace-nowrap rounded-full bg-acid px-5 py-2 text-xs font-semibold text-ink sm:text-sm"
        initial={{ opacity: 0, x: '-50%', y: '50%', scale: 0.8 }}
        animate={start ? { opacity: 1, x: '-50%', y: '50%', scale: 1 } : {}}
        transition={{ duration: 0.8, ease, delay: 1.3 }}
      >
        ✦ {t.hero.enter}
      </m.button>

      {/* badges: plain words, only where there is room */}
      <m.div
        className="glass absolute -start-[10%] top-[14%] z-10 hidden items-center gap-3 rounded-2xl px-4 py-3 md:flex lg:-start-[14%]"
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
        className="glass absolute -end-[17%] bottom-[24%] z-10 hidden items-center gap-3 rounded-2xl py-2.5 pe-4 ps-2.5 text-paper no-underline md:flex"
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
