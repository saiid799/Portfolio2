import { useEffect, useRef } from 'react'
import { lowEnd } from './World'

/** jump to warp speed for a moment */
export const warp = () => window.dispatchEvent(new Event('warp'))

/** Stars flying out from the centre of the portrait: the feeling of travelling into it. Plain canvas. */
export function Warp({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx || lowEnd()) return
    const count = window.innerWidth < 1024 ? 70 : 150
    // a = angle, d = distance from the centre (0..1), v = own speed
    const make = (d = Math.random()) => ({ a: Math.random() * Math.PI * 2, d, v: 0.5 + Math.random(), lime: Math.random() < 0.25 })
    const stars = Array.from({ length: count }, () => make())
    let w = 0
    let h = 0
    let raf = 0
    let last = 0
    let boost = 0
    let visible = true

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = cv.clientWidth
      h = cv.clientHeight
      cv.width = Math.round(w * dpr)
      cv.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const loop = (now: number) => {
      raf = 0
      if (!visible || document.hidden) return
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016)
      last = now
      boost = Math.max(0, boost - dt * 0.6)
      const speed = 0.07 + boost * boost * 1.6
      ctx.clearRect(0, 0, w, h)
      const reach = Math.max(w, h) / 2
      for (const s of stars) {
        s.d += dt * speed * s.v * (0.3 + s.d)
        if (s.d > 1) Object.assign(s, make(0.15 + Math.random() * 0.15))
        const tail = Math.max(0.006, speed * s.d * 0.18)
        const cos = Math.cos(s.a) * reach
        const sin = Math.sin(s.a) * reach
        const alpha = Math.min(1, s.d * 2) * (1 - s.d * s.d)
        ctx.strokeStyle = s.lime ? `rgba(217,255,67,${alpha})` : `rgba(200,205,255,${alpha})`
        ctx.lineWidth = 0.6 + s.d * 1.6
        ctx.beginPath()
        ctx.moveTo(w / 2 + cos * (s.d - tail), h / 2 + sin * (s.d - tail))
        ctx.lineTo(w / 2 + cos * s.d, h / 2 + sin * s.d)
        ctx.stroke()
      }
      raf = requestAnimationFrame(loop)
    }
    const start = () => {
      last = 0
      if (!raf) raf = requestAnimationFrame(loop)
    }
    const jump = () => {
      boost = 1
    }

    size()
    const ro = new ResizeObserver(size)
    ro.observe(cv)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) start()
    })
    io.observe(cv)
    document.addEventListener('visibilitychange', start)
    window.addEventListener('warp', jump)
    start()
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', start)
      window.removeEventListener('warp', jump)
    }
  }, [])

  return <canvas ref={ref} aria-hidden className={`pointer-events-none ${className}`} />
}
