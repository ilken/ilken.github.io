import type { IconComponent } from '@/components/icons'

interface ArtworkProps {
  icon: IconComponent
  /** Tailwind gradient stops, e.g. `from-ember to-ember-deep`. */
  gradientClass: string
  className?: string
}

/** Cover art for an entry without a screenshot: a gradient with one line icon. */
export function Artwork({ icon: Icon, gradientClass, className = 'h-36' }: ArtworkProps) {
  return (
    <div className={`grid place-items-center bg-gradient-to-br ${gradientClass} ${className}`}>
      <Icon className="size-14 text-cream/90" />
    </div>
  )
}
