import { apiGet } from '@/services/api-client'
import { fixApiImageUrl } from '@/lib/fixApiImageUrl'
import type { AbroadCountry, CountryDetail, CountryPageData } from '../types'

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

function nameToSlug(name: string): string {
  return name.replace(/\s+/g, '-').toLowerCase()
}

export async function getMbbsAbroadCountries(): Promise<AbroadCountry[]> {
  const data = await apiGet<RawCountriesResponse>('countries/list')
  return (data.countries ?? []).map((c) => ({
    id: c.id,
    name: c.name,
    slug: nameToSlug(c.name),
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
