import type { MetadataRoute } from 'next'

import { buildRobotsMetadata } from '@/lib/robots-settings'

export const dynamic = 'force-dynamic'

export default async function robots(): Promise<MetadataRoute.Robots> {
  return buildRobotsMetadata()
}
