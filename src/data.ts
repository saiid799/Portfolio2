// Language-neutral data. All visible copy lives in src/i18n.tsx.
export const profile = {
  email: 'ali5saiid5ramadan@gmail.com',
  phone: '+90 553 745 76 44',
  phoneHref: 'tel:+905537457644',
  whatsapp: '905537457644',
  github: 'https://github.com/saiid799',
  linkedin: 'https://www.linkedin.com/in/ali-mahmoud-ali-9599b7269',
  stats: [
    { value: 3, suffix: '+' },
    { value: 24, suffix: '+' },
    { value: 4, suffix: '' },
    { value: 10, suffix: '+' },
  ],
}

export const skills = [
  ['JavaScript', 'TypeScript', 'Python', 'Java', 'C / C++'],
  ['Data Structures & Algorithms', 'Operating Systems', 'Computer Networks', 'Databases & SQL', 'Software Engineering', 'Computer Architecture', 'Digital Logic'],
  ['React.js', 'Next.js', 'TanStack Start', 'HTML5', 'CSS3', 'Tailwind CSS'],
  ['Node.js', 'MongoDB', 'PostgreSQL', 'Prisma ORM', 'API Development'],
  ['React Native', 'AI Agents', 'MCP Servers', 'AI Integration', 'Gemini API', 'OpenAI API'],
  ['Git', 'GitHub', 'Docker', 'Cloudflare Workers', 'Vercel', 'VS Code'],
  ['CNC Lathe Programming', 'FANUC 18-T', 'Doosan Lynx', 'G-code (G71 · G76 · G92)', 'Threading & Grooving', 'Reading Technical Drawings'],
]

export type Project = {
  title: string
  featured: boolean
  stack: string[]
  /** live demo; repositories without one only have `code` */
  demo?: string
  code?: string
  logo?: string
  /** internal page that tells the story of the project */
  story?: string
  accent: string
  kind: 'proof' | 'scan' | 'bench' | 'ring' | 'wave' | 'plan'
}

export const projects: Project[] = [
  {
    title: 'Daliil',
    featured: true,
    stack: ['TanStack Start', 'React 19', 'TypeScript', 'Python', 'Pyodide', 'Cloudflare Workers'],
    demo: 'https://daliil.mahmet5ahmet55.workers.dev/',
    // no source link: the repository is private
    logo: '/images/daliil.webp',
    story: '/daliil',
    accent: '#f2a93b',
    kind: 'proof',
  },
  {
    title: 'mcp-verdict',
    featured: true,
    stack: ['MCP', 'AI Security', 'OSV.dev', 'SARIF', 'Zero dependencies'],
    code: 'https://github.com/saiid799/mcp-verdict',
    accent: '#d6ff3d',
    kind: 'scan',
  },
  {
    title: 'mcp-vulnbench',
    featured: true,
    stack: ['Benchmark', 'TypeScript', 'OSV.dev', 'npm · PyPI'],
    code: 'https://github.com/saiid799/mcp-vulnbench',
    accent: '#7de3ff',
    kind: 'bench',
  },
  {
    title: 'Savor',
    featured: false,
    stack: ['Next.js 15', 'Google Gemini AI', 'PostgreSQL', 'Clerk Auth', 'React Query', 'Zustand'],
    demo: 'https://savor-app.vercel.app/',
    code: 'https://github.com/saiid799/Savor_App',
    accent: '#ff9ecb',
    kind: 'ring',
  },
  {
    title: 'Speech Spark',
    featured: false,
    stack: ['Next.js', 'React', 'Google Gemini AI', 'MongoDB', 'Prisma', 'Web Speech API'],
    demo: 'https://speech-spark.vercel.app/',
    code: 'https://github.com/saiid799/SpeechSpark',
    accent: '#a597ff',
    kind: 'wave',
  },
  {
    title: 'BodyFlow Planner',
    featured: false,
    stack: ['Next.js', 'React', 'Google Gemini AI', 'React-PDF'],
    demo: 'https://bodyflow-planner.vercel.app/',
    code: 'https://github.com/saiid799/BodyFlow-Planner',
    accent: '#7c9cff',
    kind: 'plan',
  },
]

/** The four focus areas, in the order of t.focus.items. */
export const focusAreas = [
  { accent: '#d9ff43', tags: ['AI Agents', 'MCP', 'LLM APIs', 'Verification'], link: 'https://github.com/saiid799/mcp-verdict' },
  { accent: '#f2a93b', tags: ['Reconciliation', 'Ledgers', 'EVC Plus · Zaad', 'Audit trail'], link: 'https://daliil.mahmet5ahmet55.workers.dev/' },
  { accent: '#7de3ff', tags: ['Python', 'PostgreSQL', 'Pipelines', 'Benchmarks'], link: 'https://github.com/saiid799/mcp-vulnbench' },
  { accent: '#a597ff', tags: ['React', 'Next.js', 'TypeScript', 'Node.js'], link: '#work' },
]

/** Facts with a source: Daliil's README, mcp-vulnbench's README, the languages above. */
export const facts = [
  { value: '685', link: 'https://github.com/saiid799/mcp-vulnbench' },
  { value: '500', link: 'https://daliil.mahmet5ahmet55.workers.dev/' },
  { value: '4', link: '#contact' },
]

/** where each in-demand area leads on this page */
export const demandLinks = ['#focus', '#focus', '#work', '#work', '#work', '#skills']
