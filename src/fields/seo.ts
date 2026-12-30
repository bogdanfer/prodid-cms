import type { CheckboxField, Field } from 'payload'

/**
 * Shared page-level SEO fields, adapted from Rise Apart V2.
 * Kept flat so page globals can spread the same set.
 */
export const pageSeoFields: Field[] = [
  {
    name: 'seoTitle',
    label: 'SEO title',
    type: 'text',
    admin: {
      description:
        'Browser and search title, used as-is. Empty values fall back to the page title in code.',
    },
  },
  {
    name: 'seoDescription',
    label: 'SEO description',
    type: 'textarea',
    admin: {
      description: 'Meta description for search and social previews.',
    },
  },
  {
    name: 'canonicalUrl',
    label: 'Canonical URL',
    type: 'text',
    admin: {
      description:
        'Optional override. Use a full URL (https://…) or a site path (/projects). Leave blank to use this page’s own URL.',
    },
  },
  {
    name: 'robotsIndex',
    label: 'Allow search indexing',
    type: 'checkbox',
    defaultValue: true,
    admin: {
      description: 'When unchecked, the page emits noindex and is omitted from sitemap.xml.',
    },
  },
  {
    name: 'robotsFollow',
    label: 'Allow following links',
    type: 'checkbox',
    defaultValue: true,
    admin: {
      description: 'When unchecked, the page emits nofollow.',
    },
  },
  {
    name: 'ogImage',
    label: 'Social share image',
    type: 'upload',
    relationTo: 'media',
    admin: {
      description: 'Open Graph / Twitter image. Falls back to the site default when empty.',
    },
  },
]

export const pageSeoCollapsible: Field = {
  type: 'collapsible',
  label: 'SEO',
  admin: { initCollapsed: true },
  fields: pageSeoFields,
}

/**
 * Editors can drop a URL from sitemap.xml without unpublishing it.
 * robotsIndex=false always excludes the URL, regardless of this checkbox.
 */
export const includeInSitemapField = {
  name: 'includeInSitemap',
  label: 'Include in XML sitemap',
  type: 'checkbox',
  defaultValue: true,
  admin: {
    position: 'sidebar',
    description:
      'When unchecked, this URL is omitted from sitemap.xml. Ignored if “Allow search indexing” is off.',
  },
} satisfies CheckboxField

export const detailPageSeoFields: Field[] = [pageSeoCollapsible, includeInSitemapField]
