/**
 * NEET UG menu types.
 *
 * The NEET UG navbar dropdown nests: Year → State/Region → Category page.
 * The API gives flat lists keyed by ids:
 *   GET /neet-ug-pages               — year landing + sub-pages (page_key, page_title)
 *   GET /neet-ug-states              — states/regions per year (state_name, is_special_region)
 *   GET /neet-ug-state-content-pages — category pages per state (category_type)
 * None of these return URLs, so links are built from slugs (see api/index.ts).
 */

/** The year a NEET UG page belongs to (the top dropdown level). */
export interface NeetUgYear {
  id: number
  /** e.g. "2026" — derived from the year's `about` page. */
  year: string
  /** The year's base slug — the `about` page slug, e.g. "neet-ug-2026". */
  slug: string
  /** Relative link to the year landing page, e.g. "/neet-ug-2026". */
  frontend_url: string
}

/** A single NEET UG page — a sub-page under a year. */
export interface NeetUgPage {
  id: number
  year_id: number
  /** e.g. "about", "result_analysis", "counselling_process". */
  page_key: string
  /** `page_title` from the API. */
  title: string
  slug: string
  /** Relative link, e.g. "/neet-ug-2026-counselling-process". */
  frontend_url: string
}

/** A year with its pages grouped under it — the top dropdown level. */
export interface NeetUgYearGroup {
  year: NeetUgYear
  pages: NeetUgPage[]
}

/** A NEET UG state/region — the second dropdown level (under a year). */
export interface NeetUgState {
  /** Row id — content pages reference this via `state_id`. */
  id: number
  year_id: number
  /** `state_name` from the API. */
  title: string
  slug: string
  /** true = special region (AFMC, AIIMS, All India Quota, …); false = normal state/UT. */
  is_special_region: boolean
}

/** A NEET UG category content page — the deepest dropdown level (under a state). */
export interface NeetUgCategoryPage {
  id: number
  year_id: number
  /** References NeetUgState.id. */
  state_id: number
  /** Human label shown in the menu, e.g. "Cut Off" (derived from category_type). */
  title: string
  slug: string
  /** Machine key, e.g. "cut_off", "hospital_details". */
  category_type: string
  /** Human label, e.g. "Cut Off", "Hospital Details" (derived from category_type). */
  category_label: string
}
