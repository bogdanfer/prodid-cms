import { getPayload } from 'payload'
import config from '@payload-config'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

import {
  ADDRESS_LINES,
  CONTACT_EMAIL,
  COPYRIGHT,
  DOCUMENT_TITLE,
  FOOTER_EMAIL,
  GALLERY,
  GRID_ITEMS,
  JOURNAL_AWARDS,
  LIST_ITEMS,
  LOREM,
  MAPS_HREF,
  NAV_ITEMS,
  PRACTICE_ACHIEVEMENTS,
  STUDIO_NAME,
  STUDIO_SUBTITLE,
  VISTISOARA_PARAGRAPHS,
} from './content'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const assetsDir = path.resolve(dirname, 'assets')

const payload = await getPayload({ config })
const refresh = process.argv.includes('--refresh')
const existing = await payload.count({ collection: 'projects' })

type MediaKind = 'photo' | 'drawing'

async function upsertMedia(sourceKey: string, filePath: string, alt: string, kind: MediaKind, caption?: string) {
  const existingMedia = await payload.find({
    collection: 'media',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    where: { sourceKey: { equals: sourceKey } },
  })
  const data = { alt, caption, kind, sourceKey }
  const current = existingMedia.docs[0]
  if (current) {
    await payload.update({
      collection: 'media',
      id: current.id,
      data,
      overrideAccess: true,
    })
    return current.id
  }

  const buffer = fs.readFileSync(filePath)
  const ext = path.extname(filePath).toLowerCase()
  const mime = ext === '.png' ? 'image/png' : ext === '.svg' ? 'image/svg+xml' : 'image/jpeg'
  const created = await payload.create({
    collection: 'media',
    data,
    file: {
      data: buffer,
      mimetype: mime,
      name: path.basename(filePath),
      size: buffer.length,
    },
    overrideAccess: true,
  })
  return created.id
}

async function seedFavicon() {
  const faviconId = await upsertMedia(
    'site-favicon',
    path.join(assetsDir, 'favicon.svg'),
    'PRODID',
    'drawing',
  )
  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      studioName: STUDIO_NAME,
      studioSubtitle: STUDIO_SUBTITLE,
      documentTitle: DOCUMENT_TITLE,
      favicon: faviconId,
      siteName: STUDIO_NAME,
    },
    overrideAccess: true,
  })
  return faviconId
}

if (!refresh && existing.totalDocs > 0) {
  await seedFavicon()
  payload.logger.info('Seed skipped: projects already exist. Favicon was attached. Run with --refresh to rewrite the inventory content.')
  process.exit(0)
}

const faviconId = await upsertMedia(
  'site-favicon',
  path.join(assetsDir, 'favicon.svg'),
  'PRODID',
  'drawing',
)

const media = {
  hero: await upsertMedia(
    'practice-hero',
    path.join(assetsDir, 'practice/hero.jpg'),
    'Studio courtyard with timber elements, a spiral stair, and dense planting',
    'photo',
  ),
  founder: await upsertMedia(
    'practice-founder',
    path.join(assetsDir, 'practice/founder.jpg'),
    'Șerban Sturdza',
    'photo',
    'Șerban Sturdza',
  ),
  object1: await upsertMedia(
    'practice-object-1',
    path.join(assetsDir, 'practice/object-1.jpg'),
    'Obiect 1',
    'photo',
    'Obiect 1',
  ),
  object2: await upsertMedia(
    'practice-object-2',
    path.join(assetsDir, 'practice/object-2.jpg'),
    'Obiect 2',
    'photo',
    'Obiect 2',
  ),
  object3: await upsertMedia(
    'practice-object-3',
    path.join(assetsDir, 'practice/object-3.jpg'),
    'Obiect 3',
    'photo',
    'Obiect 3',
  ),
  vistisoaraThumb: await upsertMedia(
    'projects-vistisoara-thumb',
    path.join(assetsDir, 'projects/vistisoara.jpg'),
    'Timber conical structure with scaffolding, set among trees with mountains behind',
    'photo',
  ),
}

const galleryIds: number[] = []
for (const item of GALLERY) {
  galleryIds.push(
    await upsertMedia(
      `vistisoara-${item.file}`,
      path.join(assetsDir, 'projects/vistisoara', item.file),
      item.alt,
      item.kind,
    ),
  )
}

for (let index = 0; index < 8; index += 1) {
  const sourceKey = `member-${index + 1}`
  const data = {
    name: 'Name Surname',
    role: 'Function',
    order: index + 1,
    sourceKey,
  }
  const found = await payload.find({
    collection: 'team-members',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    where: { sourceKey: { equals: sourceKey } },
  })
  if (found.docs[0]) {
    await payload.update({
      collection: 'team-members',
      id: found.docs[0].id,
      data,
      overrideAccess: true,
    })
  } else {
    await payload.create({
      collection: 'team-members',
      data,
      overrideAccess: true,
    })
  }
}

