import type { Metadata } from 'next'
import React from 'react'

import { siteName, siteUrl } from '@/lib/site'

import './styles.css'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const name = siteName()
  return {
    metadataBase: new URL(siteUrl()),
    title: name,
    applicationName: name,
  }
}

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
