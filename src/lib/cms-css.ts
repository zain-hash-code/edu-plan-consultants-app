/**
 * CMS CSS — per-module scoped stylesheets, editable from the CRM "CMS CSS
 * Manager". Each returns raw `text/css`. Inject the result into the matching
 * page so CRM edits apply without a redeploy.
 *
 *   country                       → MBBS country detail   (.mbbs-country-*)
 *   university                    → University detail     (.mbbs-universities-*)
 *   institute                     → MBBS-India institute detail
 *   institute-courses             → Institute course pages
 *   course                        → Course detail         (.tj-wrap / course-*)
 *   neet-ug                       → NEET UG base (all NEET pages)
 *   neet-ug/pages                 → NEET UG year pages    (1-segment)
 *   neet-ug/states                → NEET UG state pages   (2-segment)
 *   neet-ug/state-content-pages   → NEET UG category pages (3-segment)
 *   mbbs-india/states             → MBBS-India state pages
 *   mbbs-india/institutes         → MBBS-India institute pages
 */

export type CmsCssKey =
  | 'country'
  | 'university'
  | 'institute'
  | 'institute-courses'
  | 'course'
  | 'neet-ug'
  | 'neet-ug/pages'
  | 'neet-ug/states'
  | 'neet-ug/state-content-pages'
  | 'mbbs-india/states'
  | 'mbbs-india/institutes'

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'https://api.epcsecure.in/api/v1'

/** GET /cms-css/{key} → raw CSS text. Returns '' on any failure. */
export async function getCmsCss(key: CmsCssKey): Promise<string> {
  try {
    const res = await fetch(`${API_BASE}/cms-css/${key}`, { next: { revalidate: 3600 } })
    if (!res.ok) return ''
    return await res.text()
  } catch {
    return ''
  }
}

/** Fetch several CMS CSS blocks in parallel and concatenate (base + level). */
export async function getCombinedCmsCss(...keys: CmsCssKey[]): Promise<string> {
  const blocks = await Promise.all(keys.map(getCmsCss))
  return blocks.filter(Boolean).join('\n')
}
