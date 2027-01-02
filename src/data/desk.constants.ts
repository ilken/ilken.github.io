import type { HobbyId } from '@/data/hobbies.constants'
import type { SectionId } from '@/data/sections.constants'
import type { Box, Crop, SceneSize } from '@/lib/scene'

/** Boxes and crops are pixels in the renders, copied from the 3D source's `out/*.json`. */
export const DESK_SIZE: SceneSize = { width: 1440, height: 900 }
export const DESK_PHONE_SIZE: SceneSize = { width: 390, height: 420 }

export const INTRO_SCREEN: Box = [108.1, 64, 699.5, 397.6]
export const PROFILE_SCREEN: Box = [740.5, 64, 1331.9, 397.6]

export interface DeskItemEntry {
  id: string
  label: string
  /** The radio plays a preview; everything else opens a section. */
  target: SectionId | 'radio'
  hobby?: HobbyId
  box: Box
  crop: Crop
  phoneBox?: Box
}

export const DESK_ITEMS: DeskItemEntry[] = [
  {
    id: 'books',
    label: 'Books',
    target: 'off',
    hobby: 'books',
    box: [-18, 480, 255, 635],
    crop: [0, 424, 299, 241],
    phoneBox: [-3, 141, 156, 248],
  },
  {
    id: 'trophy',
    label: 'Education and chess trophy',
    target: 'career',
    box: [209, 461, 368, 626],
    crop: [173, 405, 239, 251],
    phoneBox: [129, 136, 223, 251],
  },
  {
    id: 'laptop',
    label: 'AI harness',
    target: 'harness',
    box: [311, 444, 602, 664],
    crop: [275, 388, 371, 306],
    phoneBox: [7, 174, 172, 313],
  },
  {
    id: 'speaker',
    label: 'Play In the End',
    target: 'radio',
    box: [595, 487, 873, 609],
    crop: [559, 431, 358, 208],
  },
  {
    id: 'mug',
    label: 'Manchester City',
    target: 'off',
    hobby: 'city',
    box: [899, 509, 1014, 620],
    crop: [863, 453, 195, 197],
    phoneBox: [199, 207, 277, 292],
  },
  {
    id: 'car',
    label: 'Formula 1',
    target: 'off',
    hobby: 'f1',
    box: [978, 530, 1276, 629],
    crop: [942, 474, 378, 185],
    phoneBox: [246, 255, 402, 319],
  },
  {
    id: 'knight',
    label: 'Chess',
    target: 'off',
    hobby: 'chess',
    box: [1181, 433, 1308, 616],
    crop: [1145, 377, 207, 269],
    phoneBox: [235, 127, 310, 256],
  },
  {
    id: 'card',
    label: 'The first 151',
    target: 'off',
    hobby: 'dex',
    box: [1283, 449, 1416, 609],
    crop: [1247, 393, 193, 246],
    phoneBox: [297, 136, 379, 247],
  },
  {
    id: 'keyboard',
    label: 'Projects',
    target: 'projects',
    box: [616, 610, 1000, 685],
    crop: [580, 554, 464, 161],
    phoneBox: [149, 311, 349, 358],
  },
  {
    id: 'mouse',
    label: 'Dota 2',
    target: 'off',
    hobby: 'dota',
    box: [1026, 609, 1111, 684],
    crop: [990, 553, 165, 161],
  },
  {
    id: 'catan',
    label: 'Catan',
    target: 'off',
    hobby: 'catan',
    box: [1191, 591, 1404, 695],
    crop: [1155, 535, 285, 190],
    phoneBox: [-15, 289, 122, 379],
  },
  {
    id: 'control',
    label: 'The setup',
    target: 'setup',
    box: [1090, 751, 1285, 772],
    crop: [1054, 695, 275, 107],
    phoneBox: [224, 391, 360, 406],
  },
]
