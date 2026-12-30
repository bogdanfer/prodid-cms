/** Strings copied from the PRODid site inventory. Do not rewrite placeholders. */

export const LOREM =
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum."

export const STUDIO_NAME = 'PRODID'
export const STUDIO_SUBTITLE = 'LABORATOR DE ARHITECTURA'
export const DOCUMENT_TITLE = 'PRODID – Laborator de Arhitectura'

export const ADDRESS_LINES = [
  'Str. Dr. Mihail Obedenaru-Gheorghiade,',
  'nr. 3, București, Sector 5',
]

export const CONTACT_EMAIL = 'prodidbucuresti@gmail.com'
export const FOOTER_EMAIL = 'prodidbucuresti@gmail.com.'
export const COPYRIGHT = '© Prodid Laborator de Arhitectura 2026'

export const MAPS_HREF = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  ADDRESS_LINES.join(' '),
)}`

export const NAV_ITEMS = [
  { label: 'Practice', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Journal', href: '/journal' },
  { label: 'Contact', href: '/contact' },
]

export const PRACTICE_ACHIEVEMENTS = [
  {
    award: 'ARCHDAILY BUILDING OF THE YEAR',
    festival: 'ArchDaily',
    year: '2024',
  },
  {
    award: 'RIBA INTERNATIONAL PRIZE',
    festival: 'Royal Institute of British Architects (RIBA)',
    year: '1998',
  },
  {
    award: 'MIES VAN DER ROHE',
    festival: 'European Commission & Fundació Mies van der Rohe',
    year: '2020',
  },
  {
    award: 'GOLDEN LION FOR BEST PARTICIPANT',
    festival: 'La Biennale di Venezia',
    year: '2023',
  },
]

export const JOURNAL_AWARDS = [
  {
    award: 'ARCHDAILY BUILDING OF THE YEAR',
    festival: 'ArchDaily',
    year: '2024',
  },
  {
    award: 'RIBA INTERNATIONAL PRIZE',
    festival: 'Royal Institute of British Architects (RIBA)',
    year: '1998',
  },
  {
    award: 'MIES VAN DER ROHE',
    festival: 'European Commission & Fundació Mies van der Rohe',
    year: '2020',
  },
  {
    award: 'GOLDEN LION FOR BEST PARTICIPANT',
    festival: 'La Biennale di Venezia',
    year: '2021',
  },
  {
    award: 'EUROPEAN PRIZE FOR URBAN PUBLIC SPACE',
    festival: 'Centre de Cultura Contemporània de Barcelona',
    year: '2019',
  },
  {
    award: 'JEAN TSCHUMI PRIZE',
    festival: 'UIA – International Union of Architects',
    year: '2017',
  },
  {
    award: 'WORLD ARCHITECTURE FESTIVAL AWARD',
    festival: 'World Architecture Festival',
    year: '2022',
  },
  {
    award: 'DEZEEN AWARDS',
    festival: 'Dezeen',
    year: '2023',
  },
]

export const VISTISOARA_PARAGRAPHS = [
  'This is a current work, two shingle houses placed in a forest landscape, near the Carpathian Mountains. In the thickness of the forest, the meadow is most valuable as a clear space, with light, sky, mountain views.',
  'Our answer is a reaction to the scale of the place, of the trees, of the empty meadows. A big volume was divided in two small ones and placed between the trees. The growth of the two volumes was organic and the decision to divide the whole in two volumes translated into a discrete site organization with no destructions of the place.',
  'This is a current work, two shingle houses placed in a forest landscape, near the Carpathian Mountains. In the thickness of the forest, the meadow is most valuable as a clear space, with light, sky, mountain views.',
  'Our answer is a reaction to the scale of the place, of the trees, of the empty meadows. A big volume was divided in two small ones and placed between the trees. The growth of the two volumes was organic and the decision to divide the whole in two volumes translated into a discrete site organization with no destructions of the place.',
]

export const GRID_ITEMS = [
  { sourceKey: 'grid-1', name: 'VIȘTIȘOARA', period: '2000-2013', status: 'completed' as const, placeholder: false },
  { sourceKey: 'grid-2', name: 'PROJECT NAME', period: '2000-2013', status: 'completed' as const, placeholder: true },
  { sourceKey: 'grid-3', name: 'PROJECT NAME', period: 'In Progress', status: 'in-progress' as const, placeholder: true },
  { sourceKey: 'grid-4', name: 'PROJECT NAME', period: 'In Progress', status: 'in-progress' as const, placeholder: true },
  { sourceKey: 'grid-5', name: 'PROJECT NAME', period: '2000-2013', status: 'completed' as const, placeholder: true },
  { sourceKey: 'grid-6', name: 'PROJECT NAME', period: '2000-2013', status: 'completed' as const, placeholder: true },
  { sourceKey: 'grid-7', name: 'PROJECT NAME', period: '2000-2013', status: 'completed' as const, placeholder: true },
  { sourceKey: 'grid-8', name: 'PROJECT NAME', period: '2000-2013', status: 'completed' as const, placeholder: true },
  { sourceKey: 'grid-9', name: 'PROJECT NAME', period: 'In Progress', status: 'in-progress' as const, placeholder: true },
  { sourceKey: 'grid-10', name: 'PROJECT NAME', period: 'In Progress', status: 'in-progress' as const, placeholder: true },
  { sourceKey: 'grid-11', name: 'VIȘTIȘOARA', period: '2000-2013', status: 'completed' as const, placeholder: false },
  { sourceKey: 'grid-12', name: 'PROJECT NAME', period: '2000-2013', status: 'completed' as const, placeholder: true },
]

export const LIST_ITEMS = [
  {
    sourceKey: 'list-1',
    name: 'VIȘTIȘOARA',
    projectType: 'Title Here',
    constructionPeriod: '2023-2025',
    placeholder: false,
  },
  {
    sourceKey: 'list-2',
    name: 'PROJECT NAME HERE',
    projectType: 'Title Here',
    constructionPeriod: '2023-2025',
    placeholder: true,
  },
  {
    sourceKey: 'list-3',
    name: 'PROJECT NAME',
    projectType: 'Title Here',
    constructionPeriod: '2023-2025',
    placeholder: true,
  },
  {
    sourceKey: 'list-4',
    name: 'PROJECT NAME HERE',
    projectType: 'Title Here',
    constructionPeriod: '2023-2025',
    placeholder: true,
  },
]

export const GALLERY = [
  {
    file: '01-site-plan.jpg',
    alt: 'Site plan of the forest plot with two houses',
    kind: 'drawing' as const,
    enlargeLabel: 'Enlarge site plan',
    lightboxTitle: 'Site plan',
  },
  {
    file: '02-aerial.jpg',
    alt: 'Aerial view of two conical houses in a forest, with mountains behind',
    kind: 'photo' as const,
  },
  {
    file: '03-valley.jpg',
    alt: 'Valley landscape with autumn forest and mountains',
    kind: 'photo' as const,
  },
  {
    file: '04-shingle-hand.jpg',
    alt: 'Hand resting on timber roof shingles',
    kind: 'photo' as const,
  },
  {
    file: '05-scaffold.jpg',
    alt: 'Scaffolded conical house among trees, with mountains behind',
    kind: 'photo' as const,
  },
  {
    file: '06a-section-transverse.png',
    alt: 'Transverse section drawing of the conical house',
    kind: 'drawing' as const,
  },
  {
    file: '06b-section.png',
    alt: 'Section drawing of the conical house',
    kind: 'drawing' as const,
  },
  {
    file: '06c-floor-plan.png',
    alt: 'Floor plan drawing of the house',
    kind: 'drawing' as const,
  },
  {
    file: '07-treeline.jpg',
    alt: 'Elevation drawing of the two houses among trees',
    kind: 'drawing' as const,
  },
  {
    file: '08-topdown.jpg',
    alt: 'Top-down view of the forest with two houses in a clearing',
    kind: 'photo' as const,
  },
  {
    file: '09-floorplan.png',
    alt: 'Rounded floor plan drawing of the house',
    kind: 'drawing' as const,
  },
  {
    file: '10a-circular-window.jpg',
    alt: 'Circular window in a timber wall',
    kind: 'photo' as const,
  },
  {
    file: '10b-roof-scaffold.jpg',
    alt: 'Top-down view of a scaffolded conical roof',
    kind: 'photo' as const,
  },
  {
    file: '10c-interior-ladder.jpg',
    alt: 'Timber roof interior with a ladder',
    kind: 'photo' as const,
  },
  {
    file: '11-interior-silhouette.jpg',
    alt: 'Roof interior looking up, with a silhouette at the round window',
    kind: 'photo' as const,
  },
  {
    file: '12-carpenters.jpg',
    alt: 'Two people standing in an unfinished timber roof frame',
    kind: 'photo' as const,
  },
  {
    file: '13-finished-house.jpg',
    alt: 'Finished conical house with a picnic table, bare tree, and fallen leaves',
    kind: 'photo' as const,
  },
]
