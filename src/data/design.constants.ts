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
    name: 'Surfaces',
    tokens: [
      { token: 'page', role: 'Page, and the floor of every render' },
      { token: 'raised', role: 'Cards' },
      { token: 'line', role: 'Dividers' },
      { token: 'screen', role: 'Monitors, radio player, timeline tracks' },
    ],
  },
  {
    name: 'Text',
    tokens: [
      { token: 'ink', role: 'Headings, body', on: 'page' },
      { token: 'soft', role: 'Body on cards and screens', on: 'raised' },
      { token: 'muted', role: 'Supporting text', on: 'page' },
    ],
  },
  {
    name: 'Accent',
    tokens: [
      { token: 'sky', role: 'Buttons, focus, the current job', on: 'page' },
      { token: 'sky-bright', role: 'Button hover', on: 'sky-ink' },
      { token: 'sky-ink', role: 'Text on sky', on: 'sky' },
      { token: 'steel', role: 'Past jobs on the timeline' },
    ],
  },
  {
    name: 'Radio',
    tokens: [
      { token: 'amber', role: 'Song title', on: 'screen' },
      { token: 'amber-dim', role: 'Artist', on: 'screen' },
    ],
  },
]

export const TYPE_SCALE = [
  { label: 'Title', className: 'text-title font-semibold', spec: '34 to 52px · 600' },
  { label: 'Feature', className: 'text-feature font-semibold', spec: '38px · 600' },
  { label: 'Card', className: 'text-card font-semibold', spec: '22px · 600' },
  { label: 'Item', className: 'text-item font-semibold', spec: '18px · 600' },
  { label: 'Body', className: 'text-body', spec: '17px · 400' },
  { label: 'Meta', className: 'text-meta text-muted', spec: '15px · 400' },
  { label: 'Terminal', className: 'font-mono text-meta', spec: 'JetBrains Mono · 400' },
]

export const MOTION_TOKENS = [
  { name: 'Lift', value: '200ms', use: 'Desk items, labels, colour changes' },
  { name: 'Move', value: '300ms', use: 'Project images, the radio player' },
  { name: 'Easing', value: 'cubic-bezier(0.22, 1, 0.36, 1)', use: 'Anything that moves' },
]

export const RADII = [
  { name: 'Control', className: 'rounded-control', value: '6px' },
  { name: 'Panel', className: 'rounded-panel', value: '8px' },
]
