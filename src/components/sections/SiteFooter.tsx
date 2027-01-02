import { BUTTON_CLASS } from '@/components/ui/button.styles'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { PROFILE } from '@/data/profile.constants'

export function SiteFooter() {
  return (
    <footer className="mt-32 border-t border-line pt-14 pb-16">
      <div className="wrap flex items-center justify-between gap-8 max-md:flex-col max-md:items-start">
        <SectionTitle>Let’s talk</SectionTitle>
        <div className="flex items-center gap-4">
          <a href={PROFILE.linkedin} className={BUTTON_CLASS}>
            Send me a message
          </a>
          <SocialLinks />
        </div>
      </div>
    </footer>
  )
}
