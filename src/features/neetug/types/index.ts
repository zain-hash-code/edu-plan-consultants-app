/**
 * NEET UG menu types.
 *
 * The NEET UG navbar dropdown nests: Year → State/Region → Category page.
 * This file covers the first level (years + their pages) from
 * GET /neet-ug-pages. States and category pages are added as their
 * endpoints are wired.
 */

/** The year a NEET UG page belongs to (the top dropdown level). */
export interface NeetUgYear {
  id: number
  /** e.g. "2026" */
  year: string
  /** e.g. "neet-ug-2026" */
  slug: string
  /** Relative path (derived from the API's `frontend_url`) — used as the menu link href. */
  frontend_url: string
}

/** A single NEET UG page — a sub-page under a year. */
export interface NeetUgPage {
  id: number
  year_id: number
  title: string
  slug: string
  /** Relative path (derived from the API's `frontend_url`) — used as the menu link href. */
  frontend_url: string
  year: NeetUgYear
}

/** A year with its pages grouped under it — the top dropdown level. */
export interface NeetUgYearGroup {
  year: NeetUgYear
  pages: NeetUgPage[]
}

/** A NEET UG state/region — the second dropdown level (under a year). */
export interface NeetUgState {
  year_id: number
  title: string
  slug: string
  /** Relative path (derived from the API's `frontend_url`) — used as the menu link href. */
  frontend_url: string
  /** true = special region (AFMC, AIIMS, All India Quota, …); false = normal state/UT. */
  is_special_region: boolean
}

/** A NEET UG category content page — the deepest dropdown level (under a state). */
export interface NeetUgCategoryPage {
  id: number
  year_id: number
  state_id: number
  title: string
  slug: string
  /** Machine key, e.g. "cut_off", "hospital_details". */
  category_type: string
  /** Human label shown in the menu, e.g. "Cut Off", "Hospital Details". */
  category_label: string
  /** Relative path (derived from the API's `frontend_url`) — used as the menu link href. */
  frontend_url: string
  /** Parent state slug — used to nest under the matching state (states carry no id). */
  state_slug: string
}
