import { useEffect, useRef } from 'react'
import { usePerf } from '../perf'

/**
 * A calm dotted planet behind the portrait: it turns slowly, has a soft glowing rim, a tilted lime
 * orbit ring and a small satellite with a fading comet trail that passes behind and in front of the planet,
 * a gentle light wave that moves over the dots, and a short ease-in when it first appears. Plus a few quiet stars.
 * No labels, no library: plain canvas 2D (about 2k dots).
 * Wide screens: a large planet rising behind-and-below the photo. Small screens: centred, peeking out around it.
 * Phones get fewer dots; reduced-motion draws one still frame; the loop pauses when off screen.
 */

const LIME = [217, 255, 67]
const VIOLET = [139, 125, 255]
const TILT = -0.32 // orbit ring tilt (radians)
const RING_RX = 1.62 // orbit radius, in planet radii
const RING_RY = 0.26 // squash of the orbit ring (perspective)
const SAT_SPEED = 0.45 // satellite speed (radians per second)
const TRAIL = 0.9 // length of the satellite's comet trail (radians)
const INTRO = 1.4 // seconds for the planet to ease in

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

const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3)

/**
 * Only truly constrained devices keep the planet still: a measured low frame rate, data-saver,
 * a slow connection or very weak hardware. A reduced-motion OS setting alone does not stop it.
 */
