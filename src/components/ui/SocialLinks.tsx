import { useCallback } from 'react'

import { GitHubIcon, LinkedInIcon } from '@/components/icons'
import { PROFILE } from '@/data/profile.constants'
import { trackEvent } from '@/lib/analytics'

const LINKS = [
  { platform: 'linkedin', label: 'Ilken on LinkedIn', url: PROFILE.linkedin, icon: LinkedInIcon },
  { platform: 'github', label: 'Ilken on GitHub', url: PROFILE.github, icon: GitHubIcon },
]

export function SocialLinks() {
  const handleClick = useCallback(
    (platform: string) => () => trackEvent('social_click', { platform }),
    [],
  )

  return (
    <span className="inline-flex gap-1">
      {LINKS.map(({ platform, label, url, icon: Icon }) => (
        <a
          key={platform}
          href={url}
          aria-label={label}
          onClick={handleClick(platform)}
          className="grid size-11 place-items-center rounded-control transition-colors duration-200 hover:bg-white/10"
        >
          <Icon className="size-[22px]" />
        </a>
      ))}
    </span>
  )
}
