import type { GlobalConfig } from 'payload'

import { pageSeoCollapsible } from '@/fields/seo'

export const ProjectsPage: GlobalConfig = {
  slug: 'projects-page',
  label: 'Projects page',
  admin: {
    group: 'Pages',
    description: 'Projects listing labels, grid cards, and list rows. Grid and list fields are not the same.',
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'filtersAriaLabel', type: 'text', required: true },
    {
      name: 'filters',
      type: 'array',
      fields: [
        { name: 'id', type: 'text', required: true },
        { name: 'label', type: 'text', required: true },
      ],
    },
    { name: 'viewAriaLabel', type: 'text', required: true },
    { name: 'gridViewLabel', type: 'text', required: true },
    { name: 'listViewLabel', type: 'text', required: true },
    { name: 'listNameHeader', type: 'text', required: true },
    { name: 'listTypeHeader', type: 'text', required: true },
    { name: 'listPeriodHeader', type: 'text', required: true },
    { name: 'listImageHeader', type: 'text', required: true },
    {
      name: 'gridItems',
      type: 'array',
      fields: [
        { name: 'sourceKey', type: 'text', required: true },
        { name: 'name', type: 'text', required: true },
        { name: 'period', type: 'text', required: true },
        {
          name: 'status',
          type: 'select',
          required: true,
          options: [
            { label: 'Completed', value: 'completed' },
            { label: 'In Progress', value: 'in-progress' },
          ],
        },
        { name: 'placeholder', type: 'checkbox', defaultValue: false },
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'project', type: 'relationship', relationTo: 'projects' },
      ],
    },
    {
      name: 'listItems',
      type: 'array',
      fields: [
        { name: 'sourceKey', type: 'text', required: true },
        { name: 'name', type: 'text', required: true },
        { name: 'projectType', type: 'text', required: true },
        { name: 'constructionPeriod', type: 'text', required: true },
        { name: 'placeholder', type: 'checkbox', defaultValue: false },
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'project', type: 'relationship', relationTo: 'projects' },
      ],
    },
    pageSeoCollapsible,
  ],
}
