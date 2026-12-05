import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  // keep older phones working (iOS 15+, Android WebViews from 2020 on).
  // Scoped to the client bundle: the SSR build runs on the server and
  // setting the target there too breaks the Cloudflare deploy build.
  environments: {
    client: {
      build: { target: ['es2020', 'safari14', 'chrome87'], cssTarget: ['safari15', 'chrome99'] },
    },
  },
  plugins: [devtools(), tailwindcss(), tanstackStart(), viteReact()],
})

export default config