async function replaceAwards(
  placement: 'practice' | 'journal',
  rows: { award: string; festival: string; year: string }[],
) {
  const current = await payload.find({
    collection: 'awards',
    depth: 0,
    limit: 100,
    overrideAccess: true,
    where: { placement: { equals: placement } },
  })
  for (const doc of current.docs) {
    await payload.delete({ collection: 'awards', id: doc.id, overrideAccess: true })
  }
  for (const [index, row] of rows.entries()) {
    await payload.create({
      collection: 'awards',
      data: { ...row, placement, order: index + 1 },
      overrideAccess: true,
    })
  }
}

await replaceAwards('practice', PRACTICE_ACHIEVEMENTS)
await replaceAwards('journal', JOURNAL_AWARDS)

const projectData = {
  title: 'VIȘTIȘOARA',
  slug: 'vistisoara',
  status: 'completed' as const,
  thumbnail: media.vistisoaraThumb,
  backLabel: 'Back to Projects',
  hideDetailsLabel: 'Hide details',
  showDetailsLabel: 'Show details',
  paragraphs: VISTISOARA_PARAGRAPHS.map((text) => ({ text })),
  details: [
    { label: 'Client', value: 'Title Here' },
    { label: 'Location', value: 'Viștișoara, jud. Brașov' },
    { label: 'Project type', value: 'Title Here' },
    { label: 'Construction period', value: '2023-2025' },
    { label: 'Built surface', value: '__mp' },
    { label: 'Status', value: 'Completed' },
  ],
  creditsLabel: 'Credits',
  fisaLabel: 'Fisa proiect',
  closeLabel: 'Close',
  gallery: GALLERY.map((item, index) => ({
    image: galleryIds[index],
    kind: item.kind,
    enlargeLabel: item.enlargeLabel,
    lightboxTitle: item.lightboxTitle,
  })),
  morePhotosHeading: 'CURIOUS TO SEE MORE PHOTOS OF THIS PROJECT',
  morePhotosCount: 24,
  loadMoreLabel: 'Load More',
  creditsLine: 'Lorem ipsum',
  creditGroups: [{ count: 12 }, { count: 4 }],
  seoTitle: '',
  seoDescription: '',
  canonicalUrl: '',
  robotsIndex: true,
  robotsFollow: true,
  ogImage: null,
  includeInSitemap: true,
  _status: 'published' as const,
}

const existingProject = await payload.find({
  collection: 'projects',
  depth: 0,
  draft: true,
  limit: 1,
  overrideAccess: true,
  where: { slug: { equals: 'vistisoara' } },
})

let projectId: number
if (existingProject.docs[0]) {
  const updated = await payload.update({
    collection: 'projects',
    id: existingProject.docs[0].id,
    data: projectData,
    overrideAccess: true,
  })
  projectId = updated.id
} else {
  const created = await payload.create({
    collection: 'projects',
    data: projectData,
    overrideAccess: true,
  })
  projectId = created.id
}

await payload.updateGlobal({
  slug: 'site-settings',
  data: {
    studioName: STUDIO_NAME,
    studioSubtitle: STUDIO_SUBTITLE,
    documentTitle: DOCUMENT_TITLE,
    favicon: faviconId,
    siteName: STUDIO_NAME,
    description: '',
    ogImage: null,
  },
  overrideAccess: true,
})

await payload.updateGlobal({
  slug: 'header',
  data: {
    homeHref: '/',
    menuLabel: 'Menu',
    closeLabel: 'Close',
    openMenuAriaLabel: 'Open menu',
    closeMenuAriaLabel: 'Close menu',
  },
  overrideAccess: true,
})

await payload.updateGlobal({
  slug: 'navigation',
  data: {
    ariaLabel: 'Primary',
    items: NAV_ITEMS,
  },
  overrideAccess: true,
})

await payload.updateGlobal({
  slug: 'contact',
  data: {
    addressLines: ADDRESS_LINES.map((line) => ({ line })),
    mapsHref: MAPS_HREF,
    email: CONTACT_EMAIL,
    footerEmail: FOOTER_EMAIL,
    heading: 'Contact',
    intro: LOREM,
    directionsLabel: 'Directions',
    reachOutLabel: 'Reach out at',
    followLabel: 'Follow us on',
    studentsHeading: 'Students in Practice',
    studentsCopy:
      "If you are a student in search for a place to practice, feel free to reach us. We're offering lorem ipsum",
    socialAriaLabel: 'Social profiles',
    social: [
      {
        platform: 'instagram',
        ariaLabel: 'Instagram',
        footerMissingUrlTitle: 'Instagram profile URL was not in the footer frame',
        contactMissingUrlTitle: 'Instagram profile URL was not in the Contact frame',
      },
      {
        platform: 'linkedin',
        ariaLabel: 'LinkedIn',
        footerMissingUrlTitle: 'LinkedIn profile URL was not in the footer frame',
        contactMissingUrlTitle: 'LinkedIn profile URL was not in the Contact frame',
      },
    ],
  },
  overrideAccess: true,
})

