import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  admin: {
    group: 'Settings',
    description: 'Studio identity, document title, favicon, and default SEO values.',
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
    {
      name: 'siteName',
      label: 'Site name',
      type: 'text',
      required: true,
      admin: {
        description: 'Used in titles, Open Graph site name, and fallbacks.',
      },
    },
    {
      name: 'description',
      label: 'Default description',
      type: 'textarea',
      admin: {
        description: 'Default meta description. Leave empty when the site has no description.',
      },
    },
    {
      name: 'ogImage',
      label: 'Default social image',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Used when a page does not set its own social share image.',
      },
    },
  ],
}
