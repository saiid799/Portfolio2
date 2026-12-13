import { createFileRoute } from '@tanstack/react-router'
import { Play } from '../components/Play'
import { Page } from '../components/Shell'
import { useI18n } from '../i18n'

export const Route = createFileRoute('/try')({
  head: () => ({ meta: [{ title: 'Try it — Ali Mahmoud Ali' }] }),
  component: Try,
})

function Try() {
  const { t } = useI18n()
  return (
    <Page
      title={
        <>
          {t.play.a}
          <span className="mark">{t.play.b}</span>
        </>
      }
      intro={t.play.intro}
    >
      <Play />
    </Page>
  )
}
