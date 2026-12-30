const LOCAL_SITE_URL = 'http://localhost:3000'

export function siteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (!configured) return LOCAL_SITE_URL
  return configured.replace(/\/+$/, '')
}

export function siteName(): string {
  return process.env.SITE_NAME?.trim() || 'PRODID'
}

export const siteLanguage = 'en'
