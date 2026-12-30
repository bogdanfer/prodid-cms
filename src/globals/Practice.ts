import type { GlobalConfig } from 'payload'

import { pageSeoCollapsible } from '@/fields/seo'

export const Practice: GlobalConfig = {
  slug: 'practice',
  label: 'Practice',
  admin: {
    group: 'Pages',
    description: 'Practice landing page sections. Team members and awards are separate collections.',
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'aboutHeading', type: 'text', required: true },
    { name: 'aboutBody', type: 'textarea', required: true },
    { name: 'heroImage', type: 'upload', relationTo: 'media' },
    { name: 'founderImage', type: 'upload', relationTo: 'media' },
    { name: 'founderName', type: 'text', required: true },
    { name: 'founderBodyOne', type: 'textarea', required: true },
    { name: 'founderBodyTwo', type: 'textarea', required: true },
    {
      name: 'objects',
      type: 'array',
      fields: [
        { name: 'caption', type: 'text', required: true },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
    { name: 'achievementsHeading', type: 'text', required: true },
    { name: 'discoverAllLabel', type: 'text', required: true },
    { name: 'awardHeader', type: 'text', required: true },
    { name: 'festivalHeader', type: 'text', required: true },
    { name: 'yearHeader', type: 'text', required: true },
    { name: 'philosophyHeading', type: 'text', required: true },
    { name: 'philosophyBody', type: 'textarea', required: true },
    { name: 'teamHeading', type: 'text', required: true },
    { name: 'collaboratorsHeading', type: 'text', required: true },
    {
      name: 'collaborators',
      type: 'array',
      fields: [{ name: 'name', type: 'text', required: true }],
    },
    { name: 'ctaHeading', type: 'text', required: true },
    { name: 'ctaLabel', type: 'text', required: true },
    { name: 'ctaHref', type: 'text', required: true },
    pageSeoCollapsible,
  ],
}
