import type { AnchorHTMLAttributes } from 'react'

import { ExternalLinkIcon } from '@/components/icons'

export function ExternalLink({ children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline-offset-4 transition-colors duration-150 hover:text-ember hover:underline"
      {...rest}
    >
      {children}
      <ExternalLinkIcon className="size-3.5" />
    </a>
  )
}
