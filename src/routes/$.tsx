import { createFileRoute, notFound, redirect } from '@tanstack/react-router'

import { LEGACY_PAGES } from '@/data/sections.constants'

export const Route = createFileRoute('/$')({
  beforeLoad: ({ params }) => {
    const page = params._splat?.replace(/\/+$/, '') ?? ''
    if (!Object.hasOwn(LEGACY_PAGES, page)) throw notFound()
    throw redirect({
      to: '/',
      hash: LEGACY_PAGES[page],
      replace: true,
      hashScrollIntoView: { behavior: 'instant' },
    })
  },
})
