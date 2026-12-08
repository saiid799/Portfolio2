import { AnimatePresence, m } from 'motion/react'
import { useState } from 'react'
import { profile } from '../data'
import { useI18n } from '../i18n'
import { ease, Magnetic, Marquee, Reveal } from './fx'
import { WhatsAppIcon } from './WhatsApp'
import { openCv } from './Cv'

/** GitHub: code brackets · LinkedIn: person badge · Email: envelope · WhatsApp: its own mark */
function SocialIcon({ index }: { index: number }) {
  if (index === 3) return <WhatsAppIcon className="h-5 w-5" />
  const paths =
    index === 0
      ? ['M8 8l-4 4 4 4', 'M16 8l4 4-4 4', 'M13.5 5.5l-3 13']
      : index === 1
        ? ['M4 4h16v16H4z', 'M8 10v7', 'M8 7v.01', 'M12 17v-4a2 2 0 0 1 4 0v4', 'M12 10v7']
        : ['M3 6h18v12H3z', 'M3 7l9 6 9-6']
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

export function Contact() {
  const { t } = useI18n()
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }
  const wa = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(t.contact.waMsg)}`
  const links = [profile.github, profile.linkedin, `mailto:${profile.email}`, wa]

  return (
    <section id="contact" className="relative overflow-hidden pt-16 sm:pt-24 lg:pt-40">
      <div aria-hidden className="blob-blue pointer-events-none absolute left-1/2 top-1/3 h-[60vw] w-[60vw] -translate-x-1/2 rounded-full" />
      <div className="section-pad relative">
        <Reveal>
          <p className="eyebrow mb-5 sm:mb-6">{t.contact.eyebrow}</p>
        </Reveal>
        <h2 className="display text-[clamp(2.6rem,9vw,9.5rem)] leading-[1]">
          <m.span
            className="block"
            initial={{ y: '40%', opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease }}
          >
            {t.contact.l1}
          </m.span>
          <m.span
            className="accent block"
            initial={{ y: '40%', opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease, delay: 0.12 }}
          >
            {t.contact.l2}
          </m.span>
        </h2>
        <Reveal>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/75 sm:mt-8 sm:text-xl">{t.contact.intro}</p>
        </Reveal>

        <Reveal className="mt-10 flex flex-wrap items-center gap-4 sm:mt-14 sm:gap-6">
          <Magnetic>
            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent(t.contact.subject)}`}
              data-cursor="Email"
              dir="ltr"
              className="inline-block max-w-full break-all rounded-full bg-acid px-6 py-4 text-base font-medium text-black no-underline sm:px-8 sm:py-5 sm:text-lg"
            >
              {profile.email}
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Chat"
              className="inline-flex items-center gap-3 rounded-full glass px-6 py-4 text-base font-medium text-paper no-underline transition hover:border-[#25D366] [&>svg]:text-[#25D366] sm:px-8 sm:py-5 sm:text-lg"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {t.contact.wa}
            </a>
          </Magnetic>
          <button type="button" onClick={openCv} className="glass h-12 rounded-full px-6 font-medium text-paper transition hover:border-acid hover:text-acid sm:h-14">
            {t.cv.open}
          </button>
          <button
            onClick={copy}
            className="relative h-12 min-w-36 rounded-full border border-white/25 px-6 font-mono text-xs uppercase tracking-[0.18em] transition hover:border-acid hover:text-acid sm:h-14"
          >
            <AnimatePresence mode="wait">
              <m.span
                key={String(copied)}
                className="block"
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {copied ? t.contact.copied : t.contact.copy}
              </m.span>
            </AnimatePresence>
          </button>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 backdrop-blur-sm sm:mt-24 lg:grid-cols-4">
          {links.map((h, i) => (
            <a
              key={h}
              href={h}
              target={h.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-2 bg-ink/70 p-5 text-paper no-underline transition-colors hover:bg-acid hover:text-black sm:p-8"
            >
              <span className="flex items-center gap-3">
                <SocialIcon index={i} />
                <span className="display text-lg sm:text-2xl">{t.contact.social[i]}</span>
              </span>
              <span className="text-xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 sm:text-2xl">↗</span>
            </a>
          ))}
        </div>
      </div>

      <Marquee
        className="mt-16 border-t border-white/10 py-5 font-serif text-4xl italic text-paper/20 sm:mt-24 sm:py-6 sm:text-8xl"
        items={[...t.contact.marquee, profile.phone]}
      />
      <footer className="section-pad flex flex-wrap justify-between gap-4 border-t border-white/10 py-6 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-mute sm:py-8 sm:text-xs">
        <span>© {new Date().getFullYear()} {t.name}</span>
        <a href="#top" className="text-mute no-underline hover:text-acid">{t.contact.top}</a>
      </footer>
    </section>
  )
}
