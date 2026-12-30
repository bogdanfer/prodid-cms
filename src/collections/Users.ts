import type { CollectionConfig } from 'payload'

/** Admin accounts. The first user is created from the empty admin screen. */
export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    useAsTitle: 'email',
    group: 'Admin',
  },
  fields: [{ name: 'name', type: 'text' }],
}
