export interface NavItem {
  to: string
  label: string
}

export interface NavGroup {
  /** Omitted for the top-level group that holds Home. */
  heading?: string
  items: NavItem[]
}

export const NAV_GROUPS: NavGroup[] = [
  { items: [{ to: '/', label: 'Home' }] },
  {
    heading: 'Career',
    items: [
      { to: '/experience', label: 'Experience' },
      { to: '/education', label: 'Education' },
    ],
  },
  {
    heading: 'Releases',
    items: [
      { to: '/projects', label: 'Projects' },
      { to: '/games', label: 'Games' },
      { to: '/design', label: 'Design system' },
    ],
  },
  {
    heading: 'Library',
    items: [
      { to: '/albums', label: 'Albums' },
      { to: '/songs', label: 'Songs' },
      { to: '/books', label: 'Books' },
      { to: '/hobbies', label: 'Hobbies' },
    ],
  },
]

export function breadcrumbFor(pathname: string): { group?: string; label: string } {
  for (const group of NAV_GROUPS) {
    const item = group.items.find((i) => i.to === pathname)
    if (item) return { group: group.heading, label: item.label }
  }
  return { label: 'Home' }
}
