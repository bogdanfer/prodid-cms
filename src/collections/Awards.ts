import type { CollectionConfig } from 'payload'

export const Awards: CollectionConfig = {
  slug: 'awards',
  labels: { singular: 'Award', plural: 'Awards' },
  admin: {
    useAsTitle: 'award',
    group: 'Content',
    defaultColumns: ['award', 'festival', 'year', 'placement', 'order'],
    description:
      'Award rows for Practice Selected Achievements and the Journal Awards table. Years can differ between those lists.',
  },
  access: {
    read: () => true,
  },
  defaultSort: 'order',
  fields: [
    { name: 'award', type: 'text', required: true },
    { name: 'festival', type: 'text', required: true },
    { name: 'year', type: 'text', required: true },
    {
      name: 'placement',
      type: 'select',
      required: true,
      options: [
        { label: 'Practice', value: 'practice' },
        { label: 'Journal', value: 'journal' },
      ],
    },
    {
      name: 'href',
      type: 'text',
      admin: {
        description: 'Optional external URL. Journal rows stay unlinked until a destination is provided.',
      },
    },
    {
      name: 'order',
      type: 'number',
      required: true,
      admin: { position: 'sidebar' },
    },
  ],
}
