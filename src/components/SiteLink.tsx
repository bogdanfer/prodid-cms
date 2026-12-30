import Link from 'next/link'
import type { ReactNode } from 'react'

import { isExternalHref, linkRel, linkTarget } from '@/lib/links'

type SiteLinkProps = {
  href: string
  className?: string
  children: ReactNode
}

/** Internal paths use Next's router. External URLs stay normal anchors. */
export function SiteLink({ href, className, children }: SiteLinkProps) {
  if (isExternalHref(href) || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('#')) {
    return (
      <a className={className} href={href} rel={linkRel(href)} target={linkTarget(href)}>
        {children}
      </a>
    )
  }

  return (
    <Link className={className} href={href}>
      {children}
    </Link>
  )
}
