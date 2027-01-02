import { ProfileScreen } from '@/components/desk/ProfileScreen'
import { SiteHeader } from '@/components/desk/SiteHeader'
import { BUTTON_CLASS } from '@/components/ui/button.styles'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { DESK_ITEMS, DESK_SIZE, INTRO_SCREEN } from '@/data/desk.constants'
import type { HobbyId } from '@/data/hobbies.constants'
import { PROFILE } from '@/data/profile.constants'
import type { Radio } from '@/hooks/use-radio'
import { hotspotStyles } from '@/lib/scene'

import { DeskHotspot } from './DeskHotspot'

const SCREEN = hotspotStyles({ box: INTRO_SCREEN, scene: DESK_SIZE })

interface DeskHeroProps {
  radio: Radio
  onPickHobby: (hobby: HobbyId) => void
}

export function DeskHero({ radio, onPickHobby }: DeskHeroProps) {
  const hotspots = (layout: 'wide' | 'phone') =>
    DESK_ITEMS.map((item) => (
      <DeskHotspot
        key={item.id}
        item={item}
        layout={layout}
        radio={radio}
        onPickHobby={onPickHobby}
      />
    ))

  return (
    <div className="stage">
      <SiteHeader />
      <div className="scene">
        <picture>
          <source media="(min-width: 1100px)" srcSet="/desk/desk.webp" />
          <img className="scene-image" src="/desk/deskm.webp" fetchPriority="high" alt="" />
        </picture>
        <div className="placed monitor monitor-intro" style={SCREEN.area}>
          <h1>{PROFILE.headline}</h1>
          <p>{PROFILE.intro}</p>
          <div className="flex items-center gap-4">
            <a href="#harness" className={BUTTON_CLASS}>
              See how it works
            </a>
            <SocialLinks />
          </div>
        </div>
        <ProfileScreen />
        <nav className="desk-wide" aria-label="Things on the desk">
          {hotspots('wide')}
        </nav>
        <p className="desk-hint">Everything on this desk opens something.</p>
        <nav className="desk-phone" aria-label="Things on the desk">
          <img loading="lazy" src="/desk/deskm.webp" width="975" height="1050" alt="" />
          {hotspots('phone')}
        </nav>
      </div>
    </div>
  )
}
