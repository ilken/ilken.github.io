import { DetailList } from '@/components/ui/DetailList'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { HARNESS_LEAD, HARNESS_POINTS } from '@/data/harness.constants'

import { GearRing } from './GearRing'
import { Section } from './Section'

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
