import type { GlobalConfig } from 'payload'

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Footer',
  admin: {
    group: 'Settings',
    description: 'Footer labels. Address, email, and social icons come from Contact.',
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'backToTopLabel', type: 'text', required: true },
    { name: 'privacyLabel', type: 'text', required: true },
    { name: 'privacyTitle', type: 'text' },
    { name: 'cookiesLabel', type: 'text', required: true },
    { name: 'cookiesTitle', type: 'text' },
    { name: 'contactLabel', type: 'text', required: true },
    { name: 'contactHref', type: 'text', required: true },
    { name: 'copyright', type: 'text', required: true },
    { name: 'socialAriaLabel', type: 'text', required: true },
  ],
}
