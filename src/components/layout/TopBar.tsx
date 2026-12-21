import { Link, useRouterState } from '@tanstack/react-router'
import { useCallback } from 'react'

import { GitHubIcon, LinkedInIcon } from '@/components/icons'
import { breadcrumbFor } from '@/components/layout/nav.constants'
import { NavMenu } from '@/components/layout/NavMenu'
import { PROFILE } from '@/data/profile.constants'
import { trackEvent } from '@/lib/analytics'

export function TopBar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const crumb = breadcrumbFor(pathname)

  const handleLogoClick = useCallback(() => {
    trackEvent('nav_click', { nav_label: 'Logo', nav_path: '/' })
  }, [])

  const handleGitHubClick = useCallback(() => {
    trackEvent('social_click', { platform: 'github' })
  }, [])

  const handleLinkedInClick = useCallback(() => {
    trackEvent('social_click', { platform: 'linkedin' })
  }, [])

  return (
    <header className="flex items-center justify-between gap-4 px-5 pt-6 pb-2 sm:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <NavMenu />
        <Link to="/" onClick={handleLogoClick} className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-lime" aria-hidden />
          <span className="text-lg font-bold tracking-tight text-ink">ilken</span>
          <span className="text-lg font-light text-ink-muted">.fm</span>
        </Link>
        <p className="ml-4 hidden truncate text-sm font-medium text-ink-muted md:block">
          {crumb.group && (
            <>
              {crumb.group}
              <span className="mx-2 text-ink-muted/60">›</span>
            </>
          )}
          <span className="font-semibold text-ink">{crumb.label}</span>
        </p>
      </div>

      <div className="flex items-center gap-3">
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          onClick={handleGitHubClick}
          className="text-ink-soft transition-colors duration-150 hover:text-ink"
        >
          <GitHubIcon className="size-5" />
        </a>
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          onClick={handleLinkedInClick}
          className="text-ink-soft transition-colors duration-150 hover:text-ink"
        >
          <LinkedInIcon className="size-5" />
        </a>
        <img
          src={PROFILE.avatarUrl}
          alt={PROFILE.name}
          className="size-9 rounded-full object-cover ring-2 ring-cream-sunken"
        />
      </div>
    </header>
  )
}
