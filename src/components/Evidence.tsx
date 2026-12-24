import { useEffect, useRef, useState, type ReactNode } from 'react'
import { evidence } from '../evidence'
import { useI18n } from '../i18n'
import { usePerf } from '../perf'

const VALUES = ['500', '0', '685', '']
const LINKS = ['/daliil', '/daliil', 'https://github.com/saiid799/mcp-vulnbench', '#receipt']

/**
 * The hero and the scene after it share one canvas, so the cloud behind the headline
 * is the same set of dots that later builds each number.
 */
export function Evidence({ children }: { children: ReactNode }) {
  const { lang } = useI18n()
  const { lite, calm, weak } = usePerf()
  const c = evidence[lang]
  const stage = useRef<HTMLDivElement>(null)
  const scene = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [step, setStep] = useState(0)

  useEffect(() => {
    let stop = () => {}
    let gone = false
    // separate chunk: the headline and photo never wait for it
    void import('./dots').then((m) => {
      if (!gone) stop = m.startDots({ canvas: canvas.current!, stage: stage.current!, scene: scene.current!, calm, lite, photo: weak && !calm ? null : stage.current!.querySelector<HTMLImageElement>('.portrait-photo'), onStep: setStep })
    })
    return () => {
      gone = true
      stop()
    }
  }, [calm, lite, weak, lang])

  return (
    <div ref={stage} className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <canvas ref={canvas} className="dots sticky top-0 block w-full" />
      </div>
      <div className="relative z-[1]">{children}</div>

      <section ref={scene} id="proof" className="scene relative z-[1]">
        <div className="sticky top-0 h-[calc(var(--svh)*100)] overflow-hidden">
          <ul className="sr-only">
            {c.steps.map((s, i) => (
              <li key={i}>{VALUES[i]} {s.title} {s.text}</li>
            ))}
          </ul>
          {c.steps.map((s, i) => {
            const on = step === i + 1
            const external = LINKS[i].startsWith('http')
            return (
              <div key={i} inert={!on} aria-hidden={!on} className={`scene-step section-pad ${on ? 'is-on' : ''}`}>
                <p className="display text-[clamp(1.75rem,3.9vw,3.9rem)] leading-[1.05]">
                  {i === 3 ? <span className="accent">{s.title}</span> : s.title}
                </p>
                <p className="mt-4 max-w-[34ch] text-base leading-relaxed text-paper/85 sm:text-xl">{s.text}</p>
                <a href={LINKS[i]} target={external ? '_blank' : undefined} rel="noopener noreferrer" className="link-line mt-5 inline-flex min-h-11 items-center">
                  {s.link}
                </a>
              </div>
            )
          })}
          <div aria-hidden className="absolute bottom-[calc(var(--svh)*4)] start-0 section-pad flex gap-2">
            {c.steps.map((_, i) => (
              <span key={i} className={`h-1 w-8 rounded-full transition-colors duration-300 ${i < step ? 'bg-acid' : 'bg-white/20'}`} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
