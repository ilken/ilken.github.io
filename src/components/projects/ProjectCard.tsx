import { useCallback } from 'react'

import { Artwork } from '@/components/ui/Artwork'
import { Card } from '@/components/ui/Card'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { Pill } from '@/components/ui/Pill'
import type { ProjectEntry, ProjectLink } from '@/data/projects.constants'
import { trackEvent } from '@/lib/analytics'

export function ProjectCard({ project }: { project: ProjectEntry }) {
  const handleLinkClick = useCallback(
    (link: ProjectLink) => () => {
      trackEvent('project_link_click', {
        project_name: project.name,
        link_label: link.label,
        link_url: link.url,
      })
    },
    [project.name],
  )

  const liveUrl = project.links.find((link) => link.label === 'Live')?.url

  return (
    <Card interactive>
      {project.imageUrl ? (
        <div className="h-36 overflow-hidden">
          <img
            src={project.imageUrl}
            alt={`${project.name} screenshot`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-250 group-hover:scale-[1.03]"
          />
        </div>
      ) : (
        <Artwork icon={project.icon} gradientClass={project.accentClass} />
      )}
      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-bold text-ink">
            {liveUrl ? (
              <a
                href={liveUrl}
                target="_blank"
                rel="noreferrer"
                onClick={handleLinkClick({ label: 'Title', url: liveUrl })}
                className="underline-offset-4 transition-colors duration-150 hover:text-ember hover:underline"
              >
                {project.name}
              </a>
            ) : (
              project.name
            )}
          </h3>
          <Pill tone="chrome">{project.role}</Pill>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{project.tagline}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {project.links.map((link) => (
            <ExternalLink key={link.url} href={link.url} onClick={handleLinkClick(link)}>
              {link.label}
            </ExternalLink>
          ))}
        </div>
      </div>
    </Card>
  )
}
