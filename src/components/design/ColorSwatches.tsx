import { COLOR_GROUPS, type ColorToken } from '@/data/design.constants'
import { useColorTokens } from '@/hooks/use-color-tokens'
import { contrastRatio, wcagLevel } from '@/lib/contrast'

const ALL_TOKENS = COLOR_GROUPS.flatMap((group) => group.tokens.map((t) => t.token))
const HEX = /^#[0-9a-f]{6}$/i

function Swatch({ token, values }: { token: ColorToken; values: Record<string, string> }) {
  const value = values[token.token]
  const surface = token.on ? values[token.on] : undefined
  const ratio =
    surface && HEX.test(value) && HEX.test(surface) ? contrastRatio(value, surface) : null
  const level = ratio ? wcagLevel(ratio) : null

  return (
    <li className="flex items-center gap-3">
      <span
        className="size-12 shrink-0 rounded-xl shadow-card"
        style={{ backgroundColor: `var(--color-${token.token})` }}
      />
      <div className="min-w-0 text-sm">
        <p className="font-semibold text-ink">
          {token.token} <span className="font-normal text-ink-muted">{value}</span>
        </p>
        <p className="text-xs text-ink-muted">{token.role}</p>
        {ratio && (
          <p
            className={`text-xs font-semibold ${level === 'Fail' ? 'text-ember' : 'text-ink-soft'}`}
          >
            {ratio.toFixed(2)}:1 on {token.on} · {level}
          </p>
        )}
      </div>
    </li>
  )
}

export function ColorSwatches() {
  const values = useColorTokens(ALL_TOKENS)
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {COLOR_GROUPS.map((group) => (
        <div key={group.name}>
          <h3 className="mb-3 text-xs font-semibold tracking-[0.15em] text-ink-muted uppercase">
            {group.name}
          </h3>
          <ul className="flex flex-col gap-3">
            {group.tokens.map((token) => (
              <Swatch key={token.token} token={token} values={values} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