export function lowEnd(): boolean {
  const n = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } }
  let measuredSlow = false
  try {
    measuredSlow = sessionStorage.getItem('weak') === '1'
  } catch {
    /* storage can be blocked: ignore */
  }
  return measuredSlow || !!n.connection?.saveData || /2g|3g/.test(n.connection?.effectiveType || '') || (n.deviceMemory ?? 8) <= 2 || (n.hardwareConcurrency ?? 8) <= 2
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
    const still = lowEnd()
    const ct = Math.cos(TILT)
    const st = Math.sin(TILT)

    const size = () => {
      const r = cv.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, lite ? 1.5 : 2)
      side = window.matchMedia('(min-width: 1024px)').matches
      w = r.width
      h = r.height
      cv.width = Math.round(w * dpr)
      cv.height = Math.round(h * dpr)
    }

    /** a point on the tilted orbit ring; sin(a) < 0 is the half behind the planet */
    const orbit = (a: number, cx: number, cy: number, RX: number, RY: number) => {
      const x = Math.cos(a) * RX
      const y = Math.sin(a) * RY
      return { x: cx + x * ct - y * st, y: cy + x * st + y * ct }
    }

    const draw = (now: number) => {
      const t = still ? 2 : (now - t0) / 1000
      const intro = easeOutCubic(Math.min(1, t / INTRO))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)

      const cx = w / 2
      const cy = side ? h * 0.78 : h * 0.62
      const R = Math.min(w, h) * (side ? 0.36 : 0.3) * (0.85 + 0.15 * intro)
      const RX = R * RING_RX
      const RY = RX * RING_RY

      // stars
      for (const s of stars) {
        const a = (0.2 + 0.4 * (0.5 + 0.5 * Math.sin(t * 1.2 + s.tw))) * intro
        ctx.fillStyle = `rgba(246,247,255,${a.toFixed(3)})`
        ctx.fillRect(s.x * w, s.y * h, s.s, s.s)
      }

      // soft atmosphere, gently breathing
      const breath = 1 + 0.03 * Math.sin(t * 0.9)
      const halo = ctx.createRadialGradient(cx, cy, R * 0.85, cx, cy, R * 1.35 * breath)
      halo.addColorStop(0, `rgba(120,110,255,${(0.35 * intro).toFixed(3)})`)
      halo.addColorStop(1, 'rgba(120,110,255,0)')
      ctx.fillStyle = halo
      ctx.beginPath()
      ctx.arc(cx, cy, R * 1.35 * breath, 0, 6.2832)
      ctx.fill()

      // orbit ring, far half (behind the planet)
      const ringStroke = (from: number, to: number, style: string, width: number) => {
        ctx.strokeStyle = style
        ctx.lineWidth = width
        ctx.beginPath()
        for (let i = 0; i <= 64; i++) {
          const p = orbit(from + ((to - from) * i) / 64, cx, cy, RX, RY)
          if (i === 0) ctx.moveTo(p.x, p.y)
          else ctx.lineTo(p.x, p.y)
        }
        ctx.stroke()
      }
      ringStroke(Math.PI, 2 * Math.PI, `rgba(217,255,67,${(0.18 * intro).toFixed(3)})`, 1)

      // satellite with a fading comet trail: short segments, brightest at the head
      const satAngle = t * SAT_SPEED
      const sat = orbit(satAngle, cx, cy, RX, RY)
      const SEG = 18
      const drawTrail = (side: 'far' | 'near') => {
        for (let i = 0; i < SEG; i++) {
          const a0 = satAngle - TRAIL * ((i + 1) / SEG)
          const a1 = satAngle - TRAIL * (i / SEG)
          const mid = (a0 + a1) / 2
          const isFar = Math.sin(mid) < 0
          if ((side === 'far') !== isFar) continue
          const p0 = orbit(a0, cx, cy, RX, RY)
          const p1 = orbit(a1, cx, cy, RX, RY)
          const alpha = (1 - i / SEG) * 0.95 * intro
          ctx.strokeStyle = `rgba(217,255,67,${alpha.toFixed(3)})`
          ctx.lineWidth = 1.6 * (1 - i / SEG) + 0.4
          ctx.beginPath()
          ctx.moveTo(p0.x, p0.y)
          ctx.lineTo(p1.x, p1.y)
          ctx.stroke()
        }
      }
      const drawSat = () => {
        const pulse = 1 + 0.15 * Math.sin(t * 3)
        const g = ctx.createRadialGradient(sat.x, sat.y, 0, sat.x, sat.y, 9 * pulse)
        g.addColorStop(0, 'rgba(217,255,67,0.55)')
        g.addColorStop(1, 'rgba(217,255,67,0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(sat.x, sat.y, 9 * pulse, 0, 6.2832)
        ctx.fill()
        ctx.fillStyle = 'rgba(246,255,200,0.95)'
        ctx.beginPath()
        ctx.arc(sat.x, sat.y, 2.4, 0, 6.2832)
        ctx.fill()
      }
      const satFar = Math.sin(satAngle) < 0
      drawTrail('far')
      if (satFar) drawSat()

      // the planet's dark body
      const body = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R)
      body.addColorStop(0, 'rgba(34,42,120,0.95)')
      body.addColorStop(1, 'rgba(7,10,34,0.96)')
      ctx.fillStyle = body
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, 6.2832)
      ctx.fill()

      // dots: lime land, violet sea, brighter toward the middle, slowly turning,
      // with a soft light wave that travels across the globe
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
        const wave = 0.85 + 0.15 * Math.sin(p.y * 3 - t * 1.4 + Math.atan2(p.z, p.x))
        const c = p.land ? LIME : VIOLET
        const a = (p.land ? 0.35 + 0.65 * d : 0.1 + 0.3 * d) * wave * intro
        const s = (p.land ? 2 : 1.3) * (0.6 + d * 0.8)
        ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${a.toFixed(3)})`
        ctx.fillRect(cx + x1 * R - s / 2, cy - y2 * R - s / 2, s, s)
      }

      // soft top-left highlight: gives the sphere a lit, modern glass feel
      const shine = ctx.createRadialGradient(cx - R * 0.45, cy - R * 0.5, 0, cx - R * 0.45, cy - R * 0.5, R * 1.1)
      shine.addColorStop(0, 'rgba(255,255,255,0.10)')
      shine.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.fillStyle = shine
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, 6.2832)
      ctx.fill()

      // thin lit rim
      ctx.strokeStyle = 'rgba(190,200,255,0.28)'
      ctx.lineWidth = 1.2
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, 6.2832)
      ctx.stroke()

      // orbit ring, near half (in front of the planet), its trail, and the satellite if it is in front
      ringStroke(0, Math.PI, 'rgba(217,255,67,0.85)', 1.6)
      drawTrail('near')
      if (!satFar) drawSat()
    }

    const loop = (now: number) => {
      raf = 0
      if (!visible || document.hidden) return
      draw(now)
      if (!still) raf = requestAnimationFrame(loop)
    }
    const start = () => {
      if (!raf) raf = requestAnimationFrame(loop)
    }

    size()
    const ro = new ResizeObserver(() => {
      size()
      if (still) draw(performance.now())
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
