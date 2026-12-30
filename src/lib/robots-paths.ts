export const PROTECTED_DISALLOW_PATHS = ['/admin', '/api'] as const

export function normalizeRobotsPath(path: string): string | null {
  const trimmed = path.trim()
  if (!trimmed || trimmed.includes('://')) return null
  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`
}

export function mergeDisallowPaths(
  builtIn: readonly string[],
  cmsPaths: readonly string[],
): string[] {
  const seen = new Set<string>()
  const merged: string[] = []

  for (const raw of [...builtIn, ...cmsPaths]) {
    const path = normalizeRobotsPath(raw)
    if (!path || seen.has(path)) continue
    seen.add(path)
    merged.push(path)
  }

  return merged.sort((a, b) => a.localeCompare(b))
}
