import type { MetadataRoute } from 'next'

import { getPayloadClient } from '@/lib/payload'
import { siteUrl } from '@/lib/site'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = siteUrl()
  const urls: MetadataRoute.Sitemap = [
    { url: origin },
    { url: `${origin}/projects` },
    { url: `${origin}/journal` },
    { url: `${origin}/contact` },
  ]

  try {
    const payload = await getPayloadClient()
    const projects = await payload.find({
      collection: 'projects',
      depth: 0,
      draft: false,
      limit: 500,
      overrideAccess: false,
      pagination: false,
      where: { _status: { equals: 'published' } },
    })
    for (const project of projects.docs) {
      if (project.slug) {
        urls.push({
          url: `${origin}/projects/${project.slug}`,
          lastModified: project.updatedAt ? new Date(project.updatedAt) : new Date(),
        })
      }
    }
  } catch (error) {
    console.error('Sitemap generation failed', error)
  }

  return urls
}
