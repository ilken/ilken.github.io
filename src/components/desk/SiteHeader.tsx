import { SocialLinks } from '@/components/ui/SocialLinks'
import { PROFILE } from '@/data/profile.constants'
import { SECTIONS } from '@/data/sections.constants'

export function SiteHeader() {
  return (
    <header className="site-header">
      <b className="text-item font-semibold">{PROFILE.name}</b>
      <nav aria-label="Main" className="flex items-center gap-[30px]">
        {SECTIONS.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className="py-2.5 text-base text-soft underline-offset-[5px] hover:text-white hover:underline max-lg:hidden"
          >
            {label}
          </a>
        ))}
        <SocialLinks />
      </nav>
    </header>
  )
}
