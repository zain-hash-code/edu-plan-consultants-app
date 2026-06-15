/**
 * Streams data — sourced from production DB `streams` table (rows where status=1).
 * Top 6 by id desc match what the Laravel header shows.
 *
 * TODO: Replace with → apiClient.get<Stream[]>('/api/streams')
 */

export interface Stream {
  id: number
  name: string
  slug: string
  subtext: string | null
  icon: string
  picture: string | null
  status: number
}

/** Path the Laravel storage layer serves: /storage/app/public/{path}. Since
 *  the icon files are large webp's stored in DB-only paths we don't have
 *  locally, we fall back to the matching stream icon in /vendor/themes. */
const FALLBACK_ICONS: Record<string, string> = {
  Medical:               '/vendor/themes/edu/img/icons/doctor.svg',
  Engineering:           '/vendor/themes/edu/img/icons/enginiring.svg',
  Arts:                  '/vendor/themes/edu/img/icons/idea-1.svg',
  Science:               '/vendor/themes/edu/img/icons/research%201.svg',
  Management:            '/vendor/themes/edu/img/icons/internet%201.svg',
  Commerce:              '/vendor/themes/edu/img/icons/web-analytics-1.svg',
  Education:             '/vendor/themes/edu/img/icons/training_2.svg',
  Design:                '/vendor/themes/edu/img/icons/idea-1.svg',
  Paramedical:           '/vendor/themes/edu/img/icons/pharmacy_1.svg',
  'Computer Applications':'/vendor/themes/edu/img/icons/computer.svg',
  'Hotel Management':    '/vendor/themes/edu/img/icons/internet%201.svg',
  Law:                   '/vendor/themes/edu/img/icons/law_1.svg',
  'Mass Communications': '/vendor/themes/edu/img/icons/mic-1.svg',
  Agriculture:           '/vendor/themes/edu/img/icons/worker-1.svg',
  Animation:             '/vendor/themes/edu/img/icons/idea-1.svg',
  Pharmacy:              '/vendor/themes/edu/img/icons/pharmacy_1.svg',
  'Veterinary Sciences': '/vendor/themes/edu/img/icons/doctor_1.svg',
  Aviation:              '/vendor/themes/edu/img/icons/aviation.svg',
  Dental:                '/vendor/themes/edu/img/icons/tooth.svg',
  Architecture:          '/vendor/themes/edu/img/icons/aerospace-1.svg',
  'Vocational Courses':  '/vendor/themes/edu/img/icons/speed-1.svg',
}

const FALLBACK_PIC = '/images/innerbanner1.jpg'

