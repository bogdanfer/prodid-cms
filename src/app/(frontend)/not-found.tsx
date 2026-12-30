import { SiteLink } from '@/components/SiteLink'

export default function NotFound() {
  return (
    <section className="cms-home">
      <h1>Page not found</h1>
      <p>
        <SiteLink href="/">Back</SiteLink>
      </p>
    </section>
  )
}
