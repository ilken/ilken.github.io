import { useCallback } from 'react'

import { BUTTON_CLASS } from '@/components/ui/button.styles'
import { SectionTitle } from '@/components/ui/SectionTitle'
import {
  FEATURED_PROJECT,
  LARGE_PROJECTS,
  MEDIUM_PROJECTS,
  SMALL_PROJECTS,
} from '@/data/projects.constants'
import { trackEvent } from '@/lib/analytics'

import { ProjectCard } from './ProjectCard'
import { Section } from './Section'

function FeaturedProject() {
  const { name, tagline, url, imageUrl, imageAlt, action } = FEATURED_PROJECT

  const handleClick = useCallback(() => {
    trackEvent('project_link_click', { project_name: name, link_url: url })
  }, [name, url])

  return (
    <div className="mt-12 grid overflow-hidden rounded-[10px] bg-raised md:grid-cols-[1fr_1.16fr]">
      <div className="flex flex-col items-start justify-center gap-[18px] px-6 py-[30px] md:p-12">
        <h3 className="text-feature font-semibold">{name}</h3>
        <p className="max-w-[40ch] text-lg leading-relaxed text-soft">{tagline}</p>
        <a href={url} onClick={handleClick} className={BUTTON_CLASS}>
          {action}
        </a>
      </div>
      <img
        loading="lazy"
        src={imageUrl}
        alt={imageAlt}
        className="aspect-[1.6] size-full object-cover md:aspect-auto md:min-h-[420px]"
      />
    </div>
  )
}

export function ProjectsSection() {
  return (
    <Section id="projects">
      <div className="wrap">
        <SectionTitle>Projects</SectionTitle>
        <FeaturedProject />
        <div className="mt-10 grid gap-x-7 gap-y-10 md:grid-cols-2">
          {LARGE_PROJECTS.map((project) => (
            <ProjectCard key={project.name} project={project} size="large" />
          ))}
        </div>
        <div className="mt-10 grid gap-x-7 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {MEDIUM_PROJECTS.map((project) => (
            <ProjectCard key={project.name} project={project} size="medium" />
          ))}
        </div>
        <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-7 border-t border-line pt-10 lg:grid-cols-5">
          {SMALL_PROJECTS.map((project) => (
            <ProjectCard key={project.name} project={project} size="small" />
          ))}
        </div>
      </div>
    </Section>
  )
}
