import type { CollectionConfig } from 'payload'

import { detailPageSeoFields } from '@/fields/seo'
import { slugField } from '@/fields/slug'

export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'slug', 'status', 'updatedAt', '_status'],
    description: 'Project detail pages. Listing cards and rows live on the Projects page global.',
  },
  access: {
    read: () => true,
  },
  versions: {
    drafts: {
      autosave: true,
    },
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField(),
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'completed',
      options: [
        { label: 'Completed', value: 'completed' },
        { label: 'In Progress', value: 'in-progress' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Detail',
          fields: [
            { name: 'backLabel', type: 'text' },
            { name: 'hideDetailsLabel', type: 'text' },
            { name: 'showDetailsLabel', type: 'text' },
            {
              name: 'paragraphs',
              type: 'array',
              labels: { singular: 'Paragraph', plural: 'Paragraphs' },
              fields: [{ name: 'text', type: 'textarea', required: true }],
            },
            {
              name: 'details',
              type: 'array',
              labels: { singular: 'Detail', plural: 'Details' },
              fields: [
                { name: 'label', type: 'text', required: true },
                { name: 'value', type: 'text', required: true },
              ],
            },
            { name: 'creditsLabel', type: 'text' },
            { name: 'fisaLabel', type: 'text' },
            { name: 'closeLabel', type: 'text' },
          ],
        },
        {
          label: 'Gallery',
          fields: [
            {
              name: 'gallery',
              type: 'array',
              labels: { singular: 'Item', plural: 'Items' },
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  required: true,
                },
                {
                  name: 'kind',
                  type: 'select',
                  defaultValue: 'photo',
                  options: [
                    { label: 'Photo', value: 'photo' },
                    { label: 'Drawing', value: 'drawing' },
                  ],
                },
                { name: 'enlargeLabel', type: 'text' },
                { name: 'lightboxTitle', type: 'text' },
              ],
            },
            { name: 'morePhotosHeading', type: 'text' },
            { name: 'morePhotosCount', type: 'number' },
            { name: 'loadMoreLabel', type: 'text' },
          ],
        },
        {
          label: 'Credits',
          fields: [
            { name: 'creditsLine', type: 'text' },
            {
              name: 'creditGroups',
              type: 'array',
              labels: { singular: 'Group', plural: 'Groups' },
              fields: [{ name: 'count', type: 'number', required: true }],
            },
          ],
        },
      ],
    },
    ...detailPageSeoFields,
  ],
}
