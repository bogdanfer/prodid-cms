import type { GlobalConfig } from 'payload'

export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Header',
  admin: {
    group: 'Settings',
    description: 'Brand link and mobile menu labels. Brand text comes from Site Settings.',
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'homeHref', type: 'text', required: true, defaultValue: '/' },
    { name: 'menuLabel', type: 'text', required: true },
    { name: 'closeLabel', type: 'text', required: true },
    { name: 'openMenuAriaLabel', type: 'text', required: true },
    { name: 'closeMenuAriaLabel', type: 'text', required: true },
  ],
}
