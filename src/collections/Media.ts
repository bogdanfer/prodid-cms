import type { CollectionConfig } from 'payload'

/** Uploaded images. Stored in Cloudflare R2 through the Workers R2 adapter. */
export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    group: 'Content',
    description: 'Images used by Practice, Projects, and sharing.',
  },
  access: {
    read: () => true,
  },
  upload: {
    mimeTypes: ['image/*'],
    // Workers cannot run sharp, so crop, focal point, and image sizes stay off.
    crop: false,
    focalPoint: false,
    skipSafeFetch: true,
  },
  fields: [
    {
      name: 'alt',
      label: 'Alt text',
      type: 'text',
      required: true,
    },
    {
      name: 'caption',
      type: 'text',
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
    {
      name: 'sourceKey',
      type: 'text',
      unique: true,
      admin: {
        description: 'Stable seed key for an existing site image.',
        position: 'sidebar',
      },
    },
  ],
}
