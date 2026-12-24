import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import { LangProvider } from '../i18n'
import { bootScript, PerfProvider } from '../perf'
import accentFont from '@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2?url'
import bodyFont from '@fontsource-variable/geist/files/geist-latin-wght-normal.woff2?url'
import headingFont from '@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2?url'
import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1, viewport-fit=cover',
      },
      {
        name: 'description',
        content: 'Portfolio of Ali Mahmoud Ali — full-stack developer and AI integrator.',
      },
      {
        name: 'theme-color',
        content: '#05071a',
      },
      {
        title: 'Ali Mahmoud Ali — Full-Stack & AI Developer',
      },
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: 'Ali Mahmoud Ali — Full-Stack & AI Developer' },
      { property: 'og:description', content: 'Web apps that feel instant. Next.js · React · Node.js · AI.' },
      { property: 'og:image', content: '/images/og.jpg' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      ...[headingFont, accentFont, bodyFont].map((href) => ({ rel: 'preload', as: 'font', type: 'font/woff2', href, crossOrigin: 'anonymous' as const })),
      {
        rel: 'stylesheet',
        href: appCss,
      },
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
        <PerfProvider>
          <LangProvider>{children}</LangProvider>
        </PerfProvider>
        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
