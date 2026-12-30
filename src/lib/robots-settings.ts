import type { MetadataRoute } from 'next'

import { getPayloadClient } from './payload'
import { mergeDisallowPaths, PROTECTED_DISALLOW_PATHS } from './robots-paths'
import { siteUrl } from './site'

function cmsDisallowPaths(
  settings: { disallowPaths?: { path?: string | null }[] | null } | null | undefined,
): string[] {
  return (settings?.disallowPaths ?? [])
    .map((row) => (typeof row?.path === 'string' ? row.path : ''))
    .filter(Boolean)
}

export async function buildRobotsMetadata(): Promise<MetadataRoute.Robots> {
  const origin = siteUrl()
  const noindexPaths: string[] = []
  let extraPaths: string[] = []

  try {
    const payload = await getPayloadClient()
    const [robots, practice, projectsPage, journal, contact, projects] = await Promise.all([
      payload.findGlobal({ slug: 'robots-settings', depth: 0 }),
      payload.findGlobal({ slug: 'practice', depth: 0 }),
      payload.findGlobal({ slug: 'projects-page', depth: 0 }),
      payload.findGlobal({ slug: 'journal', depth: 0 }),
      payload.findGlobal({ slug: 'contact', depth: 0 }),
      payload.find({
        collection: 'projects',
        depth: 0,
        draft: false,
        limit: 500,
        overrideAccess: false,
        pagination: false,
        where: { _status: { equals: 'published' } },
      }),
    ])

    extraPaths = cmsDisallowPaths(robots)
    if (practice.robotsIndex === false) noindexPaths.push('/$')
    if (projectsPage.robotsIndex === false) noindexPaths.push('/projects')
    if (journal.robotsIndex === false) noindexPaths.push('/journal')
    if (contact.robotsIndex === false) noindexPaths.push('/contact')
    for (const project of projects.docs) {
      if (project.robotsIndex === false && project.slug) {
        noindexPaths.push(`/projects/${project.slug}`)
      }
    }
  } catch (error) {
    console.error('Robots generation failed', error)
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: mergeDisallowPaths([...PROTECTED_DISALLOW_PATHS, ...noindexPaths], extraPaths),
      },
    ],
    sitemap: `${origin}/sitemap.xml`,
    host: origin,
  }
}
