import { useMemo } from 'react'

/** Reads `--color-<name>` from the live stylesheet, so the style guide can't drift from it. */
export function useColorTokens(names: string[]): Record<string, string> {
  const key = names.join('|')
  return useMemo(() => {
    const styles = getComputedStyle(document.documentElement)
    return Object.fromEntries(
      key.split('|').map((name) => [name, styles.getPropertyValue(`--color-${name}`).trim()]),
    )
  }, [key])
}
