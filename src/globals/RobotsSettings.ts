import type { GlobalConfig } from 'payload'

/**
 * Extra robots.txt disallow paths. /admin and /api are always blocked in code.
 */
export const RobotsSettings: GlobalConfig = {
  slug: 'robots-settings',
  label: 'Robots.txt',
  admin: {
    group: 'SEO',
    description: 'Extra robots.txt disallow paths. /admin and /api are always blocked.',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'disallowPaths',
      label: 'Additional disallow paths',
      type: 'array',
      admin: {
        description:
          'Extra paths crawlers should not access. Use a site path with a leading slash. Built-in rules always include /admin and /api.',
      },
      fields: [
        {
          name: 'path',
          label: 'Path',
          type: 'text',
          required: true,
          validate: (value: unknown) => {
            const raw = typeof value === 'string' ? value.trim() : ''
            if (!raw) return 'Path is required.'
            if (!raw.startsWith('/')) return 'Path must start with /.'
            if (raw.includes('://')) return 'Use a site path, not a full URL.'
            return true
          },
        },
      ],
    },
  ],
}
