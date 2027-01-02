export const PROFILE = {
  name: 'Ilken Bahcecioglu',
  headline: 'I build software, and the AI agents that ship it',
  intro:
    'I’m Ilken, a senior software engineer in London. I take products from first idea to running in production, and I lead a team of AI agents on a self-learning harness I built myself.',
  photoUrl: '/desk/me.webp',
  photoAlt: 'Ilken, in a cap and sunglasses, by the water in Venice',
  github: 'https://github.com/ilken',
  linkedin: 'https://www.linkedin.com/in/ilken',
} as const

/** The right-hand screen, printed as `ilken.json`. */
export const PROFILE_JSON: Record<string, string | string[]> = {
  name: 'Ilken Bahcecioglu',
  role: 'Senior software engineer',
  base: 'London',
  writes: ['TypeScript', 'React'],
  harness: 'self-learning',
  runs: ['Claude', 'Grok'],
  follows: ['City', 'Ferrari'],
  plays: ['chess', 'Dota 2'],
  music: 'Linkin Park',
}
