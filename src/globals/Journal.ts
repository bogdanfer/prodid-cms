import type { GlobalConfig } from 'payload'

import { pageSeoCollapsible } from '@/fields/seo'

export const Journal: GlobalConfig = {
  slug: 'journal',
  label: 'Journal',
  admin: {
    group: 'Pages',
    description: 'Journal is the Awards table. Rows live in the Awards collection with placement Journal.',
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'awardHeader', type: 'text', required: true },
    { name: 'festivalHeader', type: 'text', required: true },
    { name: 'yearHeader', type: 'text', required: true },
    pageSeoCollapsible,
  ],
}
