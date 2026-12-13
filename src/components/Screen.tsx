import type { Project } from '../data'

/** Real screenshots of the live apps; the two command-line tools show a terminal (lines from their READMEs). */
const SHOTS: Record<string, string> = {
  Daliil: '/images/shots/daliil.webp',
  Savor: '/images/shots/savor.webp',
  'Speech Spark': '/images/shots/speech.webp',
  'BodyFlow Planner': '/images/shots/bodyflow.webp',
}

const TERMINAL: Record<string, string[]> = {
  'mcp-verdict': ['$ npx mcp-verdict', '● remote-bridge · mcp-remote 0.1.15', '  CONFIRMED  critical', '  GHSA-6xpm-ggf7-wc3p', '  fix → update to 0.1.16'],
  'mcp-vulnbench': ['$ mcp-vulnbench', '  685 cases from published advisories', '  vulnerable version  ↔  clean twin', '  labels: OSV.dev', '  score your scanner'],
}

export function Screen({ p, eager }: { p: Project; eager?: boolean }) {
  const shot = SHOTS[p.title]
  return (
    <div dir="ltr" className="tilt overflow-hidden rounded-2xl border border-white/15 bg-[#0d0f18] shadow-[0_50px_100px_-30px_rgba(0,0,0,0.8)]">
      <div aria-hidden className="flex h-8 items-center gap-1.5 bg-white/10 px-3">
        <span className="size-2.5 rounded-full bg-white/30" />
        <span className="size-2.5 rounded-full bg-white/30" />
        <span className="size-2.5 rounded-full" style={{ background: p.accent }} />
        <span className="ms-3 truncate font-mono text-[0.6875rem] text-mute">{p.demo?.replace('https://', '') ?? p.code?.replace('https://', '')}</span>
      </div>
      {shot ? (
        <img src={shot} alt={p.title} width={1280} height={800} loading={eager ? 'eager' : 'lazy'} className="block aspect-[16/10] w-full object-cover object-top" />
      ) : (
        <pre className="m-0 flex aspect-[16/10] w-full flex-col justify-center gap-[0.6em] overflow-hidden px-[6%] font-mono text-[clamp(0.65rem,1.3vw,1.05rem)] text-paper">
          {TERMINAL[p.title].map((line, i) => (
            <span key={line} style={{ color: i === 2 ? p.accent : undefined }}>
              {line}
            </span>
          ))}
        </pre>
      )}
    </div>
  )
}
