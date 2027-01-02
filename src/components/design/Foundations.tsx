import { MOTION_TOKENS, RADII, TYPE_SCALE } from '@/data/design.constants'

export function TypeScale() {
  return (
    <ul className="divide-y divide-line">
      {TYPE_SCALE.map((step) => (
        <li key={step.label} className="flex flex-wrap items-baseline justify-between gap-2 py-3.5">
          <span className={step.className}>{step.label}</span>
          <span className="text-meta text-muted">{step.spec}</span>
        </li>
      ))}
    </ul>
  )
}

export function ShapeAndMotion() {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <ul className="flex flex-wrap gap-8">
        {RADII.map((radius) => (
          <li key={radius.name} className="flex items-center gap-3">
            <span className={`h-12 w-20 shrink-0 bg-raised ${radius.className}`} />
            <span>
              <span className="block font-semibold">{radius.name}</span>
              <span className="text-meta text-muted">{radius.value}</span>
            </span>
          </li>
        ))}
      </ul>
      <dl className="grid gap-2">
        {MOTION_TOKENS.map((token) => (
          <div key={token.name} className="flex flex-wrap justify-between gap-x-3">
            <dt className="font-semibold">{token.name}</dt>
            <dd className="text-meta text-muted">
              <code className="font-mono">{token.value}</code> · {token.use}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
