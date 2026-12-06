import { createFileRoute } from '@tanstack/react-router'
import { LazyMotion, MotionConfig } from 'motion/react'
import { useCallback, useState } from 'react'
import { About } from '../components/About'
import { Contact } from '../components/Contact'
import { Play } from '../components/Play'
import { Focus } from '../components/Focus'
import { Cursor, Preloader, ScrollProgress } from '../components/fx'
import { Hero } from '../components/Hero'
import { Journey } from '../components/Journey'
import { Nav } from '../components/Nav'
import { Projects } from '../components/Projects'
import { Story } from '../components/Story'
import { Skills } from '../components/Skills'
import { WhatsAppFab } from '../components/WhatsApp'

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
  return (
    <LazyMotion features={loadFeatures} strict>
    <MotionConfig reducedMotion="user">
    <main className="grain">
      <div aria-hidden className="backdrop" />
      <Preloader onDone={done} />
      <Cursor />
      <ScrollProgress />
      <Nav show={ready} />
      <Hero start={ready} />
      <About />
      <Focus />
      <Story />
        <Play />
      <Skills />
      <Projects />
      <Journey />
      <Contact />
      <WhatsAppFab show={ready} />
    </main>
    </MotionConfig>
    </LazyMotion>
  )
}
