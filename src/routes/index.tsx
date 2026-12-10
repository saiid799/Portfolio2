import { createFileRoute } from '@tanstack/react-router'
import { LazyMotion, MotionConfig } from 'motion/react'
import { useCallback, useEffect, useState } from 'react'
import { About } from '../components/About'
import { Contact } from '../components/Contact'
import { Cv } from '../components/Cv'
import { Play } from '../components/Play'
import { Cursor, Preloader, ScrollProgress } from '../components/fx'
import { Hero } from '../components/Hero'
import { Journey } from '../components/Journey'
import { Nav } from '../components/Nav'
import { Projects } from '../components/Projects'
import { Shards } from '../components/Shards'
import { Skills } from '../components/Skills'
import { WhatsAppFab } from '../components/WhatsApp'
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
  const [ready, setReady] = useState(false)
  const done = useCallback(() => setReady(true), [])
  // one listener for the whole page: every button and link gets the same quiet tap and spark
  useEffect(() => {
    const click = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest('a,button,[role="button"]')
      if (!el || el.hasAttribute('data-silent')) return
      play(el.getAttribute('role') === 'button' ? 'open' : 'tap')
      if (e.clientX || e.clientY) spark(e.clientX, e.clientY)
    }
    document.addEventListener('click', click)

    // a barely audible touch when the mouse arrives on something clickable
    let hovered: Element | null = null
    const over = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const el = (e.target as HTMLElement).closest('a,button,[role="button"]')
      if (el && el !== hovered) play('hover')
      hovered = el
    }
    document.addEventListener('pointerover', over)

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
      document.removeEventListener('pointerover', over)
      window.removeEventListener('pointerdown', startAmbience)
      window.removeEventListener('keydown', startAmbience)
      document.removeEventListener('visibilitychange', visibility)
      io.disconnect()
    }
  }, [])
  return (
    <LazyMotion features={loadFeatures} strict>
    <MotionConfig reducedMotion="user">
    <main className="grain">
      <div aria-hidden className="backdrop">
        <Shards />
      </div>
      <Preloader onDone={done} />
      <Cursor />
      <ScrollProgress />
      <Nav show={ready} />
      <Hero start={ready} />
      <Projects />
      <Play />
      <About />
      <Skills />
      <Journey />
      <Contact />
      <WhatsAppFab show={ready} />
      <Cv />
    </main>
    </MotionConfig>
    </LazyMotion>
  )
}
