import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  admin: {
    group: 'Settings',
    description: 'Studio name, subtitle, and document title.',
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'studioName', type: 'text', required: true },
    { name: 'studioSubtitle', type: 'text', required: true },
    { name: 'documentTitle', type: 'text', required: true },
    {
      name: 'favicon',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}
