import {
  m,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  animate,
  useInView,
} from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { usePerf } from '../perf'

export const ease = [0.16, 1, 0.3, 1] as const

/* ───────── Scroll progress bar ───────── */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <m.div
      className="fixed inset-x-0 top-0 z-[80] h-[3px] origin-left bg-acid rtl:origin-right"
      style={{ scaleX }}
    />
  )
}

/* ───────── Magnetic wrapper ───────── */
export function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 15, mass: 0.3 })
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 15, mass: 0.3 })
  return (
    <m.div
      ref={ref}
      className="inline-block"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = ref.current!.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </m.div>
  )
}

/* ───────── Fade/slide in view ───────── */
export function Reveal({
  children,
  delay = 0,
  y = 40,
  className = '',
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </m.div>
  )
}

/* ───────── Counter ───────── */
export function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.8, ease, onUpdate: (n) => setV(Math.round(n)) })
    return () => c.stop()
  }, [inView, to])
  return (
    <span ref={ref} dir="ltr" className="inline-block">
      {v}
      {suffix}
    </span>
  )
}

/* ───────── Velocity-reactive marquee (always LTR so the loop works in RTL pages) ───────── */
export function Marquee({ items, className = '', mark = 'text-acid' }: { items: string[]; className?: string; mark?: string }) {
  const { lite } = usePerf()
  const { scrollY } = useScroll()
  const velocity = useVelocity(scrollY)
  const smooth = useSpring(velocity, { damping: 50, stiffness: 300 })
  const skew = useTransform(smooth, [-3000, 3000], [-10, 10])
  const row = [...items, ...items]
  return (
    <m.div dir="ltr" style={{ skewX: lite ? 0 : skew }} className={`overflow-hidden ${className}`}>
      <div className="marquee-track flex w-max gap-8 whitespace-nowrap pe-8 sm:gap-10 sm:pe-10">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-8 sm:gap-10">
            {t}
            <span aria-hidden className={mark}>✦</span>
          </span>
        ))}
      </div>
    </m.div>
  )
}
