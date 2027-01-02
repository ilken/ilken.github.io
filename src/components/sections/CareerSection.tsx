import { SectionTitle } from '@/components/ui/SectionTitle'
import {
  CAREER_START,
  EDUCATION,
  EXPERIENCE,
  type ExperienceEntry,
} from '@/data/experience.constants'

import { Section } from './Section'

const now = new Date()
const CAREER_END = now.getFullYear() + (now.getMonth() + 1) / 12

const share = (years: number) => `${(years / (CAREER_END - CAREER_START)) * 100}%`

function Job({ job }: { job: ExperienceEntry }) {
  const { company, title, from, to, years } = job
  return (
    <li className="grid grid-cols-[1fr_auto] items-center gap-2.5 border-t border-line py-[15px] md:grid-cols-[236px_1fr_108px] md:gap-[22px]">
      <div>
        <b className="block text-item font-semibold">{company}</b>
        <span className="text-meta text-muted">{title}</span>
      </div>
      <div
        aria-hidden
        className="relative h-2 rounded-xs bg-screen max-md:order-3 max-md:col-span-full"
      >
        <span
          className={`absolute inset-y-0 rounded-xs ${to ? 'bg-steel' : 'bg-sky'}`}
          style={{ left: share(from - CAREER_START), width: share((to ?? CAREER_END) - from) }}
        />
      </div>
      <span className="text-meta text-muted">{years}</span>
    </li>
  )
}

export function CareerSection() {
  return (
    <Section id="career">
      <div className="wrap">
        <SectionTitle>Career</SectionTitle>
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.9fr_1fr] lg:gap-[72px]">
          <ul>
            {EXPERIENCE.map((job) => (
              <Job key={job.company} job={job} />
            ))}
          </ul>
          <div className="max-lg:max-w-[460px]">
            <img
              loading="lazy"
              src={EDUCATION.imageUrl}
              alt={EDUCATION.imageAlt}
              className="aspect-[1.15] w-full rounded-panel object-cover object-[52%_40%] saturate-75"
            />
            <h3 className="mt-[18px] text-xl leading-[1.3] font-semibold">{EDUCATION.title}</h3>
            <p className="mt-1.5 text-muted">{EDUCATION.text}</p>
          </div>
        </div>
      </div>
    </Section>
  )
}
