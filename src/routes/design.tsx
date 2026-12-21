import { createFileRoute } from '@tanstack/react-router'

import { ColorSwatches } from '@/components/design/ColorSwatches'
import { ComponentGallery } from '@/components/design/ComponentGallery'
import { ShapeAndMotion, TypeScale } from '@/components/design/Foundations'
import { SectionHeader } from '@/components/ui/SectionHeader'

export const Route = createFileRoute('/design')({ component: DesignPage })

function DesignPage() {
  return (
    <div className="stagger flex flex-col gap-12">
      <section>
        <SectionHeader title="Liner notes" />
        <p className="-mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
          The design system behind this site. Colours are read from the live stylesheet and checked
          against WCAG as the page loads, so this page cannot drift from the real tokens.
        </p>
      </section>
      <section>
        <SectionHeader title="Colour" />
        <ColorSwatches />
      </section>
      <section>
        <SectionHeader title="Type" />
        <TypeScale />
      </section>
      <section>
        <SectionHeader title="Shape and motion" />
        <ShapeAndMotion />
      </section>
      <section>
        <SectionHeader title="Components" />
        <ComponentGallery />
      </section>
    </div>
  )
}
