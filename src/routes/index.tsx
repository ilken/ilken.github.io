import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

import { DeskHero } from '@/components/desk/DeskHero'
import { CareerSection } from '@/components/sections/CareerSection'
import { HarnessSection } from '@/components/sections/HarnessSection'
import { OffTheClockSection } from '@/components/sections/OffTheClockSection'
import { ProjectsSection } from '@/components/sections/ProjectsSection'
import { SetupSection } from '@/components/sections/SetupSection'
import { SiteFooter } from '@/components/sections/SiteFooter'
import { RadioPlayer } from '@/components/ui/RadioPlayer'
import type { HobbyId } from '@/data/hobbies.constants'
import { useRadio } from '@/hooks/use-radio'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  const [hobby, setHobby] = useState<HobbyId>('city')
  const radio = useRadio()

  return (
    <>
      <a
        href="#harness"
        className="absolute -top-20 left-4 z-50 bg-sky px-[18px] py-3 text-sky-ink focus:top-4"
      >
        Skip the desk
      </a>
      <main>
        <DeskHero radio={radio} onPickHobby={setHobby} />
        <HarnessSection />
        <ProjectsSection />
        <CareerSection />
        <OffTheClockSection picked={hobby} onPick={setHobby} radio={radio} />
        <SetupSection />
      </main>
      <SiteFooter />
      <RadioPlayer radio={radio} />
    </>
  )
}
