import type { ReactNode } from 'react'

import { BUTTON_CLASS } from '@/components/ui/button.styles'
import { DetailList } from '@/components/ui/DetailList'
import { SocialLinks } from '@/components/ui/SocialLinks'

const DEMO_ENTRIES = [
  { term: 'A term', detail: 'One or two lines that explain it.' },
  { term: 'Another term', detail: 'Divided by a single line, never boxed.' },
]

function Specimen({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="mb-3 text-item font-semibold">{label}</h3>
      {children}
    </div>
  )
}

export function ComponentGallery() {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Specimen label="Button and social links">
        <div className="flex items-center gap-4">
          <button type="button" className={BUTTON_CLASS}>
            One clear action
          </button>
          <SocialLinks />
        </div>
      </Specimen>
      <Specimen label="Detail list">
        <DetailList entries={DEMO_ENTRIES} />
      </Specimen>
    </div>
  )
}
