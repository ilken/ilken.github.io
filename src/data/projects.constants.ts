export interface ProjectEntry {
  name: string
  tagline: string
  url: string
  imageUrl: string
}

export const FEATURED_PROJECT = {
  name: 'Fireball',
  tagline:
    'Arcade football from above, ninety minutes in three. Play a quick match or run a whole league, free in the browser.',
  url: 'https://fireballgoals.com',
  imageUrl: '/projects/fireball.webp',
  imageAlt: 'The Fireball title screen: a football pitch seen from above',
  action: 'Play Fireball',
}

export const LARGE_PROJECTS: ProjectEntry[] = [
  {
    name: 'F1 Calendar',
    tagline: 'Every race in your timezone, with drivers, circuits and records.',
    url: '/f1-calendar/',
    imageUrl: '/projects/f1-calendar.webp',
  },
  {
    name: 'PLAI',
    tagline: 'Premier League scores, predicted by AI.',
    url: '/plai/',
    imageUrl: '/projects/plai.webp',
  },
]

export const MEDIUM_PROJECTS: ProjectEntry[] = [
  {
    name: 'Mugsheet',
    tagline: 'Turns your GTA 6 stats into a card worth posting. Unofficial.',
    url: 'https://mugsheet.pages.dev/',
    imageUrl: '/projects/mugsheet.webp',
  },
  {
    name: 'Boulevard Dex',
    tagline: 'Tracks a Hot Wheels Boulevard collection.',
    url: '/boulevard-dex/',
    imageUrl: '/projects/boulevard-dex.webp',
  },
  {
    name: 'Minechester Reborn',
    tagline: 'Minesweeper, made in Manchester.',
    url: '/minechester-reborn/',
    imageUrl: '/projects/minechester-reborn.webp',
  },
]

export const SMALL_PROJECTS: ProjectEntry[] = [
  {
    name: 'Colour Rush',
    tagline: 'Find the odd colour out before time does.',
    url: '/GameOfColours/',
    imageUrl: '/projects/colour-rush.webp',
  },
  {
    name: 'Songlio',
    tagline: 'Name the song from a short clip. Co-created.',
    // songl.io redirects to another company, so this stays on Product Hunt.
    url: 'https://www.producthunt.com/products/songlio',
    imageUrl: '/projects/songlio.webp',
  },
  {
    name: 'WC26 Sweepstake',
    tagline: 'Draws World Cup teams for your group.',
    url: '/wc26-sweepstake/',
    imageUrl: '/projects/wc26-sweepstake.webp',
  },
  {
    name: 'Beach Chess',
    tagline: 'A first chess game for children aged three and up.',
    url: '/beach-chess/',
    imageUrl: '/projects/beach-chess.webp',
  },
  {
    name: 'Small World Explorers',
    tagline: 'Fly a little globe and meet the animals who live on it.',
    url: '/small-world-explorers/',
    imageUrl: '/projects/small-world-explorers.webp',
  },
]
