import { createFileRoute } from '@tanstack/react-router'
import { LazyMotion, MotionConfig } from 'motion/react'
import { useEffect } from 'react'
import { About } from '../components/About'
import { Contact } from '../components/Contact'
import { Cv } from '../components/Cv'
import { Play } from '../components/Play'
import { Evidence } from '../components/Evidence'
import { ScrollProgress } from '../components/fx'
import { Hero } from '../components/Hero'
import { Journey } from '../components/Journey'
import { Nav } from '../components/Nav'
import { Projects } from '../components/Projects'
import { Receipt } from '../components/Receipt'
import { Skills } from '../components/Skills'
import { WhatsAppFab } from '../components/WhatsApp'
import { usePerf } from '../perf'
import { pauseAudio, play, spark, startAmbience, whoosh } from '../sound'

const loadFeatures = () =>
  import('../motionFeatures').then((m) => {
    // the page is interactive: cancel the "show everything without animation" fallback
    document.documentElement.setAttribute('data-ready', '')
    document.documentElement.classList.remove('noanim')
    return m.default
  })

export const Route = createFileRoute('/')({ component: App })

function App() {
  const { calm } = usePerf()
  // First screen first: the sections below start unlaid (styles.css) and are laid out one per idle moment.
  useEffect(() => {
    const rest = [...document.querySelectorAll<HTMLElement>('main > section')]
    const idle = (f: () => void) => (window.requestIdleCallback ? window.requestIdleCallback(f, { timeout: 400 }) : setTimeout(f, 50))
    let stopped = false
    const next = () => {
      const s = rest.shift()
      if (!s || stopped) return
      s.style.contentVisibility = 'visible'
      idle(next)
    }
    const all = () => rest.splice(0).forEach((s) => (s.style.contentVisibility = 'visible'))
    // a jump needs real heights: finish everything before the browser starts scrolling to the target
    const jump = (e: MouseEvent) => (e.target as Element).closest?.('a[href^="#"]') && all()
    document.addEventListener('click', jump, true)
    if (location.hash) all()
    else idle(next)
    return () => {
      stopped = true
      document.removeEventListener('click', jump, true)
    }
  }, [])
  // tells the hovered button or card where the pointer is, so its dots start there (.btn and .lit in styles.css)
  useEffect(() => {
    const at = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      for (let el = (e.target as Element).closest<HTMLElement>('.btn, .lit'); el; el = el.parentElement?.closest<HTMLElement>('.btn, .lit') ?? null) {
        const r = el.getBoundingClientRect()
        el.style.setProperty('--px', `${Math.round(e.clientX - r.left)}px`)
        el.style.setProperty('--py', `${Math.round(e.clientY - r.top)}px`)
      }
    }
    document.addEventListener('pointermove', at, { passive: true })
    return () => document.removeEventListener('pointermove', at)
  }, [])
  // one listener for the whole page: every button and link gets the same quiet tap and spark
  useEffect(() => {
    const click = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest('a,button,[role="button"]')
      if (!el || el.hasAttribute('data-silent')) return
      play(el.getAttribute('role') === 'button' ? 'open' : 'tap')
      if (e.clientX || e.clientY) spark(e.clientX, e.clientY)
    }
    document.addEventListener('click', click)

    // the soundscape begins with the first tap or key; each new section passes by with a soft rush
    window.addEventListener('pointerdown', startAmbience)
    window.addEventListener('keydown', startAmbience)
    const visibility = () => pauseAudio(document.hidden)
    document.addEventListener('visibilitychange', visibility)
    let current: Element | null = null
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting || e.target === current) continue
          if (current) whoosh(0.09, 0.9)
          current = e.target
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    document.querySelectorAll('main section[id]').forEach((s) => io.observe(s))
    return () => {
      document.removeEventListener('click', click)
      window.removeEventListener('pointerdown', startAmbience)
      window.removeEventListener('keydown', startAmbience)
      document.removeEventListener('visibilitychange', visibility)
      io.disconnect()
    }
  }, [])
  return (
    <LazyMotion features={loadFeatures} strict>
    <MotionConfig reducedMotion={calm ? 'always' : 'never'}>
    <main className="grain">
      <div aria-hidden className="backdrop" />
      <ScrollProgress />
      <Nav />
      <Evidence>
        <Hero />
      </Evidence>
      <Receipt />
      <Projects />
      <Play />
      <About />
      <Skills />
      <Journey />
      <Contact />
      <WhatsAppFab />
      <Cv />
    </main>
    </MotionConfig>
    </LazyMotion>
  )
}
