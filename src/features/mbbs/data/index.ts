/**
 * MBBS Abroad countries — sourced VERBATIM from the production Laravel DB
 * `mbbsabroad_countries` table (rows with status=1).
 *
 * Long-form descriptions are loaded from descriptions.json — they're huge
 * HTML blobs (~30 KB each for Bangladesh / Uzbekistan / Kyrgyzstan / Iran)
 * that include nested Table-Of-Contents, h2/h3 subsections, tables, etc.
 *
 * TODO: Replace with → apiClient.get<Country[]>('/api/mbbs/countries')
 */

import descriptionsByDbId from './descriptions.json'

export interface Country {
  id: number
  name: string
  slug: string
  description: string
  picture: string | null
  thumbnail: string | null
  hero: string | null
  seo_title: string
  seo_description: string
}

const FALLBACK = '/images/innerbanner1.jpg'
const DESCS = descriptionsByDbId as Record<string, string>

/** Default empty-state description for countries whose DB row only has "." */
const PLACEHOLDER = '<p>Content coming soon.</p>'

export const COUNTRIES: Country[] = [
  {
    id: 10,
    name: 'MBBS In Bangladesh',
    slug: 'MBBS-In-Bangladesh',
    picture: '/images/innerbanner10.jpg',
    thumbnail: '/images/innerbanner10.jpg',
    hero: '/images/innerbanner10.jpg',
    seo_title: 'MBBS in Bangladesh: Admissions, Fees, Top Colleges',
    seo_description:
      'MBBS in Bangladesh — NMC approved colleges, English medium, affordable fees. Apply through Edu Plan Consultants.',
    description: DESCS['10'],
  },
  {
    id: 11,
    name: 'MBBS In Iran',
    slug: 'MBBS-In-Iran',
    picture: '/images/innerbanner11.jpg',
    thumbnail: '/images/innerbanner11.jpg',
    hero: '/images/innerbanner11.jpg',
    seo_title: 'MBBS in Iran: Top Universities & Admission Guide',
    seo_description: 'MBBS in Iran offers MCI-approved universities at affordable fees with English medium instruction.',
    description: DESCS['11'],
  },
  {
    id: 12,
    name: 'MBBS In China',
    slug: 'MBBS-In-China',
    picture: '/images/innerbanner12.jpg',
    thumbnail: '/images/innerbanner12.jpg',
    hero: '/images/innerbanner12.jpg',
    seo_title: 'MBBS in China: Top Medical Universities Admissions',
    seo_description: 'Study MBBS in China at top-ranked Chinese universities with WHO and NMC recognition.',
    description: DESCS['12'] ?? PLACEHOLDER,
  },
  {
    id: 13,
    name: 'MBBS In Kazakhstan',
    slug: 'MBBS-In-Kazakhstan',
    picture: '/images/innerbanner13.jpg',
    thumbnail: '/images/innerbanner13.jpg',
    hero: '/images/innerbanner13.jpg',
    seo_title: 'MBBS in Kazakhstan: Top Medical Universities',
    seo_description: 'MBBS in Kazakhstan offers world-class medical education at affordable fees.',
    description: DESCS['13'] ?? PLACEHOLDER,
  },
  {
    id: 14,
    name: 'MBBS In Kyrgyzstan',
    slug: 'MBBS-In-Kyrgyzstan',
    picture: '/images/innerbanner14.jpg',
    thumbnail: '/images/innerbanner14.jpg',
    hero: '/images/innerbanner14.jpg',
    seo_title: 'MBBS in Kyrgyzstan: Top Medical Universities',
    seo_description: 'Affordable MBBS in Kyrgyzstan with English-medium NMC approved medical universities.',
    description: DESCS['14'],
  },
  {
    id: 15,
    name: 'MBBS In Russia',
    slug: 'MBBS-In-Russia',
    picture: '/images/innerbanner15.jpg',
    thumbnail: '/images/innerbanner15.jpg',
    hero: '/images/innerbanner15.jpg',
    seo_title: 'MBBS in Russia: Admissions & Top Medical Universities',
    seo_description: 'MBBS in Russia at WHO & NMC recognised universities at affordable fees.',
    description: DESCS['15'] ?? PLACEHOLDER,
  },
  {
    id: 16,
    name: 'MBBS In Armenia',
    slug: 'MBBS-In-Armenia',
    picture: '/images/innerbanner16.jpg',
    thumbnail: '/images/innerbanner16.jpg',
    hero: '/images/innerbanner16.jpg',
    seo_title: 'MBBS in Armenia: Admission & Fee Guide',
    seo_description: 'MBBS in Armenia with low fees structure at top NMC approved medical universities.',
    description: PLACEHOLDER, // Production DB has only "." here
  },
  {
    id: 45,
    name: 'MBBS In Uzbekistan',
    slug: 'MBBS-In-Uzbekistan',
    picture: '/images/innerbanner17.jpg',
    thumbnail: '/images/innerbanner17.jpg',
    hero: '/images/innerbanner17.jpg',
    seo_title: 'MBBS in Uzbekistan: Top Choice for Global Students',
    seo_description: 'Affordable MBBS in Uzbekistan ₹2.2-5 lakhs/year at NMC approved universities.',
    description: DESCS['45'],
  },
  {
    id: 47,
    name: 'MBBS In Georgia',
    slug: 'MBBS-In-Georgia',
    picture: '/images/innerbanner18.jpg',
    thumbnail: FALLBACK,
    hero: FALLBACK,
    seo_title: 'MBBS in Georgia: Fees, Top Universities & Eligibility',
    seo_description: 'MBBS in Georgia at low fees structure with NMC approved medical universities.',
    description: PLACEHOLDER, // Production DB has only "." here
  },
  {
    id: 48,
    name: 'MBBS In Malaysia',
    slug: 'MBBS-In-Malaysia',
    picture: '/images/innerbanner19.jpg',
    thumbnail: FALLBACK,
    hero: FALLBACK,
    seo_title: 'MBBS in Malaysia Admission Guide',
    seo_description: 'Secure your MBBS seat in Malaysia - top medical universities, affordable fees & global recognition.',
    description: PLACEHOLDER, // Production DB has only "." here
  },
  {
    id: 51,
    name: 'MBBS In Tajikistan',
    slug: 'MBBS-In-Tajikistan',
    picture: '/images/innerbanner20.jpg',
    thumbnail: FALLBACK,
    hero: FALLBACK,
    seo_title: 'MBBS in Tajikistan Admissions Guide',
    seo_description: 'MBBS in Tajikistan with affordable fees at top NMC approved universities.',
    description: PLACEHOLDER, // Production DB has only "." here
  },
]

export function getCountryBySlug(slug: string): Country | undefined {
  const normalized = slug.toUpperCase()
  return COUNTRIES.find((c) => c.slug.toUpperCase() === normalized)
}
