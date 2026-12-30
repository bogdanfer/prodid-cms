import type { Project } from '@/payload-types'

import { getPayloadClient } from './payload'

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'projects',
    depth: 2,
    draft: false,
    limit: 1,
    overrideAccess: false,
    where: {
      and: [{ _status: { equals: 'published' } }, { slug: { equals: slug } }],
    },
  })

  return result.docs[0] ?? null
}
