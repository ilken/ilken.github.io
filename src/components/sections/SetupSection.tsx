import { DetailList } from '@/components/ui/DetailList'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { SETUP } from '@/data/setup.constants'

import { Section } from './Section'

export function SetupSection() {
  return (
    <Section id="setup">
      <div className="wrap grid items-center gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
        <img
          loading="lazy"
          src="/desk/setup.webp"
          width="760"
          height="640"
          alt="A black standing desk with two monitors and a chair"
          className="edge-fade w-full [--fade-x:9%] [--fade-y:8%]"
        />
        <div>
          <SectionTitle>The setup</SectionTitle>
          <div className="mt-7">
            <DetailList entries={SETUP} />
          </div>
        </div>
      </div>
    </Section>
  )
}
