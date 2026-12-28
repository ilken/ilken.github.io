import {
  BoltIcon,
  BombIcon,
  CarIcon,
  ChessRookIcon,
  FootballIcon,
  GlobeIcon,
  type IconComponent,
  IdIcon,
  MusicIcon,
  PaletteIcon,
  SteeringWheelIcon,
} from '@/components/icons'

export interface ProjectLink {
  label: string
  url: string
}

export interface ProjectEntry {
  name: string
  tagline: string
  role: string
  icon: IconComponent
  /** Gradient stops for the artwork when there is no screenshot. */
  accentClass: string
  /** Screenshot of the live app; falls back to the icon artwork when absent. */
  imageUrl?: string
  /** Games also appear on the /games tab. */
  category?: 'game'
  links: ProjectLink[]
}

export const PROJECTS: ProjectEntry[] = [
  {
    name: 'Mugsheet',
    tagline:
      'Turn your GTA 6 stats into a card for TikTok or Instagram. An unofficial fan project.',
    role: 'Creator',
    icon: IdIcon,
    accentClass: 'from-[#ff6a13] to-[#b43e00]',
    imageUrl: '/projects/mugsheet.jpg',
    links: [{ label: 'Live', url: 'https://mugsheet.pages.dev/' }],
  },
  {
    name: 'Beach Chess',
    tagline: 'A sandy first chess game — meet the pieces, collect shells and build a sandcastle.',
    role: 'Creator',
    icon: ChessRookIcon,
    accentClass: 'from-[#58c3ee] to-[#1597b5]',
    imageUrl: '/projects/beach-chess.jpg',
    category: 'game',
    links: [{ label: 'Live', url: '/beach-chess/' }],
  },
  {
    name: 'Small World Explorers',
    tagline:
      'Fly a little globe, meet animals with a story to tell — a narrated world game for kids.',
    role: 'Creator',
    icon: GlobeIcon,
    accentClass: 'from-[#1d7f97] to-[#0d3f5c]',
    imageUrl: '/projects/small-world-explorers.jpg',
    category: 'game',
    links: [{ label: 'Live', url: '/small-world-explorers/' }],
  },
  {
    name: 'Colour Rush',
    tagline: 'Spot the odd colour out before the timer runs out — a PixiJS arcade game.',
    role: 'Creator',
    icon: PaletteIcon,
    accentClass: 'from-[#14b8a6] to-[#0f3d3a]',
    imageUrl: '/projects/colour-rush.jpg',
    category: 'game',
    links: [
      { label: 'Live', url: '/GameOfColours/' },
      { label: 'GitHub', url: 'https://github.com/ilken/GameOfColours' },
    ],
  },
  {
    name: 'Minechester Reborn',
    tagline: 'Minesweeper made in Manchester — a 2014 Windows 8 game reborn as a modern web app.',
    role: 'Creator',
    icon: BombIcon,
    accentClass: 'from-[#7c3aed] to-[#2e1065]',
    imageUrl: '/projects/minechester-reborn.jpg',
    category: 'game',
    links: [
      { label: 'Live', url: '/minechester-reborn/' },
      { label: 'GitHub', url: 'https://github.com/ilken/minechester-reborn' },
    ],
  },
  {
    name: 'Boulevard Dex',
    tagline: 'Pokédex-style collection tracker for the Hot Wheels Boulevard premium line.',
    role: 'Creator',
    icon: CarIcon,
    accentClass: 'from-[#1b2233] to-[#0d1119]',
    imageUrl: '/projects/boulevard-dex.jpg',
    links: [
      { label: 'Live', url: '/boulevard-dex/' },
      { label: 'GitHub', url: 'https://github.com/ilken/boulevard-dex' },
    ],
  },
  {
    name: 'Songlio',
    tagline: 'A daily music guessing game — name the song from a short clip.',
    role: 'Co-creator',
    icon: MusicIcon,
    accentClass: 'from-ember to-ember-deep',
    imageUrl: '/projects/songlio.jpg',
    category: 'game',
    links: [
      { label: 'Live', url: 'https://songl.io' },
      { label: 'Product Hunt', url: 'https://www.producthunt.com/products/songlio' },
    ],
  },
  {
    name: 'WC26 Sweepstake',
    tagline: 'World Cup 2026 sweepstake draw — plain HTML/CSS/JS.',
    role: 'Creator',
    icon: FootballIcon,
    accentClass: 'from-[#1f6f50] to-[#123f2e]',
    imageUrl: '/projects/wc26-sweepstake.jpg',
    links: [
      { label: 'Live', url: '/wc26-sweepstake/' },
      { label: 'GitHub', url: 'https://github.com/ilken/wc26-sweepstake' },
    ],
  },
  {
    name: 'PLAI',
    tagline: 'Premier League AI score predictor with a live dashboard.',
    role: 'Creator',
    icon: BoltIcon,
    accentClass: 'from-[#3d2e6b] to-[#241a44]',
    imageUrl: '/projects/plai.jpg',
    links: [
      { label: 'Live', url: '/plai/' },
      { label: 'GitHub', url: 'https://github.com/ilken/plai' },
    ],
  },
  {
    name: 'F1 Calendar',
    tagline: 'Formula 1 race calendar with timezone support.',
    role: 'Creator',
    icon: SteeringWheelIcon,
    accentClass: 'from-[#8a1f1f] to-[#4d0f0f]',
    imageUrl: '/projects/f1-calendar.jpg',
    links: [
      { label: 'Live', url: '/f1-calendar/' },
      { label: 'GitHub', url: 'https://github.com/ilken/f1-calendar' },
    ],
  },
]

export const GAMES = PROJECTS.filter((project) => project.category === 'game')
