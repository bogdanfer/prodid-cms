import { siteName } from '@/lib/site'

/** Admin wordmark. The public site uses the text brand from Site Settings. */
export const Logo = () => {
  return <span className="admin-wordmark">{siteName()}</span>
}
