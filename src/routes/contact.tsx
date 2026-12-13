import { Roll } from '../components/fx'
import { Icon } from '../components/Icon'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { openCv } from '../components/Cv'
import { Page } from '../components/Shell'
import { profile } from '../data'
import { useI18n } from '../i18n'

export const Route = createFileRoute('/contact')({
  head: () => ({ meta: [{ title: 'Contact — Ali Mahmoud Ali' }] }),
  component: Contact,
})

function Contact() {
  const { t } = useI18n()
  const [copied, setCopied] = useState(false)
  const links = [
    [profile.github, 'saiid799'],
    [profile.linkedin, 'Ali Mahmoud Ali'],
    [`mailto:${profile.email}?subject=${encodeURIComponent(t.contact.subject)}`, profile.email],
    [`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(t.contact.waMsg)}`, profile.phone],
  ]
  return (
    <Page
      title={
        <>
          {t.contact.l1} <span className="mark">{t.contact.l2}</span>
        </>
      }
      intro={t.contact.intro}
    >
      <ul className="m-0 p-0">
        {links.map(([href, value], i) => (
          <li key={href} className="reveal mb-3 list-none">
            <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="card flex items-center justify-between gap-4 p-5 text-paper no-underline">
              <span className="min-w-0">
                <span className="display block text-2xl sm:text-3xl">{t.contact.social[i]}</span>
                <bdi dir="ltr" className="block break-all text-soft">
                  {value}
                </bdi>
              </span>
              <span aria-hidden className="disc"><Icon name="out" className="size-5" /></span>
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={() => navigator.clipboard.writeText(profile.email).then(() => setCopied(true))} className="btn btn-main">
          <Roll>{copied ? t.contact.copied : t.contact.copy}</Roll>
        </button>
        <button type="button" onClick={openCv} className="btn btn-line">
          <Roll>{t.cv.open}</Roll>
        </button>
      </div>
      <p className="mt-16 text-sm text-soft">
        © {new Date().getFullYear()} {t.name}
      </p>
    </Page>
  )
}
