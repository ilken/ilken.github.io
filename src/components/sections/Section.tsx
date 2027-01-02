import type { ReactNode } from 'react'

import type { SectionId } from '@/data/sections.constants'

interface SectionProps {
  id: SectionId
  children: ReactNode
}

export function Section({ id, children }: SectionProps) {
  return (
    <section id={id} className="pt-[88px] md:pt-32">
      {children}
    </section>
  )
}
