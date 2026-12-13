import { useEffect, useRef } from 'react'

/** A field of points with real distance: near ones move more, and close neighbours link up like matched evidence. */
export function Depth({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const g = canvas?.getContext('2d')
    if (!canvas || !g) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let frame = 0
    let seen = false
    let mx = 0
    let my = 0
    let ex = 0
    let ey = 0
    let dots: { x: number; y: number; z: number }[] = []

    const size = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * ratio
      canvas.height = h * ratio
      g.setTransform(ratio, 0, 0, ratio, 0, 0)
      const count = Math.min(120, Math.round((w * h) / 9000))
      dots = Array.from({ length: count }, () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() }))
      draw(0)
    }

    const draw = (time: number) => {
      g.clearRect(0, 0, w, h)
      ex += (mx - ex) * 0.04
      ey += (my - ey) * 0.04
      const scroll = window.scrollY * 0.00012
      const near: [number, number, number][] = []
      for (const d of dots) {
        // every point travels towards the viewer, then starts again far away
        const z = (d.z + time * 0.000025 + scroll) % 1
        const scale = 0.35 + z * z * 1.5
        const x = w / 2 + (d.x * w * 0.5 + ex * 60 * z) * scale
        const y = h / 2 + (d.y * h * 0.5 + ey * 40 * z) * scale
        const alpha = Math.min(z * 4, (1 - z) * 6, 1)
        g.fillStyle = z > 0.72 ? `rgba(217,255,67,${alpha * 0.85})` : `rgba(158,164,255,${alpha * (0.25 + z * 0.6)})`
        g.beginPath()
        g.arc(x, y, 0.5 + z * z * 2.4, 0, Math.PI * 2)
        g.fill()
        if (z > 0.55) near.push([x, y, alpha])
      }
      g.lineWidth = 1
      near.forEach(([x, y, a], i) => {
        for (const [u, v, b] of near.slice(i + 1)) {
          const gap = Math.hypot(x - u, y - v)
          if (gap > 110) continue
          g.strokeStyle = `rgba(158,164,255,${(1 - gap / 110) * 0.35 * Math.min(a, b)})`
          g.beginPath()
          g.moveTo(x, y)
          g.lineTo(u, v)
          g.stroke()
        }
      })
    }

    const loop = (time: number) => {
      draw(time)
      frame = seen && !still ? requestAnimationFrame(loop) : 0
    }
    const point = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5
      my = e.clientY / window.innerHeight - 0.5
    }

    const watch = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting
      if (seen && !frame && !still) frame = requestAnimationFrame(loop)
    })
    const resize = new ResizeObserver(size)
    watch.observe(canvas)
    resize.observe(canvas)
    addEventListener('pointermove', point, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      watch.disconnect()
      resize.disconnect()
      removeEventListener('pointermove', point)
    }
  }, [])

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 size-full ${className}`} />
}

/** Stacked scenes sink back and darken as the next one slides over them. */
export function useSink(on: boolean) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const box = ref.current
    if (!on || !box || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const measure = () => {
      frame = 0
      const scenes = Array.from(box.children) as HTMLElement[]
      const tops = scenes.map((s) => parseFloat(getComputedStyle(s).top) || 0)
      const next = scenes.map((_, i) => (scenes[i + 1] ?? box.nextElementSibling)?.getBoundingClientRect().top ?? Infinity)
      scenes.forEach((s, i) => {
        const deep = Math.min(1, Math.max(0, (tops[i] + s.offsetHeight - next[i]) / s.offsetHeight))
        s.style.setProperty('--deep', deep.toFixed(3))
      })
    }
    const ask = () => {
      frame ||= requestAnimationFrame(measure)
    }
    measure()
    addEventListener('scroll', ask, { passive: true })
    addEventListener('resize', ask)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', ask)
      removeEventListener('resize', ask)
    }
  }, [on])
  return ref
}
