import type {
  Contact,
  Footer,
  Header,
  Journal,
  Navigation,
  Practice,
  ProjectsPage,
  RobotsSetting,
  SiteSetting,
} from '@/payload-types'

import { getPayloadClient } from './payload'

export async function getSiteSettings(): Promise<SiteSetting> {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'site-settings', depth: 1 })
}

export async function getHeader(): Promise<Header> {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'header', depth: 0 })
}

export async function getNavigation(): Promise<Navigation> {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'navigation', depth: 0 })
}

export async function getFooter(): Promise<Footer> {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'footer', depth: 0 })
}

export async function getContact(): Promise<Contact> {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'contact', depth: 0 })
}

export async function getPractice(): Promise<Practice> {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'practice', depth: 2 })
}

export async function getProjectsPage(): Promise<ProjectsPage> {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'projects-page', depth: 2 })
}

export async function getJournal(): Promise<Journal> {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'journal', depth: 0 })
}

export async function getRobotsSettings(): Promise<RobotsSetting> {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'robots-settings', depth: 0 })
}
