import type { GlobalConfig } from 'payload'

import { pageSeoCollapsible } from '@/fields/seo'

export const Contact: GlobalConfig = {
  slug: 'contact',
  label: 'Contact',
  admin: {
    group: 'Settings',
    description: 'Shared address, email, maps link, and Contact page copy.',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'addressLines',
      type: 'array',
      fields: [{ name: 'line', type: 'text', required: true }],
    },
    { name: 'mapsHref', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    {
      name: 'footerEmail',
      type: 'text',
      required: true,
      admin: { description: 'Footer display text, including the trailing period from the footer frame.' },
    },
    { name: 'heading', type: 'text', required: true },
    { name: 'intro', type: 'textarea', required: true },
    { name: 'directionsLabel', type: 'text', required: true },
    { name: 'reachOutLabel', type: 'text', required: true },
    { name: 'followLabel', type: 'text', required: true },
    { name: 'studentsHeading', type: 'text', required: true },
    { name: 'studentsCopy', type: 'textarea', required: true },
    { name: 'socialAriaLabel', type: 'text', required: true },
    {
      name: 'social',
      type: 'array',
      fields: [
        {
          name: 'platform',
          type: 'select',
          required: true,
          options: [
            { label: 'Instagram', value: 'instagram' },
            { label: 'LinkedIn', value: 'linkedin' },
          ],
        },
        { name: 'ariaLabel', type: 'text', required: true },
        { name: 'url', type: 'text' },
        { name: 'footerMissingUrlTitle', type: 'text' },
        { name: 'contactMissingUrlTitle', type: 'text' },
      ],
    },
    pageSeoCollapsible,
  ],
}