export const STREAMS: Stream[] = [
  { id: 26, name: 'Medical',                slug: 'medical',                 subtext: 'The medical stream involves healthcare professionals who diagnose, treat, and prevent diseases, striving to improve patient outcomes and contribute to the advancement of medical science.', icon: FALLBACK_ICONS['Medical'],                picture: FALLBACK_PIC, status: 1 },
  { id: 25, name: 'Engineering',            slug: 'engineering',             subtext: 'Shape your future. Get details on engineering programs, admission requirements, and how to apply. Start your journey here.', icon: FALLBACK_ICONS['Engineering'],            picture: FALLBACK_PIC, status: 1 },
  { id: 24, name: 'Arts',                   slug: 'arts',                    subtext: 'The arts stream encompasses a diverse range of creative disciplines, including visual arts, performing arts, literature, and more, allowing individuals to express ideas, emotions, and perspectives through various artistic mediums.', icon: FALLBACK_ICONS['Arts'],                   picture: FALLBACK_PIC, status: 1 },
  { id: 23, name: 'Science',                slug: 'science',                 subtext: 'Explore your future in science! Discover our programs, research opportunities, and start your application to launch a rewarding STEM career.', icon: FALLBACK_ICONS['Science'],                picture: FALLBACK_PIC, status: 1 },
  { id: 22, name: 'Management',             slug: 'management',              subtext: 'The management stream focuses on effectively organizing and leading individuals, teams, and organizations to achieve strategic goals, optimize resources, and drive successful outcomes in diverse industries and sectors.', icon: FALLBACK_ICONS['Management'],             picture: FALLBACK_PIC, status: 1 },
  { id: 21, name: 'Commerce',               slug: 'commerce',                subtext: 'The commerce stream encompasses the study of business and trade, including areas such as finance, marketing, accounting, and entrepreneurship, preparing individuals for careers in the corporate and economic sectors.', icon: FALLBACK_ICONS['Commerce'],               picture: FALLBACK_PIC, status: 1 },
  { id: 20, name: 'Education',              slug: 'education',               subtext: null, icon: FALLBACK_ICONS['Education'],              picture: FALLBACK_PIC, status: 1 },
  { id: 19, name: 'Design',                 slug: 'design',                  subtext: null, icon: FALLBACK_ICONS['Design'],                 picture: FALLBACK_PIC, status: 1 },
  { id: 18, name: 'Paramedical',            slug: 'paramedical',             subtext: null, icon: FALLBACK_ICONS['Paramedical'],            picture: FALLBACK_PIC, status: 1 },
  { id: 17, name: 'Computer Applications',  slug: 'computer-applications',   subtext: null, icon: FALLBACK_ICONS['Computer Applications'],  picture: FALLBACK_PIC, status: 1 },
  { id: 16, name: 'Hotel Management',       slug: 'hotel-management',        subtext: null, icon: FALLBACK_ICONS['Hotel Management'],       picture: FALLBACK_PIC, status: 1 },
  { id: 15, name: 'Law',                    slug: 'law',                     subtext: null, icon: FALLBACK_ICONS['Law'],                    picture: FALLBACK_PIC, status: 1 },
  { id: 14, name: 'Mass Communications',    slug: 'mass-communications',     subtext: null, icon: FALLBACK_ICONS['Mass Communications'],    picture: FALLBACK_PIC, status: 1 },
  { id: 13, name: 'Agriculture',            slug: 'agriculture',             subtext: null, icon: FALLBACK_ICONS['Agriculture'],            picture: FALLBACK_PIC, status: 1 },
  { id: 12, name: 'Animation',              slug: 'animation',               subtext: null, icon: FALLBACK_ICONS['Animation'],              picture: FALLBACK_PIC, status: 1 },
  { id: 11, name: 'Pharmacy',               slug: 'pharmacy',                subtext: null, icon: FALLBACK_ICONS['Pharmacy'],               picture: FALLBACK_PIC, status: 1 },
  { id: 10, name: 'Veterinary Sciences',    slug: 'veterinary-sciences',     subtext: null, icon: FALLBACK_ICONS['Veterinary Sciences'],    picture: FALLBACK_PIC, status: 1 },
  { id: 9,  name: 'Aviation',               slug: 'aviation',                subtext: null, icon: FALLBACK_ICONS['Aviation'],               picture: FALLBACK_PIC, status: 1 },
  { id: 8,  name: 'Dental',                 slug: 'dental',                  subtext: null, icon: FALLBACK_ICONS['Dental'],                 picture: FALLBACK_PIC, status: 1 },
  { id: 7,  name: 'Architecture',           slug: 'architecture',            subtext: null, icon: FALLBACK_ICONS['Architecture'],           picture: FALLBACK_PIC, status: 1 },
  { id: 6,  name: 'Vocational Courses',     slug: 'vocational-courses',      subtext: null, icon: FALLBACK_ICONS['Vocational Courses'],     picture: FALLBACK_PIC, status: 1 },
]

export function getStreamByName(nameOrSlug: string): Stream | undefined {
  const normalized = nameOrSlug.replace(/-/g, ' ').toLowerCase()
  return STREAMS.find(
    (s) => s.name.toLowerCase() === normalized || s.slug === nameOrSlug.toLowerCase(),
  )
}
