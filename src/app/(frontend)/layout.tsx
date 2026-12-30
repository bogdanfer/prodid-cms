import type { Metadata } from 'next'
import React from 'react'

import { getSiteSettings } from '@/lib/globals'
import { mediaUrl } from '@/lib/media'
import { publicSiteName } from '@/lib/page-metadata'
import { siteUrl } from '@/lib/site'

import './styles.css'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings().catch(() => null)
  const name = publicSiteName(settings)
  const description = settings?.description?.trim() || undefined
  const documentTitle = settings?.documentTitle?.trim() || name
  const favicon = mediaUrl(settings?.favicon) || '/favicon.svg'
  const ogImage = mediaUrl(settings?.ogImage)

  return {
    metadataBase: new URL(siteUrl()),
    title: {
      default: documentTitle,
      template: `%s — ${name}`,
    },
    description,
    applicationName: name,
    robots: { index: true, follow: true },
    icons: {
      icon: [{ url: favicon, type: favicon.endsWith('.svg') ? 'image/svg+xml' : undefined }],
    },
    openGraph: {
      type: 'website',
      url: siteUrl(),
      siteName: name,
      title: documentTitle,
      description,
      ...(ogImage ? { images: [{ url: ogImage }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: documentTitle,
      description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  }
}

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
