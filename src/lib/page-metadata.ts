import type { Metadata } from 'next'

import type { Media, SiteSetting } from '@/payload-types'

import { mediaUrl } from './media'
import { siteName, siteUrl } from './site'

export type PageSeoInput = {
  seoTitle?: string | null
  seoDescription?: string | null
  canonicalUrl?: string | null
  robotsIndex?: boolean | null
  robotsFollow?: boolean | null
  ogImage?: number | Media | null
}

type BuildPageMetadataArgs = {
  seo?: PageSeoInput | null
  fallbackTitle: string
  fallbackDescription?: string | null
  path: string
  absoluteTitle?: boolean
  settings?: SiteSetting | null
}

function absoluteAssetUrl(url: string, origin: string): string {
  if (/^https?:\/\//i.test(url)) return url
  return `${origin}${url.startsWith('/') ? url : `/${url}`}`
}

export function resolveCanonicalPath(
  override: string | null | undefined,
  fallbackPath: string,
): string {
  const raw = typeof override === 'string' ? override.trim() : ''
  if (!raw) return fallbackPath

  if (raw.startsWith('http://') || raw.startsWith('https://')) {
    try {
      const url = new URL(raw)
      return `${url.pathname}${url.search}` || '/'
    } catch {
      return fallbackPath
    }
  }

  if (raw.startsWith('//') || raw.includes('://') || /\s/.test(raw)) return fallbackPath

  if (raw.startsWith('/')) return raw
  if (/^[\w./~-]+$/.test(raw)) return `/${raw}`
  return fallbackPath
}

export function socialTitle(title: string, name: string): string {
  const trimmed = name.trim()
  if (!trimmed) return title
  const suffix = ` — ${trimmed}`
  if (title.includes(suffix) || title.includes(trimmed)) return title
  return `${title}${suffix}`
}

export function absolutePageUrl(path: string, origin = siteUrl()): string {
  return `${origin}${path === '/' ? '' : path}`
}

export function publicSiteName(settings?: SiteSetting | null): string {
  return settings?.siteName?.trim() || settings?.studioName?.trim() || siteName()
}

export function buildPageMetadata({
  seo,
  fallbackTitle,
  fallbackDescription,
  path,
  absoluteTitle = false,
  settings,
}: BuildPageMetadataArgs): Metadata {
  const origin = siteUrl()
  const name = publicSiteName(settings)
  const cmsTitle = seo?.seoTitle?.trim() ?? ''
  const titleText = cmsTitle || fallbackTitle.trim() || name
  const description =
    seo?.seoDescription?.trim() ||
    fallbackDescription?.trim() ||
    settings?.description?.trim() ||
    undefined
  const canonicalPath = resolveCanonicalPath(seo?.canonicalUrl, path)
  const pageUrl = absolutePageUrl(canonicalPath, origin)
  const index = seo ? seo.robotsIndex !== false : true
  const follow = seo ? seo.robotsFollow !== false : true
  const shareTitle = socialTitle(titleText, name)
  const pageImage = mediaUrl(seo?.ogImage)
  const defaultImage = mediaUrl(settings?.ogImage)
  const ogImageUrl = pageImage
    ? absoluteAssetUrl(pageImage, origin)
    : defaultImage
      ? absoluteAssetUrl(defaultImage, origin)
      : undefined

  return {
    title: absoluteTitle || cmsTitle ? { absolute: titleText } : titleText,
    description,
    alternates: { canonical: canonicalPath === '/' ? pageUrl : canonicalPath },
    robots: {
      index,
      follow,
      googleBot: { index, follow, 'max-image-preview': 'large' },
    },
    openGraph: {
      title: shareTitle,
      description,
      url: pageUrl,
      type: 'website',
      siteName: name,
      ...(ogImageUrl ? { images: [{ url: ogImageUrl }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: shareTitle,
      description,
      ...(ogImageUrl ? { images: [ogImageUrl] } : {}),
    },
  }
}

export function shouldIncludeInSitemap(doc: {
  includeInSitemap?: boolean | null
  robotsIndex?: boolean | null
}): boolean {
  if (doc.robotsIndex === false) return false
  if (doc.includeInSitemap === false) return false
  return true
}
