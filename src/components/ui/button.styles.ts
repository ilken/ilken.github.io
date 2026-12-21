export type ButtonVariant = 'primary' | 'secondary'

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-transform duration-150 hover:scale-[1.03] active:scale-95 disabled:pointer-events-none disabled:opacity-50'

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-lime text-lime-ink',
  secondary: 'bg-chrome text-chrome-text',
}

/** Shared by <Button> and links that should look like buttons. */
export function buttonClass(variant: ButtonVariant = 'primary', className = '') {
  return `${BASE} ${VARIANTS[variant]} ${className}`.trim()
}
