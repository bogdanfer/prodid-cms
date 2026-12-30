import type { Media } from '@/payload-types'

export function isMedia(value: unknown): value is Media {
  return value != null && typeof value === 'object' && 'url' in value
}

export function mediaUrl(value: number | Media | null | undefined): string | null {
  if (!isMedia(value) || !value.url) return null
  return value.url
}

export function mediaAlt(value: number | Media | null | undefined, fallback = ''): string {
  if (!isMedia(value)) return fallback
  return value.alt?.trim() || fallback
}
