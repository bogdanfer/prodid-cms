const links = [
  { href: '/admin/globals/practice', label: 'Practice', text: 'Landing page sections.' },
  { href: '/admin/globals/projects-page', label: 'Projects page', text: 'Grid cards and list rows.' },
  { href: '/admin/collections/projects', label: 'Projects', text: 'Project detail pages.' },
  { href: '/admin/globals/journal', label: 'Journal', text: 'Awards table labels.' },
  { href: '/admin/collections/awards', label: 'Awards', text: 'Practice and Journal award rows.' },
  { href: '/admin/collections/team-members', label: 'Team members', text: 'Current Team accordion.' },
  { href: '/admin/globals/contact', label: 'Contact', text: 'Address, email, and Contact page copy.' },
  { href: '/admin/collections/media', label: 'Media', text: 'Images used across the site.' },
  { href: '/admin/globals/site-settings', label: 'Site settings', text: 'Studio name, favicon, and default SEO.' },
  { href: '/admin/globals/robots-settings', label: 'Robots.txt', text: 'Extra crawl disallow paths.' },
  { href: '/admin/globals/header', label: 'Header', text: 'Brand link and menu labels.' },
  { href: '/admin/globals/navigation', label: 'Navigation', text: 'Primary links.' },
  { href: '/admin/globals/footer', label: 'Footer', text: 'Footer labels and copyright.' },
]

export const BeforeDashboard = () => {
  return (
    <section className="cortado-intro">
      <p className="cortado-intro-kicker">PRODID</p>
      <h2>Content admin</h2>
      <ul>
        {links.map((item) => (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
            <span>{item.text}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
