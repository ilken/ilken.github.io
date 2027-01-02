import { useEffect, useRef } from 'react'

import { DetailList } from '@/components/ui/DetailList'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { GEARS, HARNESS_LEAD, HARNESS_POINTS, RING_SIZE } from '@/data/harness.constants'
import { centreStyle } from '@/lib/scene'

import { Section } from './Section'

function GearRing() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    videoRef.current?.play().catch(() => undefined)
  }, [])

  return (
    <div className="relative">
      <video
        ref={videoRef}
        src="/desk/ring.mp4"
        poster="/desk/ring.webp"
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
    </div>
  )
}

export function HarnessSection() {
  return (
    <Section id="harness">
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-x-14">
        <div className="lg:self-end">
          <SectionTitle>A self-learning AI harness</SectionTitle>
          <p className="mt-5 max-w-[56ch] text-[19px] text-muted">{HARNESS_LEAD}</p>
        </div>
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          <GearRing />
        </div>
        <DetailList entries={HARNESS_POINTS} />
      </div>
    </Section>
  )
}
