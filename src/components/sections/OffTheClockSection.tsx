import { useCallback, useEffect } from 'react'

import { SectionTitle } from '@/components/ui/SectionTitle'
import {
  HOBBIES,
  HOBBIES_PHONE_SIZE,
  HOBBIES_SIZE,
  type HobbyEntry,
  type HobbyId,
} from '@/data/hobbies.constants'
import type { Radio } from '@/hooks/use-radio'
import { hotspotStyles } from '@/lib/scene'

import { Section } from './Section'

const TILE_INSET = { insetX: 0.17, insetY: 0.12 }
const CARD_ACTION_CLASS = 'justify-self-start underline decoration-1 underline-offset-[5px]'

interface HobbyTilesProps {
  layout: 'wide' | 'phone'
  picked: HobbyId
  onPick: (hobby: HobbyId) => void
}

function HobbyTiles({ layout, picked, onPick }: HobbyTilesProps) {
  const handlePick = useCallback((id: HobbyId) => () => onPick(id), [onPick])
  const isWide = layout === 'wide'
  const scene = isWide ? HOBBIES_SIZE : HOBBIES_PHONE_SIZE

  return (
    <div
      className={`edge-fade relative mx-auto max-w-[1280px] [--fade-x:4%] [--fade-y:8%] ${isWide ? 'max-md:hidden' : 'md:hidden'}`}
    >
      <img
        loading="lazy"
        src={isWide ? '/desk/hex.webp' : '/desk/hexm.webp'}
        width={scene.width}
        height={scene.height}
        alt=""
        className="w-full"
      />
      {HOBBIES.map(({ id, name, box, crop, phoneBox }) => {
        const styles = isWide
          ? hotspotStyles({ box, crop, scene, ...TILE_INSET })
          : hotspotStyles({ box: phoneBox, scene, ...TILE_INSET })
        return (
          <button
            key={id}
            type="button"
            aria-label={name}
            aria-pressed={id === picked}
            onClick={handlePick(id)}
            className="placed tile"
            style={styles.area}
          >
            {styles.lifted && (
              <img
                loading="lazy"
                src={`/desk/hex-${id}.webp`}
                alt=""
                className="placed lifted"
                style={styles.lifted}
              />
            )}
          </button>
        )
      })}
    </div>
  )
}

function MusicButton({ radio }: { radio: Radio }) {
  const { status, prepare, toggle } = radio

  useEffect(() => prepare(), [prepare])

  return (
    <button type="button" onClick={toggle} className={CARD_ACTION_CLASS}>
      {status === 'on' ? 'Stop the music' : 'Play In the End'}
    </button>
  )
}

function HobbyCard({ hobby, radio }: { hobby: HobbyEntry; radio: Radio }) {
  return (
    <div
      aria-live="polite"
      className="grid min-h-[190px] content-start items-center gap-2 rounded-panel bg-raised p-[22px] md:min-h-[104px] md:grid-cols-[220px_1fr_auto] md:content-center md:gap-8 md:px-8 md:py-6"
    >
      <h3 className="text-[25px] leading-[1.15] font-semibold tracking-[-0.02em]">{hobby.name}</h3>
      <p className="max-w-[64ch] text-soft">{hobby.text}</p>
      {hobby.link && (
        <a href={hobby.link.url} className={CARD_ACTION_CLASS}>
          {hobby.link.label}
        </a>
      )}
      {hobby.id === 'music' && <MusicButton radio={radio} />}
    </div>
  )
}

interface OffTheClockSectionProps {
  picked: HobbyId
  onPick: (hobby: HobbyId) => void
  radio: Radio
}

export function OffTheClockSection({ picked, onPick, radio }: OffTheClockSectionProps) {
  const hobby = HOBBIES.find(({ id }) => id === picked) ?? HOBBIES[0]

  return (
    <Section id="off">
      <div className="wrap">
        <SectionTitle>Off the clock</SectionTitle>
      </div>
      <HobbyTiles layout="wide" picked={picked} onPick={onPick} />
      <HobbyTiles layout="phone" picked={picked} onPick={onPick} />
      <div className="wrap">
        <HobbyCard hobby={hobby} radio={radio} />
      </div>
    </Section>
  )
}
