import type { MetadataRoute } from 'next'

import { shouldIncludeInSitemap } from '@/lib/page-metadata'
import { getPayloadClient } from '@/lib/payload'
import { siteUrl } from '@/lib/site'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = siteUrl()
  const urls: MetadataRoute.Sitemap = []

  try {
    const payload = await getPayloadClient()
    const [practice, projectsPage, journal, contact] = await Promise.all([
      payload.findGlobal({ slug: 'practice', depth: 0 }),
      payload.findGlobal({ slug: 'projects-page', depth: 0 }),
      payload.findGlobal({ slug: 'journal', depth: 0 }),
      payload.findGlobal({ slug: 'contact', depth: 0 }),
    ])

    if (shouldIncludeInSitemap(practice)) {
      urls.push({
        url: origin,
        lastModified: practice.updatedAt ? new Date(practice.updatedAt) : new Date(),
      })
    }
    if (shouldIncludeInSitemap(projectsPage)) {
      urls.push({
        url: `${origin}/projects`,
        lastModified: projectsPage.updatedAt ? new Date(projectsPage.updatedAt) : new Date(),
      })
    }
    if (shouldIncludeInSitemap(journal)) {
      urls.push({
        url: `${origin}/journal`,
        lastModified: journal.updatedAt ? new Date(journal.updatedAt) : new Date(),
      })
    }
    if (shouldIncludeInSitemap(contact)) {
      urls.push({
        url: `${origin}/contact`,
        lastModified: contact.updatedAt ? new Date(contact.updatedAt) : new Date(),
      })
    }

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
      if (!project.slug || !shouldIncludeInSitemap(project)) continue
      urls.push({
        url: `${origin}/projects/${project.slug}`,
        lastModified: project.updatedAt ? new Date(project.updatedAt) : new Date(),
      })
    }
  } catch (error) {
    console.error('Sitemap generation failed', error)
    return [
      { url: origin },
      { url: `${origin}/projects` },
      { url: `${origin}/journal` },
      { url: `${origin}/contact` },
    ]
  }

  return urls
}
