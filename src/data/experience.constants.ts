export interface ExperienceEntry {
  company: string
  title: string
  /** Decimal years, e.g. 2023.75 for October 2023. */
  from: number
  /** Left out for the current job. */
  to?: number
  years: string
}

export const CAREER_START = 2012

export const EXPERIENCE: ExperienceEntry[] = [
  {
    company: 'EQUALS',
    title: 'Senior Full Stack Engineer',
    from: 2023.75,
    years: '2023 to now',
  },
  {
    company: 'Fair.xyz',
    title: 'Senior Full Stack Engineer',
    from: 2022.66,
    to: 2026.25,
    years: '2022 to 2026',
  },
  {
    company: 'Encore Musicians',
    title: 'Full Stack, then Lead Developer',
    from: 2017.08,
    to: 2022.66,
    years: '2017 to 2022',
  },
  {
    company: 'Playtech',
    title: 'Front End Developer',
    from: 2015.83,
    to: 2017.12,
    years: '2015 to 2017',
  },
  {
    company: 'Firmstep',
    title: 'Software Engineer',
    from: 2014.58,
    to: 2015.87,
    years: '2014 to 2015',
  },
  {
    company: 'Web Applications UK',
    title: 'Software Engineer Intern',
    from: 2012.5,
    to: 2013.5,
    years: '2012 to 2013',
  },
]

export const EDUCATION = {
  title: 'First class in Software Engineering, University of Manchester',
  text: 'And the Chess Society’s Wahltuch Trophy, won in 2011 and again in 2012.',
  imageUrl: '/desk/wahltuch.webp',
  imageAlt: 'Ilken holding the Wahltuch Trophy',
}
