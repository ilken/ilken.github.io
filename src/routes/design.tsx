import { createFileRoute, Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'

import { ColorSwatches } from '@/components/design/ColorSwatches'
import { ComponentGallery } from '@/components/design/ComponentGallery'
import { ShapeAndMotion, TypeScale } from '@/components/design/Foundations'
import { SectionTitle } from '@/components/ui/SectionTitle'

export const Route = createFileRoute('/design')({ component: DesignPage })

function GuideSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <SectionTitle>{title}</SectionTitle>
      <div className="mt-8">{children}</div>
    </section>
  )
}

function DesignPage() {
  return (
    <main className="wrap grid gap-20 py-16">
      <div>
        <Link to="/" className="text-sky underline decoration-1 underline-offset-[5px]">
          Back to the desk
        </Link>
        <h1 className="mt-8 text-title font-semibold">How this site is drawn</h1>
        <p className="mt-5 max-w-[56ch] text-muted">
          Colours are read from the live stylesheet and checked against WCAG as the page loads, so
          this page cannot drift from the real tokens.
        </p>
      </div>
      <GuideSection title="Colour">
        <ColorSwatches />
      </GuideSection>
      <GuideSection title="Type">
        <TypeScale />
      </GuideSection>
      <GuideSection title="Shape and motion">
        <ShapeAndMotion />
      </GuideSection>
      <GuideSection title="Components">
        <ComponentGallery />
      </GuideSection>
    </main>
  )
}
