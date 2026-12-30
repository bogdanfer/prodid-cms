import type { Metadata } from 'next'

import type { Media, Project, SiteSetting } from '@/payload-types'

import { mediaAlt, mediaUrl } from './media'
import { siteName, siteUrl } from './site'

type ShareImage = number | Media | null | undefined

function absoluteAssetUrl(url: string): string {
  if (/^https?:\/\//i.test(url)) return url
  const origin = siteUrl()
  return `${origin}${url.startsWith('/') ? url : `/${url}`}`
}

export function buildProjectMetadata({
  project,
  settings,
}: {
  project: Project
  settings: SiteSetting | null
}): Metadata {
  const name = settings?.studioName?.trim() || siteName()
  const metaTitle = project.meta?.title?.trim()
  const title = metaTitle || project.title
  const description = project.meta?.description?.trim() || undefined
  const image = project.meta?.image
  const imageUrl = mediaUrl(image as ShareImage)
  const path = `/projects/${project.slug}`

  return {
    title: { absolute: title.toLowerCase().includes(name.toLowerCase()) ? title : `${title} — ${name}` },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      url: path,
      siteName: name,
      title,
      description,
      images: imageUrl
        ? [{ url: absoluteAssetUrl(imageUrl), alt: mediaAlt(image as ShareImage, title) }]
        : undefined,
    },
  }
}
