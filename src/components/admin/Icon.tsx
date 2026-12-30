import { siteName } from '@/lib/site'

/** Small mark used in the admin nav. */
export const Icon = () => {
  const letter = siteName().trim().charAt(0).toUpperCase() || 'P'
  return <span className="admin-icon">{letter}</span>
}
