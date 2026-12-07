import { useState } from 'react'
import { projects } from '../data'
import { useI18n } from '../i18n'
import { Reveal } from './fx'
import { play, spark } from '../sound'

type Pick = number | 'ask'
/** name = index into t.play.names. All records are invented for the puzzle. */
type Bill = { id: string; name: number; amount: number }
type Round = { name: number; amount: number; note?: string; bills: Bill[]; answer: Pick }

const rounds: Round[] = [
  { name: 0, amount: 120, note: 'INV-104', answer: 1, bills: [{ id: 'INV-101', name: 0, amount: 90 }, { id: 'INV-104', name: 0, amount: 120 }, { id: 'INV-109', name: 1, amount: 120 }] },
  { name: 2, amount: 75, answer: 0, bills: [{ id: 'INV-110', name: 2, amount: 75 }, { id: 'INV-111', name: 2, amount: 57 }, { id: 'INV-112', name: 3, amount: 75 }] },
  { name: 4, amount: 50, answer: 'ask', bills: [{ id: 'INV-120', name: 4, amount: 50 }, { id: 'INV-121', name: 4, amount: 50 }, { id: 'INV-122', name: 4, amount: 500 }] },
]

const money = (n: number) => `$${n}`

/**
 * A 30-second game anyone can play: match a payment to its bill — and learn that "ask" is sometimes the
 * right answer. It explains what Daliil does without a single technical word.
 */
export function Play() {
  const { t } = useI18n()
  const p = t.play
  const [step, setStep] = useState(0)
  const [pick, setPick] = useState<Pick | null>(null)
  const [score, setScore] = useState(0)
  const round = rounds[step]
  const answered = pick !== null

  const choose = (value: Pick, el: HTMLElement) => {
    if (answered) return
    setPick(value)
    const right = value === round.answer
    play(right ? 'right' : 'wrong')
    if (right) {
      setScore((s) => s + 1)
      const r = el.getBoundingClientRect()
      spark(r.left + r.width / 2, r.top + r.height / 2, 18, 90)
    }
  }
  const next = () => {
    setPick(null)
    setStep((s) => s + 1)
  }
  const restart = () => {
    setPick(null)
    setScore(0)
    setStep(0)
  }

  const tone = (value: Pick) => {
    if (!answered) return 'border-white/15 bg-white/[0.04] hover:border-acid active:scale-[0.98]'
    if (value === round.answer) return 'border-acid bg-acid/15'
    if (value === pick) return 'border-[#ff8a7a] bg-[#ff8a7a]/10'
    return 'border-white/10 bg-white/[0.02] opacity-55'
  }
  const mark = (value: Pick) => (answered && value === round.answer ? '✓' : answered && value === pick ? '✕' : '')

  return (
    <section id="try" className="section-pad relative py-12 sm:py-20">
      <Reveal>
        <p className="eyebrow mb-4">{p.eyebrow}</p>
        <h2 className="display max-w-4xl text-[clamp(1.9rem,4.4vw,4.2rem)] leading-[1.05]">
          {p.a}
          <span className="accent">{p.b}</span>
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-paper/80 sm:text-lg">{p.intro}</p>
      </Reveal>

      <Reveal className="mt-8 sm:mt-10">
        <div className="max-w-3xl rounded-3xl border border-white/10 p-5 sm:p-9" style={{ background: 'linear-gradient(150deg, #0e1550, #070a22 78%)' }}>
          {round ? (
            <div key={step}>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-mute">
                  {p.round} <bdi dir="ltr">{step + 1} / {rounds.length}</bdi>
                </span>
                <span aria-hidden className="flex gap-1.5">
                  {rounds.map((_, i) => (
                    <span key={i} className={`h-1.5 w-7 rounded-full transition-colors duration-300 ${i < step || (i === step && answered) ? 'bg-acid' : 'bg-white/15'}`} />
                  ))}
                </span>
              </div>

              <div className="mt-5 rounded-2xl bg-paper p-4 text-ink sm:p-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-electric">💸 {p.payment}</div>
                <div className="mt-2 flex items-baseline justify-between gap-3">
                  <span className="text-xl font-bold">{p.names[round.name]}</span>
                  <bdi dir="ltr" className="display text-3xl">{money(round.amount)}</bdi>
                </div>
                <div className="mt-1 text-sm">
                  {p.note}: {round.note ? <bdi dir="ltr" className="font-mono">{round.note}</bdi> : <span className="opacity-60">{p.noNote}</span>}
                </div>
              </div>

              <p className="mt-6 text-lg font-semibold">{p.question}</p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {round.bills.map((bill, i) => (
                  <button key={bill.id} type="button" data-silent onClick={(e) => choose(i, e.currentTarget)} aria-disabled={answered} className={`rounded-2xl border p-4 text-start transition duration-200 ${tone(i)}`}>
                    <span className="flex items-center justify-between gap-2 font-mono text-[11px] text-mute">
                      <bdi dir="ltr">🧾 {bill.id}</bdi>
                      <span aria-hidden className="text-base text-paper">{mark(i)}</span>
                    </span>
                    <span className="mt-2 flex items-baseline justify-between gap-2 sm:block">
                      <span className="block font-semibold">{p.names[bill.name]}</span>
                      <bdi dir="ltr" className="display text-2xl">{money(bill.amount)}</bdi>
                    </span>
                  </button>
                ))}
              </div>
              <button type="button" data-silent onClick={(e) => choose('ask', e.currentTarget)} aria-disabled={answered} className={`mt-2.5 flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border px-4 py-3 font-semibold transition duration-200 ${tone('ask')}`}>
                🙋 {p.ask} <span aria-hidden>{mark('ask')}</span>
              </button>

              <div aria-live="polite">
                {answered && (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <p className="max-w-lg leading-relaxed text-paper/90">
                      <strong className={pick === round.answer ? 'text-acid' : 'text-[#ff8a7a]'}>{pick === round.answer ? p.right : p.wrong}</strong>{' '}
                      {p.why[step]}
                    </p>
                    <button type="button" onClick={next} className="min-h-11 rounded-full bg-acid px-6 py-2.5 font-semibold text-ink active:scale-[0.97]">
                      {step === rounds.length - 1 ? p.finish : p.next}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div aria-live="polite" className="py-4 text-center">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-mute">{p.score}</div>
              <bdi dir="ltr" className="display mt-2 block text-6xl text-acid">
                {score} / {rounds.length}
              </bdi>
              <h3 className="display mt-5 text-2xl sm:text-4xl">{p.doneTitle}</h3>
              <p className="mx-auto mt-4 max-w-md leading-relaxed text-paper/85">{p.doneText}</p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <a href={projects[0].demo} target="_blank" rel="noopener noreferrer" className="rounded-full bg-acid px-6 py-3 font-semibold text-ink no-underline">
                  {p.cta} ↗
                </a>
                <button type="button" onClick={restart} className="glass rounded-full px-6 py-3 font-medium">
                  {p.again}
                </button>
              </div>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  )
}
