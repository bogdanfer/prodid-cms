import { SiteLink } from '@/components/SiteLink'

export default function HomePage() {
  return (
    <main className="cms-home">
      <h1>PRODID</h1>
      <p>
        <SiteLink href="/admin">Admin</SiteLink>
      </p>
    </main>
  )
}
