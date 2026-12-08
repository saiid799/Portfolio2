import {
  siC,
  siCloudflareworkers,
  siCplusplus,
  siCss,
  siDocker,
  siGit,
  siGithub,
  siGooglegemini,
  siHtml5,
  siJavascript,
  siModelcontextprotocol,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPrisma,
  siPython,
  siReact,
  siTailwindcss,
  siTanstack,
  siTypescript,
  siVercel,
} from 'simple-icons'

/** official marks (simple-icons, CC0), keyed by the skill name in data.ts */
const BRANDS: Record<string, { path: string; hex: string }[]> = {
  JavaScript: [siJavascript],
  TypeScript: [siTypescript],
  Python: [siPython],
  Java: [siOpenjdk],
  'C / C++': [siC, siCplusplus],
  'React.js': [siReact],
  'Next.js': [siNextdotjs],
  'TanStack Start': [siTanstack],
  HTML5: [siHtml5],
  CSS3: [siCss],
  'Tailwind CSS': [siTailwindcss],
  'Node.js': [siNodedotjs],
  MongoDB: [siMongodb],
  PostgreSQL: [siPostgresql],
  'Prisma ORM': [siPrisma],
  'React Native': [siReact],
  'MCP Servers': [siModelcontextprotocol],
  'Gemini API': [siGooglegemini],
  Git: [siGit],
  GitHub: [siGithub],
  Docker: [siDocker],
  'Cloudflare Workers': [siCloudflareworkers],
  Vercel: [siVercel],
}

/** ideas, machines and brands with no mark in the set: one line drawing each, never a made-up logo */
const LINES: Record<string, string> = {
  'Data Structures & Algorithms': 'M10 3h4v4h-4zM4 17h4v4H4zM16 17h4v4h-4zM12 7v5M6 17v-5h12v5',
  'Operating Systems': 'M3 4h18v16H3zM3 9h18M6 6.5h.01M9 6.5h.01',
  'Computer Networks': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18',
  'Databases & SQL': 'M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0',
  'Software Engineering': 'M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5',
  'Computer Architecture': 'M7 7h10v10H7zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4',
  'Digital Logic': 'M7 5h4a7 7 0 0 1 0 14H7zM3 9h4M3 15h4M18 12h3',
  'API Development': 'M8 4C5 4 7 11 3 12c4 1 2 8 5 8M16 4c3 0 1 7 5 8-4 1-2 8-5 8M9 12h.01M12 12h.01M15 12h.01',
  'AI Agents': 'M5 8h14v11H5zM12 8V4M9 13h.01M15 13h.01M9 16h6M2 12v3M22 12v3',
  'AI Integration': 'M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4',
  'OpenAI API': 'M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z',
  'VS Code': 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14',
  'CNC Lathe Programming': 'M3 5h5v14H3zM8 9h9v6H8zM17 12h4M14 3l-2 4h4z',
  'FANUC 18-T': 'M5 3h14v18H5zM8 6h8v5H8zM8 15h.01M12 15h.01M16 15h.01M8 18h.01M12 18h.01M16 18h.01',
  'Doosan Lynx': 'M3 6h18v13H3zM6 9h8v7H6zM17 9h1M17 12h1M5 19v2M19 19v2',
  'G-code (G71 · G76 · G92)': 'M6 3h9l4 4v14H6zM15 3v4h4M9 11h7M9 14h5M9 17h7',
  'Threading & Grooving': 'M3 8h3l2-3 2 3 2-3 2 3 2-3 2 3h3v8h-3l-2 3-2-3-2 3-2-3-2 3-2-3H3z',
  'Reading Technical Drawings': 'M4 20h16L4 4zM8 16h4l-4-4zM17 3l4 4-6 6-4 1 1-4z',
}

/** brand colours too dark to read on navy are drawn in paper instead */
const readable = (hex: string) => {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16))
  return 0.299 * r + 0.587 * g + 0.114 * b < 95 ? 'var(--color-paper)' : `#${hex}`
}

export function SkillLogo({ name }: { name: string }) {
  const brands = BRANDS[name]
  return (
    <span aria-hidden className="flex shrink-0 items-center gap-1 self-center">
      {brands ? (
        brands.map((b) => (
          <svg key={b.path} viewBox="0 0 24 24" className="size-5" fill={readable(b.hex)}>
            <path d={b.path} />
          </svg>
        ))
      ) : (
        <svg viewBox="0 0 24 24" className="size-5 text-mute" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d={LINES[name]} />
        </svg>
      )}
    </span>
  )
}
