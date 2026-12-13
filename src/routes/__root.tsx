import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'

import { Shell } from '../components/Shell'
import { LangProvider } from '../i18n'
import appCss from '../styles.css?url'

/** language direction and text size before first paint, so nothing jumps */
const bootScript = `try{var d=document.documentElement,l=localStorage.getItem('lang')||(navigator.language||'').slice(0,2);if(l==='ar'){d.lang='ar';d.dir='rtl'}var s=localStorage.getItem('fs');if(s)d.dataset.fs=s}catch(e){}`

const title = 'Ali Mahmoud Ali — Full-Stack & AI Developer'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
      { name: 'description', content: 'Portfolio of Ali Mahmoud Ali — full-stack developer and AI integrator.' },
      { name: 'theme-color', content: '#0b0f2b' },
      { title },
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: 'Software that proves it works. AI · Fintech · Full-Stack.' },
      { property: 'og:image', content: '/images/og.jpg' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap',
      },
      { rel: 'stylesheet', href: appCss },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <HeadContent />
      </head>
      <body>
        <LangProvider>
          <Shell>{children}</Shell>
        </LangProvider>
        <Scripts />
      </body>
    </html>
  )
}
