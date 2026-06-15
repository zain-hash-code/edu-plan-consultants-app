/** Shared base types used across multiple features */

/** Maps to → general_settings table */
export interface GeneralSetting {
  id: number
  key: string
  default: string
}

/** Parsed from general_settings rows */
export interface SiteSettings {
  siteDescription: string
  logo: string
  footerLogo: string
  contact1: string
  contact2: string
  email1: string
  email2: string
  address: string
  mapEmbed: string
  facebookUrl: string
  instagramUrl: string
  linkedinUrl: string
  youtubeUrl: string
  whatsappUrl: string
  favicon: string
}

/** API paginated response wrapper */
export interface PaginatedResponse<T> {
  data: T[]
  current_page: number
  last_page: number
  per_page: number
  total: number
  from: number
  to: number
}

/** API standard response wrapper */
export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
}

/** Form submission response */
export interface FormSubmitResponse {
  success: boolean
  message: string
}
