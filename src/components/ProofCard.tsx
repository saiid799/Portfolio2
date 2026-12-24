import { useEffect, useState } from 'react'
import { useI18n } from '../i18n'
import { usePerf } from '../perf'

/** checks = indexes into t.play.checks (name, amount, note). Invented records, same rule as the puzzle below. */
const ROUNDS = [
  { from: 'EVC', amount: '$120.00', bill: 'INV-104', checks: [2, 1, 0] },
  { from: 'Zaad', amount: '$75.00', bill: 'INV-110', checks: [0, 1] },
  { from: 'Bank', amount: '$50.00', bill: '?', checks: [] },
]

/** The card from the LinkedIn banner, alive: a payment comes in, the evidence is checked, a bill is found (or a person is asked). */
export function ProofCard({ className = '' }: { className?: string }) {
  const { t } = useI18n()
  const { weak } = usePerf()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (weak) return
    const id = setInterval(() => {
      if (!document.hidden && window.scrollY < window.innerHeight * 0.7) setI((n) => (n + 1) % ROUNDS.length)
    }, 4600)
    return () => clearInterval(id)
  }, [weak])
  const r = ROUNDS[i]
  return (
    <div className={`proof-card ${className}`}>
      <p className="text-[0.8125rem] text-mute">{t.play.payment}</p>
      <div key={i}>
        <div dir="ltr" className="mt-2.5 flex items-baseline justify-between gap-3 border-b border-white/15 pb-3 font-mono text-[0.9375rem] font-medium">
          <span>{r.from} · {r.amount}</span>
          <span className="tick text-acid" style={{ animationDelay: '1.3s' }}>{r.bill}</span>
        </div>
        <ul className="mt-3 grid min-h-[4.9rem] content-start gap-1 text-[0.9375rem]">
          {r.checks.length ? (
            r.checks.map((k, n) => (
              <li key={k} className="tick flex items-center gap-2" style={{ animationDelay: `${0.4 + n * 0.3}s` }}>
                <span aria-hidden className="text-acid">✓</span>
                {t.play.checks[k]}
              </li>
            ))
          ) : (
            <li className="tick" style={{ animationDelay: '0.6s' }}>{t.play.ask}</li>
          )}
        </ul>
      </div>
      <p className="mt-1 text-xs text-mute">{t.work.illustration}</p>
    </div>
  )
}
