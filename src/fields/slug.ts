import type { Field } from 'payload'

/** Turns a title into a URL segment. */
export function slugify(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/**
 * Sidebar slug that fills from `title` until an editor sets one.
 * The stored value is always normalized.
 */
export const slugField = (source = 'title'): Field => ({
  name: 'slug',
  type: 'text',
  required: true,
  unique: true,
  index: true,
  admin: {
    position: 'sidebar',
    description: 'URL segment. Generated from the title until you edit it.',
  },
  hooks: {
    beforeValidate: [
      ({ value, data, originalDoc }) => {
        const current = typeof value === 'string' ? value : ''
        if (current.trim()) return slugify(current)

        const sourceValue = data?.[source] ?? originalDoc?.[source]
        if (typeof sourceValue === 'string' && sourceValue.trim()) return slugify(sourceValue)
        return value
      },
    ],
  },
  validate: (value: unknown) => {
    if (typeof value !== 'string' || value.length === 0) return 'Enter a slug.'
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) {
      return 'Use lowercase letters, numbers, and single hyphens.'
    }
    return true
  },
})
