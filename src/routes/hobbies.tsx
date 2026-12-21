import { createFileRoute } from '@tanstack/react-router'

import { Artwork } from '@/components/ui/Artwork'
import { Card } from '@/components/ui/Card'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { Pill } from '@/components/ui/Pill'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { HOBBIES, type HobbyEntry } from '@/data/hobbies.constants'

export const Route = createFileRoute('/hobbies')({ component: HobbiesPage })

function HobbiesPage() {
  return (
    <div className="stagger">
      <SectionHeader title="Hobbies" />
      <p className="mb-6 -mt-2 text-sm text-ink-muted">
        Playlists off the clock — what plays on repeat outside work.
      </p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {HOBBIES.map((hobby) => (
          <HobbyCard key={hobby.name} hobby={hobby} />
        ))}
      </div>
    </div>
  )
}

function HobbyCard({ hobby }: { hobby: HobbyEntry }) {
  return (
    <Card interactive>
      <Artwork icon={hobby.icon} gradientClass={hobby.accentClass} className="h-28" />
      <div className="p-5">
        <p className="text-xs font-semibold tracking-[0.15em] text-ink-muted uppercase">
          {hobby.playlistLabel}
        </p>
        <h3 className="mt-1 text-lg font-bold text-ink">{hobby.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{hobby.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {hobby.stats.map((stat) => (
            <Pill key={stat}>{stat}</Pill>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          {hobby.links.map((link) => (
            <ExternalLink key={link.url} href={link.url}>
              {link.label}
            </ExternalLink>
          ))}
        </div>
      </div>
    </Card>
  )
}