await payload.updateGlobal({
  slug: 'footer',
  data: {
    backToTopLabel: 'Back to top',
    privacyLabel: 'Privacy',
    privacyTitle: 'Privacy destination was not in the footer frame',
    cookiesLabel: 'Cookies',
    cookiesTitle: 'Cookies destination was not in the footer frame',
    contactLabel: 'Contact',
    contactHref: '/contact',
    copyright: COPYRIGHT,
    socialAriaLabel: 'Social profiles',
  },
  overrideAccess: true,
})

await payload.updateGlobal({
  slug: 'practice',
  data: {
    aboutHeading: 'About',
    aboutBody: LOREM,
    heroImage: media.hero,
    founderImage: media.founder,
    founderName: 'Șerban Sturdza',
    founderBodyOne: LOREM,
    founderBodyTwo: LOREM,
    objects: [
      { caption: 'Obiect 1', image: media.object1 },
      { caption: 'Obiect 2', image: media.object2 },
      { caption: 'Obiect 3', image: media.object3 },
    ],
    achievementsHeading: 'Selected Achievements',
    discoverAllLabel: 'Discover All',
    awardHeader: 'Award',
    festivalHeader: 'Festival',
    yearHeader: 'Year',
    philosophyHeading: 'Design Philosophy & Process',
    philosophyBody: LOREM,
    teamHeading: 'Current Team',
    collaboratorsHeading: 'Past Collaborators',
    collaborators: Array.from({ length: 90 }, () => ({ name: 'Name Surname' })),
    ctaHeading: 'CURIOUS TO START A CONVERSATION OR DISCOVER THE PROJECTS WE CAN SHAPE TOGETHER?',
    ctaLabel: "Let's Talk",
    ctaHref: '/contact',
    seoTitle: '',
    seoDescription: '',
    canonicalUrl: '',
    robotsIndex: true,
    robotsFollow: true,
    ogImage: null,
  },
  overrideAccess: true,
})

await payload.updateGlobal({
  slug: 'projects-page',
  data: {
    heading: 'PROJECTS',
    filtersAriaLabel: 'Project filters',
    filters: [
      { id: 'all', label: 'All' },
      { id: 'completed', label: 'Completed' },
      { id: 'in-progress', label: 'In Progress' },
    ],
    viewAriaLabel: 'Project view',
    gridViewLabel: 'Grid view',
    listViewLabel: 'List view',
    listNameHeader: 'Name',
    listTypeHeader: 'Project Type',
    listPeriodHeader: 'Construction Period',
    listImageHeader: 'Image',
    gridItems: GRID_ITEMS.map((item) => ({
      ...item,
      image: item.placeholder ? undefined : media.vistisoaraThumb,
      project: item.placeholder ? undefined : projectId,
    })),
    listItems: LIST_ITEMS.map((item) => ({
      ...item,
      image: item.placeholder ? undefined : media.vistisoaraThumb,
      project: item.placeholder ? undefined : projectId,
    })),
    seoTitle: '',
    seoDescription: '',
    canonicalUrl: '',
    robotsIndex: true,
    robotsFollow: true,
    ogImage: null,
  },
  overrideAccess: true,
})

await payload.updateGlobal({
  slug: 'journal',
  data: {
    heading: 'Awards',
    awardHeader: 'Award',
    festivalHeader: 'Festival',
    yearHeader: 'Year',
    seoTitle: '',
    seoDescription: '',
    canonicalUrl: '',
    robotsIndex: true,
    robotsFollow: true,
    ogImage: null,
  },
  overrideAccess: true,
})

await payload.updateGlobal({
  slug: 'contact',
  data: {
    seoTitle: '',
    seoDescription: '',
    canonicalUrl: '',
    robotsIndex: true,
    robotsFollow: true,
    ogImage: null,
  },
  overrideAccess: true,
})

await payload.updateGlobal({
  slug: 'robots-settings',
  data: {
    disallowPaths: [],
  },
  overrideAccess: true,
})

payload.logger.info('Seeded PRODid CMS content from the site inventory.')
process.exit(0)
