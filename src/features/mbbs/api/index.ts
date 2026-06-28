import { apiGet } from '@/services/api-client'
import { fixApiImageUrl } from '@/lib/fixApiImageUrl'
import { slugify } from '@/lib/slugify'
import type {
  AbroadCountry,
  CountryDetail,
  CountryPageData,
  UniversityDetail,
} from '../types'

interface RawCountry {
  id: number
  name: string
  picture: string | null
}

interface RawCountriesResponse {
  countries: RawCountry[]
}

interface RawCountryDetailItem {
  id: number
  name: string
  slug: string
  description: string
}

interface RawCountryDetailResponse {
  items: RawCountryDetailItem[]
}

export async function getMbbsAbroadCountries(): Promise<AbroadCountry[]> {
  const data = await apiGet<RawCountriesResponse>('countries/list')
  return (data.countries ?? []).map((c) => ({
    id: c.id,
    name: c.name,
    slug: slugify(c.name),
    picture: c.picture ? fixApiImageUrl(c.picture) : null,
  }))
}

export async function getCountryDetail(id: number): Promise<CountryDetail | null> {
  try {
    const data = await apiGet<RawCountryDetailResponse>(`country/view/${id}`)
    const item = data.items?.[0]
    if (!item) return null
    return { id: item.id, name: item.name, slug: item.slug, description: item.description }
  } catch {
    return null
  }
}

export async function getCountryPageData(slug: string): Promise<CountryPageData | null> {
  // Step 1: find the country ID and picture from the listing
  const countries = await getMbbsAbroadCountries()
  const country = countries.find((c) => c.slug === slug)
  if (!country) return null

  // Step 2: fetch the full content
  const detail = await getCountryDetail(country.id)
  if (!detail) return null

  return {
    id: detail.id,
    name: detail.name,
    slug: detail.slug,
    picture: country.picture,
    description: detail.description,
  }
}

// ── University detail ─────────────────────────────────────────────────────────

interface RawCountryUniversity {
  id: number | string
  title: string
}

/** Universities listed under a country (id + title; slug is derived). */
export async function getCountryUniversities(
  countryId: number,
): Promise<{ id: number; title: string; slug: string }[]> {
  const data = await apiGet<{ items: Array<{ universities?: RawCountryUniversity[] }> }>(
    `country/view/${countryId}`,
  )
  const unis = data.items?.[0]?.universities ?? []
  return unis.map((u) => ({
    id: Number(u.id),
    title: u.title,
    slug: slugify(u.title),
  }))
}

interface RawUniversityViewResponse {
  items: Array<{
    id: number
    name: string
    slug: string
    country_id: number | null
    description: string | null
    images?: { hero?: string | null; picture?: string | null }
    faqs?: Array<{ id: number; question: string; answer: string }>
  }>
  seo?: {
    seo_title?: string | null
    seo_description?: string | null
    seo_metakeyword?: string | null
    seo_og_image?: string | null
  }
  schema?: unknown
}

/** GET /university/view/{id} — full detail for one university. */
export async function getUniversityDetail(id: number): Promise<UniversityDetail | null> {
  try {
    const data = await apiGet<RawUniversityViewResponse>(`university/view/${id}`)
    const it = data.items?.[0]
    if (!it) return null
    return {
      id: it.id,
      name: it.name,
      slug: it.slug,
      countryId: it.country_id ?? null,
      description: it.description ?? '',
      hero: it.images?.hero ? fixApiImageUrl(it.images.hero) : null,
      picture: it.images?.picture ? fixApiImageUrl(it.images.picture) : null,
      faqs: (it.faqs ?? []).map((f) => ({ id: f.id, question: f.question, answer: f.answer })),
      seoTitle: data.seo?.seo_title ?? null,
      seoDescription: data.seo?.seo_description ?? null,
      seoKeywords: data.seo?.seo_metakeyword ?? null,
      seoOgImage: data.seo?.seo_og_image ? fixApiImageUrl(data.seo.seo_og_image) : null,
      schema:
        data.schema && typeof data.schema === 'object'
          ? (data.schema as Record<string, unknown>)
          : null,
    }
  } catch {
    return null
  }
}

interface RawHomeUniversity {
  id: number | string
  title: string
  country?: string
}

interface RawHomeUniversitiesResponse {
  featured_universities?: RawHomeUniversity[]
  countries?: Array<{ universities?: RawHomeUniversity[] }>
}

/**
 * Resolve a `/mbbs-in-{country}/{university}` slug pair to a university id.
 *
 * The `/university/view` endpoint is by id only, and there is no global
 * universities list, so we map slug → id from the same data the home page
 * links from (`/home-universities`, which covers every clickable card). If the
 * URL is reached directly for a university not on the home page, we fall back
 * to the country's own listing (`/country/view/{id}`).
 */
async function resolveUniversityId(
  countrySlug: string,
  universitySlug: string,
): Promise<number | null> {
  const fullCountrySlug = `mbbs-in-${countrySlug}`

  // Primary: home-universities (featured + per-country) — matches the home links.
  try {
    const home = await apiGet<RawHomeUniversitiesResponse>('/home-universities')
    const all: RawHomeUniversity[] = [
      ...(home.featured_universities ?? []),
      ...(home.countries ?? []).flatMap((c) => c.universities ?? []),
    ]
    const hit = all.find(
      (u) =>
        !!u.country &&
        slugify(u.country) === fullCountrySlug &&
        slugify(u.title) === universitySlug,
    )
    if (hit) return Number(hit.id)
  } catch {
    /* fall through to the country listing */
  }

  // Fallback: resolve the country, then match within its listing.
  try {
    const countries = await getMbbsAbroadCountries()
    const country = countries.find(
      (c) => c.slug === fullCountrySlug || c.slug === countrySlug,
    )
    if (country) {
      const unis = await getCountryUniversities(country.id)
      const match = unis.find((u) => u.slug === universitySlug)
      if (match) return match.id
    }
  } catch {
    /* no match */
  }

  return null
}

/** Resolve a `/mbbs-in-{country}/{university}` route to a university detail. */
export async function getUniversityPageData(
  countrySlug: string,
  universitySlug: string,
): Promise<UniversityDetail | null> {
  const id = await resolveUniversityId(countrySlug, universitySlug)
  if (id == null || Number.isNaN(id)) return null
  return getUniversityDetail(id)
}

/** GET /cms-css/university — raw scoped CSS (text/css) for the detail page. */
export async function getUniversityCss(): Promise<string> {
  const base = process.env.NEXT_PUBLIC_API_URL ?? 'https://api.epcsecure.in/api/v1'
  try {
    const res = await fetch(`${base}/cms-css/university`, { next: { revalidate: 3600 } })
    if (!res.ok) return ''
    return await res.text()
  } catch {
    return ''
  }
}
