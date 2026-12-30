import type { Metadata } from 'next'

import type { Project, SiteSetting } from '@/payload-types'

import { buildPageMetadata } from './page-metadata'

export function buildProjectMetadata({
  project,
  settings,
}: {
  project: Project
  settings: SiteSetting | null
}): Metadata {
  return buildPageMetadata({
    seo: project,
    fallbackTitle: project.title,
    path: `/projects/${project.slug}`,
    settings,
  })
}
