import { useCallback } from 'react'

import type { DeskItemEntry } from '@/data/desk.constants'
import { DESK_PHONE_SIZE, DESK_SIZE } from '@/data/desk.constants'
import type { HobbyId } from '@/data/hobbies.constants'
import type { Radio } from '@/hooks/use-radio'
import { trackEvent } from '@/lib/analytics'
import { hotspotStyles } from '@/lib/scene'

interface DeskHotspotProps {
  item: DeskItemEntry
  layout: 'wide' | 'phone'
  radio: Radio
  onPickHobby: (hobby: HobbyId) => void
}

export function DeskHotspot({ item, layout, radio, onPickHobby }: DeskHotspotProps) {
  const { id, label, target, hobby, crop } = item
  const box = layout === 'wide' ? item.box : item.phoneBox

  const handleClick = useCallback(() => {
    trackEvent('nav_click', { nav_label: label, nav_path: `#${target}` })
    if (hobby) onPickHobby(hobby)
  }, [label, target, hobby, onPickHobby])

  if (!box) return null

  const styles =
    layout === 'wide'
      ? hotspotStyles({ box, crop, scene: DESK_SIZE })
      : hotspotStyles({ box, scene: DESK_PHONE_SIZE })
  const lifted = styles.lifted && (
    <img
      loading="lazy"
      src={`/desk/desk-${id}.webp`}
      alt=""
      className="placed lifted"
      style={styles.lifted}
    />
  )

  if (target === 'radio') {
    return (
      <button
        type="button"
        onClick={radio.toggle}
        onPointerEnter={radio.prepare}
        onFocus={radio.prepare}
        className="placed hotspot"
        style={styles.area}
        data-item={id}
      >
        {lifted}
        <span className="hotspot-label">{radio.status === 'on' ? 'Stop the music' : label}</span>
      </button>
    )
  }

  return (
    <a
      href={`#${target}`}
      onClick={handleClick}
      className="placed hotspot"
      style={styles.area}
      data-item={id}
    >
      {lifted}
      <span className="hotspot-label">{label}</span>
    </a>
  )
}
