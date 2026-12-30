export function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href)
}

export function linkRel(href: string): string | undefined {
  return isExternalHref(href) ? 'noreferrer' : undefined
}

export function linkTarget(href: string): string | undefined {
  return isExternalHref(href) ? '_blank' : undefined
}
