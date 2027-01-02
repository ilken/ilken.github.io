import { useCallback } from 'react'

import type { ProjectEntry } from '@/data/projects.constants'
import { trackEvent } from '@/lib/analytics'

type CardSize = 'large' | 'medium' | 'small'

const IMAGE_CLASS: Record<CardSize, string> = {
  large: 'aspect-[1.714] object-top',
  medium: 'aspect-[1.6] object-left-top',
  small: 'aspect-[1.6] object-top',
}

interface ProjectCardProps {
  project: ProjectEntry
  size: CardSize
}

export function ProjectCard({ project, size }: ProjectCardProps) {
  const { name, tagline, url, imageUrl } = project
  const isSmall = size === 'small'

  const handleClick = useCallback(() => {
    trackEvent('project_link_click', { project_name: name, link_url: url })
  }, [name, url])

  return (
    <a href={url} onClick={handleClick} className="group block">
      <div className="overflow-hidden rounded-panel bg-black">
        <img
          loading="lazy"
          src={imageUrl}
          alt=""
          className={`w-full object-cover saturate-90 transition duration-300 ease-settle group-hover:scale-[1.02] group-hover:saturate-100 ${IMAGE_CLASS[size]}`}
        />
      </div>
      <h3
        className={`font-semibold decoration-1 underline-offset-[5px] group-hover:underline ${isSmall ? 'mt-3 text-item' : 'mt-4 text-card'}`}
      >
        {name}
      </h3>
      <p className={`mt-1 text-muted ${isSmall ? 'text-meta' : ''}`}>{tagline}</p>
    </a>
  )
}
