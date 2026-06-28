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
