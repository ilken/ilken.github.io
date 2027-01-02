import type { Box, Crop, SceneSize } from '@/lib/scene'

export const HOBBIES_SIZE: SceneSize = { width: 1280, height: 560 }
export const HOBBIES_PHONE_SIZE: SceneSize = { width: 390, height: 800 }

export type HobbyId = 'city' | 'f1' | 'chess' | 'dota' | 'dex' | 'catan' | 'books' | 'music'

export interface HobbyEntry {
  id: HobbyId
  name: string
  text: string
  link?: { label: string; url: string }
  box: Box
  crop: Crop
  phoneBox: Box
}

export const HOBBIES: HobbyEntry[] = [
  {
    id: 'city',
    name: 'Manchester City',
    text: '93:20. Nothing else needs saying. A City project is next on my list to build.',
    box: [197, 31, 474, 305],
    crop: [161, 0, 357, 335],
    phoneBox: [39, 84, 195, 264],
  },
  {
    id: 'f1',
    name: 'Formula 1',
    text: 'Ferrari, for better and for worse. I built a race calendar so I never miss lights out.',
    link: { label: 'Open F1 Calendar', url: '/f1-calendar/' },
    box: [443, 75, 713, 305],
    crop: [407, 19, 350, 316],
    phoneBox: [188, 111, 356, 264],
  },
  {
    id: 'chess',
    name: 'Chess',
    text: 'A soft spot for positional play, and a Wahltuch Trophy from two seasons running.',
    link: { label: 'Play Beach Chess', url: '/beach-chess/' },
    box: [696, -4, 961, 305],
    crop: [660, 0, 345, 335],
    phoneBox: [112, 149, 278, 361],
  },
  {
    id: 'dota',
    name: 'Dota 2',
    text: 'What the desktop PC is really for.',
    box: [917, 91, 1195, 305],
    crop: [881, 35, 358, 300],
    phoneBox: [26, 302, 195, 468],
  },
  {
    id: 'dex',
    name: 'Pokémon',
    text: 'Series one only. The first 151, and not one more.',
    box: [16, 129, 344, 458],
    crop: [0, 73, 388, 415],
    phoneBox: [195, 250, 370, 468],
  },
  {
    id: 'catan',
    name: 'Catan',
    text: 'My own island trading game, playable offline, is on the list to build.',
    box: [305, 204, 580, 458],
    crop: [269, 148, 355, 340],
    phoneBox: [105, 398, 285, 587],
  },
  {
    id: 'books',
    name: 'Books',
    text: 'My System, Fundamentals of Software Architecture, Deep Work and Atomic Habits.',
    box: [572, 172, 844, 458],
    crop: [536, 116, 352, 372],
    phoneBox: [2, 496, 195, 719],
  },
  {
    id: 'music',
    name: 'Music',
    text: 'Linkin Park, maNga and Duman.',
    box: [818, 178, 1115, 458],
    crop: [782, 122, 377, 366],
    phoneBox: [195, 499, 387, 719],
  },
]
