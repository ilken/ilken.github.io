import { useState } from 'react'

import { CarIcon, PlayIcon } from '@/components/icons'
import { Equalizer } from '@/components/music/Equalizer'
import { Artwork } from '@/components/ui/Artwork'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { FilterChips } from '@/components/ui/FilterChips'
import { Pill } from '@/components/ui/Pill'
import { Skeleton } from '@/components/ui/Skeleton'

const DEMO_CHIPS = [
  { value: 'all', label: 'All' },
  { value: 'web', label: 'Web' },
  { value: 'games', label: 'Games' },
]

function Specimen({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-3 text-xs font-semibold tracking-[0.15em] text-ink-muted uppercase">
        {label}
      </p>
      {children}
    </div>
  )
}

export function ComponentGallery() {
  const [chip, setChip] = useState('all')

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <Specimen label="Button">
        <div className="flex flex-wrap gap-3">
          <Button>
            <PlayIcon className="size-4" /> Primary
          </Button>
          <Button variant="secondary">Secondary</Button>
          <Button disabled>Disabled</Button>
        </div>
      </Specimen>

      <Specimen label="Pill">
        <div className="flex flex-wrap gap-2">
          <Pill tone="chrome">Creator</Pill>
          <Pill tone="lime">First class</Pill>
          <Pill>12 seasons</Pill>
        </div>
      </Specimen>

      <Specimen label="Filter chips">
        <FilterChips chips={DEMO_CHIPS} active={chip} onChange={setChip} />
      </Specimen>

      <Specimen label="Loading and playing">
        <div className="flex items-center gap-4">
          <Skeleton className="h-4 flex-1" />
          <Equalizer />
        </div>
      </Specimen>

      <Specimen label="Card with artwork">
        <Card interactive className="max-w-xs">
          <Artwork icon={CarIcon} gradientClass="from-chrome to-chrome-deep" className="h-24" />
          <div className="p-5">
            <h3 className="text-lg font-bold text-ink">Card title</h3>
            <p className="mt-1 text-sm text-ink-soft">One line of supporting text.</p>
            <div className="mt-3">
              <ExternalLink href="https://github.com/ilken">GitHub</ExternalLink>
            </div>
          </div>
        </Card>
      </Specimen>

      <Specimen label="Focus ring per surface (press Tab)">
        <div className="grid gap-3">
          <div className="rounded-2xl bg-cream-raised p-4">
            <Button variant="secondary">On cream · ember ring</Button>
          </div>
          <div className="surface-dark rounded-2xl bg-chrome p-4">
            <Button>On chrome · lime ring</Button>
          </div>
          <div className="surface-ember rounded-2xl bg-gradient-to-br from-ember to-ember-deep p-4">
            <Button>On ember · cream ring</Button>
          </div>
        </div>
      </Specimen>
    </div>
  )
}
