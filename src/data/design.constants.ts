export interface ColorToken {
  token: string
  role: string
  /** The surface this colour is read against, for the contrast check. */
  on?: string
}

export interface ColorGroup {
  name: string
  tokens: ColorToken[]
}

export const COLOR_GROUPS: ColorGroup[] = [
  {
    name: 'Chrome',
    tokens: [
      { token: 'chrome', role: 'Menu drawer, player bar' },
      { token: 'chrome-raised', role: 'Active pill, hover' },
      { token: 'chrome-text', role: 'Text on chrome', on: 'chrome' },
      { token: 'chrome-muted', role: 'Secondary text on chrome', on: 'chrome-raised' },
    ],
  },
  {
    name: 'Content',
    tokens: [
      { token: 'cream', role: 'Main surface' },
      { token: 'cream-raised', role: 'Cards, now playing' },
      { token: 'cream-sunken', role: 'Dividers, skeletons, soft pills' },
    ],
  },
  {
    name: 'Ink',
    tokens: [
      { token: 'ink', role: 'Headings, body', on: 'cream' },
      { token: 'ink-soft', role: 'Supporting text', on: 'cream-raised' },
      { token: 'ink-muted', role: 'Meta lines', on: 'cream-raised' },
    ],
  },
  {
    name: 'Accent',
    tokens: [
      { token: 'lime', role: 'Play, active, focus on chrome', on: 'chrome' },
      { token: 'lime-ink', role: 'Text on lime', on: 'lime' },
      { token: 'ember', role: 'Hero, links on hover, focus on cream', on: 'cream' },
      { token: 'ember-deep', role: 'Hero gradient end' },
    ],
  },
]

export const TYPE_SCALE = [
  { label: 'Hero', className: 'text-4xl font-extrabold tracking-tight', spec: '36–48px · 800' },
  { label: 'Section title', className: 'text-title font-bold tracking-tight', spec: '22px · 700' },
  { label: 'Card title', className: 'text-lg font-bold', spec: '18px · 700' },
  { label: 'Body', className: 'text-sm leading-relaxed', spec: '14px · 400 · 1.6' },
  {
    label: 'Meta',
    className: 'text-xs font-semibold uppercase tracking-[0.15em]',
    spec: '12px · 600 · caps',
  },
]

export const MOTION_TOKENS = [
  { name: 'Micro', value: '150ms', use: 'Hover, press, icon swaps' },
  { name: 'Standard', value: '250ms', use: 'Card lift, nav pill' },
  { name: 'Page', value: '400ms', use: 'Fade-up reveal, 80ms stagger' },
  { name: 'Easing', value: 'cubic-bezier(0.22, 1, 0.36, 1)', use: 'Every transition' },
]

export const RADII = [
  { name: 'Window', className: 'rounded-3xl', value: '24px' },
  { name: 'Card', className: 'rounded-2xl', value: '16px' },
  { name: 'Artwork', className: 'rounded-xl', value: '12px' },
  { name: 'Pill', className: 'rounded-full', value: 'full' },
]
