import { useCallback, useEffect, useRef, useState } from 'react'

import { PauseIcon, PlayIcon } from '@/components/icons'
import { GEARS, RING_SIZE } from '@/data/harness.constants'
import { centreStyle } from '@/lib/scene'

const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function GearRing() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isTurning, setIsTurning] = useState(() => !prefersStill())

  useEffect(() => {
    const video = videoRef.current
    if (!video || !isTurning) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => undefined)
      else video.pause()
    })
    observer.observe(video)
    return () => {
      observer.disconnect()
      video.pause()
    }
  }, [isTurning])

  const handleToggle = useCallback(() => setIsTurning((turning) => !turning), [])
  const Icon = isTurning ? PauseIcon : PlayIcon

  return (
    <div className="relative">
      <video
        ref={videoRef}
        src="/desk/ring.mp4"
        poster="/desk/ring.webp"
        preload="none"
        muted
        loop
        playsInline
        aria-label="Six gears in a closed loop around a knowledge graph: plan, build, review, verify, ship, learn, and back to plan"
        className="edge-fade aspect-[680/620] w-full"
      />
      {GEARS.map(({ label, box, isLight }) => (
        <b
          key={label}
          aria-hidden
          style={centreStyle(box, RING_SIZE)}
          className={`absolute -translate-1/2 text-[clamp(15px,1.6vw,22px)] font-semibold ${isLight ? 'text-sky-ink' : 'text-white'}`}
        >
          {label}
        </b>
      ))}
      <button
        type="button"
        onClick={handleToggle}
        aria-label={isTurning ? 'Pause the gears' : 'Turn the gears'}
        className="absolute right-0 bottom-0 grid size-11 place-items-center rounded-control text-muted transition-colors duration-200 hover:bg-white/10 hover:text-ink"
      >
        <Icon className="size-3.5" />
      </button>
    </div>
  )
}
