// Exports every CV version to public/cv:  node cv/build.mjs
// Needs Playwright; set PLAYWRIGHT to its index.mjs path if it is not installed here.
import { pathToFileURL, fileURLToPath } from 'node:url'

const { chromium } = await import(process.env.PLAYWRIGHT ? pathToFileURL(process.env.PLAYWRIGHT).href : 'playwright')
const out = (name) => fileURLToPath(new URL(`../public/cv/${name}`, import.meta.url))
const page_url = new URL('./cv.html', import.meta.url).href

const browser = await chromium.launch({ channel: process.env.CHANNEL || 'msedge' })
const page = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 1.5 })
for (const lang of ['en', 'ar', 'tr', 'so']) {
  const suffix = lang === 'en' ? '' : `-${lang}`
  for (const photo of [true, false]) {
    await page.goto(`${page_url}?lang=${lang}${photo ? '' : '&nophoto'}`, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    const tag = `${suffix}${photo ? '' : '-no-photo'}`
    // the page is one fixed A4 sheet: report anything that would be cut off
    const cut = await page.evaluate(() => Math.max(0, document.body.scrollHeight - document.body.clientHeight))
    await page.pdf({ path: out(`Ali-Mahmoud-Ali-CV${tag}.pdf`), preferCSSPageSize: true, printBackground: true })
    await page.screenshot({ path: out(`preview${tag}.png`) })
    console.log(lang, photo ? 'photo' : 'no-photo', 'cut off px:', cut)
  }
}
await browser.close()
