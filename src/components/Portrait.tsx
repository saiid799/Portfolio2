import { m, useMotionValue, useSpring, useTransform } from 'motion/react'
import { useEffect } from 'react'
import { useI18n } from '../i18n'
import { usePerf } from '../perf'
import { ease } from './fx'

/** Arch outline in a 400×500 box (the same 4:5 as the photo). */
const ARCH = 'M0 500 V200 A200 200 0 0 1 400 200 V500'

/**
 * The portrait as a doorway of light: the studio photo in a tall arch, lit like the photo
 * itself (lime from one side, electric blue from the other), an offset hairline that draws
 * itself once, and a card pointing at the newest project.
 * Layout: centred above the copy on phones & tablets, anchored to the end side on desktop.
 */
export function Portrait({ start }: { start: boolean }) {
  const { t } = useI18n()
  const { lite } = usePerf()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 80, damping: 20 })
  const sy = useSpring(py, { stiffness: 80, damping: 20 })

  useEffect(() => {
    if (lite || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const move = (e: PointerEvent) => {
      px.set((e.clientX / window.innerWidth - 0.5) * 2)
      py.set((e.clientY / window.innerHeight - 0.5) * 2)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [px, py, lite])

  const photoX = useTransform(sx, [-1, 1], [-6, 6])
  const lineX = useTransform(sx, [-1, 1], [12, -12])
  const lineY = useTransform(sy, [-1, 1], [8, -8])
  const cardX = useTransform(sx, [-1, 1], [-18, 18])
  const cardY = useTransform(sy, [-1, 1], [-10, 10])

  return (
    <div className="portrait relative z-[1] mx-auto aspect-[4/5] w-[min(58vw,calc(var(--svh)*28))] self-center justify-self-center md:w-[min(46vw,calc(var(--svh)*34))] lg:absolute lg:end-[7vw] lg:top-[calc(50%-1svh)] lg:w-[min(34vw,calc(var(--svh)*56))] lg:-translate-y-1/2">
      <div aria-hidden className="portrait-glow pointer-events-none absolute -inset-[28%]" />

      {/* offset hairline + the orb resting on its apex */}
      <m.div aria-hidden className="pointer-events-none absolute -inset-x-[7%] -top-[6%] bottom-[8%]" style={{ x: lineX, y: lineY }}>
        <svg viewBox="-2 -2 404 504" preserveAspectRatio="none" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id="arc" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#d9ff43" />
              <stop offset="0.55" stopColor="#8b7dff" />
              <stop offset="1" stopColor="#4452ff" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <path d={ARCH} pathLength={1} fill="none" stroke="url(#arc)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" className={`arc-line ${start ? 'is-drawn' : ''}`} />
        </svg>
        <span className="orb float-anim absolute -top-3 left-1/2 -ms-3 h-6 w-6 sm:-top-4 sm:-ms-4 sm:h-8 sm:w-8" />
      </m.div>

      {/* photo */}
      <m.div
        className="portrait-frame absolute inset-0"
        style={{ x: photoX }}
        initial={{ opacity: 0, y: 40 }}
        animate={start ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease, delay: 0.15 }}
      >
        <div className="arch h-full w-full overflow-hidden">
          <m.img
            src="/images/portrait.webp"
            alt={t.name}
            width={819}
            height={1024}
            fetchPriority="high"
            decoding="async"
            draggable={false}
            className="block h-full w-full object-cover"
            initial={{ scale: 1.14 }}
            animate={start ? { scale: 1 } : {}}
            transition={{ duration: 1.8, ease, delay: 0.15 }}
          />
        </div>
        <div aria-hidden className="arch portrait-light pointer-events-none absolute inset-0" />
      </m.div>

      {/* newest project */}
      <m.div className="absolute -bottom-[3%] -start-[16%] -end-[16%] flex justify-center lg:-start-[18%] lg:end-auto lg:bottom-[7%]" style={{ x: cardX, y: cardY }}>
        <m.a
          href="#work"
          className="glass portrait-card flex items-center gap-3 whitespace-nowrap rounded-2xl py-2 pe-4 ps-2 text-paper no-underline sm:py-2.5 sm:pe-5 sm:ps-2.5"
          initial={{ opacity: 0, y: 24 }}
          animate={start ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease, delay: 0.9 }}
        >
          <img src="/favicon-daliil.svg" alt="" width={40} height={40} className="h-8 w-8 rounded-[10px] sm:h-10 sm:w-10" />
          <span className="leading-tight">
            <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-acid sm:text-[10px]">{t.hero.latest}</span>
            <span className="block text-[12px] font-semibold sm:text-sm">
              <bdi>Daliil</bdi> · {t.work.items[0].subtitle}
            </span>
          </span>
          <span aria-hidden className="text-acid rtl:-scale-x-100">↗</span>
        </m.a>
      </m.div>
    </div>
  )
}
