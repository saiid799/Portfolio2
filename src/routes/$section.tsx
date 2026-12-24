import { createFileRoute, notFound, redirect } from '@tanstack/react-router'

/** The site used to have separate pages. Old shared links now go to the section with the same name. */
const sections = ['work', 'about', 'try', 'contact']

export const Route = createFileRoute('/$section')({
  beforeLoad: ({ params }) => {
    if (!sections.includes(params.section)) throw notFound()
    throw redirect({ to: '/', hash: params.section, statusCode: 301 })
  },
})
