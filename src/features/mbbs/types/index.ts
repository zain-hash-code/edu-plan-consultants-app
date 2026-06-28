export interface AbroadCountry {
  id: number
  name: string
  slug: string
  picture: string | null
}

export interface CountryDetail {
  id: number
  name: string
  slug: string
  description: string
}

export interface CountryPageData {
  id: number
  name: string
  slug: string
  picture: string | null
  description: string
}

export interface UniversityFaq {
  id: number
  question: string
  answer: string
}

export interface UniversityDetail {
  id: number
  name: string
  slug: string
  countryId: number | null
  /** Body HTML (CKEditor content). */
  description: string
  /** Banner / page-header image (proxied), else null. */
  hero: string | null
  /** Featured image (proxied), else null. */
  picture: string | null
  faqs: UniversityFaq[]
  seoTitle: string | null
  seoDescription: string | null
  seoKeywords: string | null
  /** og:image (proxied). */
  seoOgImage: string | null
  /** JSON-LD schema, injected as-is. */
  schema: Record<string, unknown> | null
}
