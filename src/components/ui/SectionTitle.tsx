import type { ReactNode } from 'react'

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="text-title font-semibold text-balance">{children}</h2>
}
