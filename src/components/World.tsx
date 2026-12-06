import { useEffect, useRef } from 'react'
import { usePerf } from '../perf'

/**
 * A calm dotted planet behind the portrait: it turns slowly, has a soft glowing rim, and a few quiet stars.
 * Nothing else: no labels, no orbits. Plain canvas 2D (about 2k dots), no library.
 * Wide screens: a large planet rising behind-and-below the photo. Small screens: centred, peeking out around it.
 * Phones get fewer dots; reduced-motion draws one still frame; the loop pauses when off screen.
 */

const LIME = [217, 255, 67]
const VIOLET = [139, 125, 255]

/** smooth patchy "continents" from a few sines: no data file needed */
const land = (lat: number, lon: number) =>
  Math.sin(lon * 2.1 + Math.cos(lat * 3.1) * 1.7) + Math.sin(lat * 4.3 - lon * 1.3) * 0.8 + Math.sin(lon * 5.2 + lat * 2.2) * 0.45 > 0.1

type Pt = { x: number; y: number; z: number; land: boolean }

function sphere(n: number): Pt[] {
  const pts: Pt[] = []
  const g = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const th = g * i
    const x = Math.cos(th) * r
    const z = Math.sin(th) * r
    pts.push({ x, y, z, land: land(Math.asin(y), Math.atan2(z, x)) })
  }
  return pts
}

export function World({ className = '' }: { className?: string }) {
  const { lite, weak } = usePerf()
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    if (!cv) return
    const ctx = cv.getContext('2d')
    if (!ctx) return

    const pts = sphere(lite ? 1100 : 2200)
    const stars = Array.from({ length: lite ? 24 : 60 }, () => ({ x: Math.random(), y: Math.random(), s: 0.5 + Math.random() * 1.1, tw: Math.random() * 6.28 }))
    let w = 0
    let h = 0
    let dpr = 1
    let side = false
    let raf = 0
    let visible = true
    const t0 = performance.now()

    const size = () => {
      const r = cv.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, lite ? 1.5 : 2)
      side = window.matchMedia('(min-width: 1024px)').matches
      w = r.width
      h = r.height
      cv.width = Math.round(w * dpr)
      cv.height = Math.round(h * dpr)
    }

    const draw = (now: number) => {
      const t = weak ? 2 : (now - t0) / 1000
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)

      const cx = w / 2
      const cy = side ? h * 0.78 : h * 0.62
      const R = Math.min(w, h) * (side ? 0.36 : 0.3)

      // stars
      for (const s of stars) {
        const a = 0.2 + 0.4 * (0.5 + 0.5 * Math.sin(t * 1.2 + s.tw))
        ctx.fillStyle = `rgba(246,247,255,${a.toFixed(3)})`
        ctx.fillRect(s.x * w, s.y * h, s.s, s.s)
      }

      // soft atmosphere
      const halo = ctx.createRadialGradient(cx, cy, R * 0.85, cx, cy, R * 1.35)
      halo.addColorStop(0, 'rgba(120,110,255,0.35)')
      halo.addColorStop(1, 'rgba(120,110,255,0)')
      ctx.fillStyle = halo
      ctx.beginPath()
      ctx.arc(cx, cy, R * 1.35, 0, 6.2832)
      ctx.fill()

      // the planet's dark body
      const body = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R)
      body.addColorStop(0, 'rgba(34,42,120,0.95)')
      body.addColorStop(1, 'rgba(7,10,34,0.96)')
      ctx.fillStyle = body
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, 6.2832)
      ctx.fill()

      // dots: lime land, violet sea, brighter toward the middle, slowly turning
      const yaw = t * 0.12
      const cyw = Math.cos(yaw)
      const syw = Math.sin(yaw)
      const pitch = 0.4
      const cp = Math.cos(pitch)
      const sp = Math.sin(pitch)
      for (const p of pts) {
        const x1 = p.x * cyw - p.z * syw
        const z1 = p.x * syw + p.z * cyw
        const y2 = p.y * cp - z1 * sp
        const z2 = p.y * sp + z1 * cp
        if (z2 < -0.05) continue
        const d = 0.5 + 0.5 * z2
        const c = p.land ? LIME : VIOLET
        const a = p.land ? 0.35 + 0.65 * d : 0.1 + 0.3 * d
        const s = (p.land ? 2 : 1.3) * (0.6 + d * 0.8)
        ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${a.toFixed(3)})`
        ctx.fillRect(cx + x1 * R - s / 2, cy - y2 * R - s / 2, s, s)
      }

      // thin lit rim
      ctx.strokeStyle = 'rgba(190,200,255,0.28)'
      ctx.lineWidth = 1.2
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, 6.2832)
      ctx.stroke()
    }

    const loop = (now: number) => {
      raf = 0
      if (!visible || document.hidden) return
      draw(now)
      if (!weak) raf = requestAnimationFrame(loop)
    }
    const start = () => {
      if (!raf) raf = requestAnimationFrame(loop)
    }

    size()
    const ro = new ResizeObserver(() => {
      size()
      if (weak) draw(performance.now())
    })
    ro.observe(cv)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) start()
    })
    io.observe(cv)
    document.addEventListener('visibilitychange', start)
    start()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', start)
    }
  }, [lite, weak])

  return <canvas ref={ref} aria-hidden className={`pointer-events-none ${className}`} />
}
