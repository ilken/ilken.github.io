import type { HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLElement> {
  /** Lifts on hover; for cards that hold links. */
  interactive?: boolean
}

export function Card({ interactive = false, className = '', ...rest }: CardProps) {
  const motion = interactive
    ? 'group transition-transform duration-250 hover:-translate-y-0.5 focus-within:-translate-y-0.5'
    : ''
  return (
    <article
      className={`overflow-hidden rounded-2xl bg-cream-raised shadow-card ${motion} ${className}`}
      {...rest}
    />
  )
}
