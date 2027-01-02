export type SectionId = 'harness' | 'projects' | 'career' | 'off' | 'setup'

export const SECTIONS: { id: SectionId; label: string }[] = [
  { id: 'harness', label: 'AI harness' },
  { id: 'projects', label: 'Projects' },
  { id: 'career', label: 'Career' },
  { id: 'off', label: 'Off the clock' },
  { id: 'setup', label: 'Setup' },
]

/** Pages of the previous site, and the section that replaced each. */
export const LEGACY_PAGES: Record<string, SectionId> = {
  projects: 'projects',
  games: 'projects',
  experience: 'career',
  education: 'career',
  hobbies: 'off',
  books: 'off',
  songs: 'off',
  albums: 'off',
}
