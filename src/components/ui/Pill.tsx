import type { ReactNode } from 'react'

export type PillTone = 'chrome' | 'lime' | 'soft'

const TONES: Record<PillTone, string> = {
  chrome: 'bg-chrome text-lime font-semibold',
  lime: 'bg-lime text-lime-ink font-bold',
  soft: 'bg-cream-sunken text-ink-soft font-semibold',
}

export function Pill({ tone = 'soft', children }: { tone?: PillTone; children: ReactNode }) {
  return <span className={`rounded-full px-3 py-1 text-xs ${TONES[tone]}`}>{children}</span>
}
