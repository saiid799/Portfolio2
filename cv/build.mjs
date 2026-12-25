// Exports every CV version to public/cv:  node cv/build.mjs
// Needs Playwright; set PLAYWRIGHT to its index.mjs path if it is not installed here.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, resolve, sep } from 'node:path'
import { pathToFileURL, fileURLToPath } from 'node:url'

const { chromium } = await import(process.env.PLAYWRIGHT ? pathToFileURL(process.env.PLAYWRIGHT).href : 'playwright')
const root = fileURLToPath(new URL('..', import.meta.url))
const out = (name) => fileURLToPath(new URL(`../public/cv/${name}`, import.meta.url))

// a tiny local server: the page paints the photo on a canvas, which browsers refuse for file:// pages
const types = { '.html': 'text/html', '.css': 'text/css', '.webp': 'image/webp', '.woff2': 'font/woff2', '.woff': 'font/woff' }
const server = createServer(async (req, res) => {
  const file = resolve(root, '.' + decodeURIComponent(new URL(req.url, 'http://x').pathname))
  const body = file.startsWith(resolve(root) + sep) ? await readFile(file).catch(() => null) : null
  res.writeHead(body ? 200 : 404, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(body)
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const url = `http://127.0.0.1:${server.address().port}/cv/cv.html`

const browser = await chromium.launch({ channel: process.env.CHANNEL || 'msedge' })
await Promise.all(['en', 'ar', 'tr', 'so'].map(async (lang) => {
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 1.5 })
  page.on('pageerror', (e) => console.error(lang, e))
  for (const photo of [true, false]) {
    await page.goto(`${url}?lang=${lang}${photo ? '' : '&nophoto'}`, { waitUntil: 'load' })
    await page.evaluate(() => window.ready)
    const tag = `${lang === 'en' ? '' : `-${lang}`}${photo ? '' : '-no-photo'}`
    // the page is one fixed A4 sheet: report how much room is left (8 mm or more is right)
    const fit = await page.evaluate(() => {
      const main = document.querySelector('main')
      const last = main.lastElementChild.getBoundingClientRect().bottom
      const wide = document.body.scrollWidth - document.body.clientWidth
      return `space under the last line: ${Math.round((innerHeight - last) / 3.78)} mm${wide > 0 ? `, TOO WIDE by ${wide}px` : ''}, gap: ${Math.round(main.children[1].getBoundingClientRect().top - main.children[0].getBoundingClientRect().bottom)}px`
    })
    await page.pdf({ path: out(`Ali-Mahmoud-Ali-CV${tag}.pdf`), preferCSSPageSize: true, printBackground: true })
    await page.screenshot({ path: out(`preview${tag}.jpg`), type: 'jpeg', quality: 86 })
    console.log(lang, photo ? 'photo' : 'no-photo', fit)
  }
}))
await browser.close()
server.close()
