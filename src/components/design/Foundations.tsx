import { MOTION_TOKENS, RADII, TYPE_SCALE } from '@/data/design.constants'

export function TypeScale() {
  return (
    <ul className="flex flex-col divide-y divide-cream-sunken">
      {TYPE_SCALE.map((step) => (
        <li key={step.label} className="flex flex-wrap items-baseline justify-between gap-2 py-3">
          <span className={`text-ink ${step.className}`}>{step.label}</span>
          <span className="text-xs text-ink-muted">{step.spec}</span>
        </li>
      ))}
    </ul>
  )
}

export function ShapeAndMotion() {
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <ul className="grid grid-cols-2 gap-4">
        {RADII.map((radius) => (
          <li key={radius.name} className="flex items-center gap-3">
            <span className={`h-12 w-20 shrink-0 bg-chrome ${radius.className}`} />
            <span className="text-sm">
              <span className="block font-semibold text-ink">{radius.name}</span>
              <span className="text-xs text-ink-muted">{radius.value}</span>
            </span>
          </li>
        ))}
      </ul>
      <dl className="flex flex-col gap-2 text-sm">
        {MOTION_TOKENS.map((token) => (
          <div key={token.name} className="flex flex-wrap justify-between gap-x-3">
            <dt className="font-semibold text-ink">{token.name}</dt>
            <dd className="text-ink-soft">
              <code className="text-xs">{token.value}</code> · {token.use}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
