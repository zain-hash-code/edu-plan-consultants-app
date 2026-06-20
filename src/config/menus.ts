/**
 * Static navigation config for the "Study in India" and "MBBS India" header
 * dropdowns (homepage requirements doc §1.3 / §1.4).
 *
 * Why static: the backend `/menus` endpoint currently exposes only MBBS Abroad
 * countries, Courses, Scholarship Exams, Blog and Contact — it has NO India
 * (state/city) data. Per product decision these menus are driven from this
 * config for now. When the backend adds India data, swap these arrays for an
 * API-backed source; the consuming components only depend on the `MenuLink`
 * shape below.
 *
 * Link conventions (doc §3.1 gives `/mbbs-in-kerala`, `/mbbs-in-uttar-pradesh`):
 *   - MBBS India state pages → `/mbbs-in-{state}`
 *   - Study in India city pages → `/study-in-{city}`
 * Some target pages may not exist yet (will 404 until created) — accepted.
 */

export interface MenuLink {
  label: string
  href: string
}

/** "Study in India" dropdown (doc §1.3). */
export const STUDY_IN_INDIA: MenuLink[] = [
  { label: "Bachelor's in India", href: '/bachelors-in-india' },
  { label: "Master's in India", href: '/masters-in-india' },
  { label: 'Institutes in India', href: '/institutes-in-india' },
  { label: 'Study in Bangalore', href: '/study-in-bangalore' },
  { label: 'Study in Delhi NCR', href: '/study-in-delhi-ncr' },
  { label: 'Study in Pune', href: '/study-in-pune' },
  { label: 'Study in Hyderabad', href: '/study-in-hyderabad' },
  { label: 'Study in Chennai', href: '/study-in-chennai' },
  { label: 'Study in Mumbai', href: '/study-in-mumbai' },
  { label: 'View All Cities', href: '/study-in-india' },
]

/** "MBBS India" dropdown (doc §1.4). */
export const MBBS_INDIA: MenuLink[] = [
  { label: 'Government Medical Colleges', href: '/government-medical-colleges' },
  { label: 'Private Medical Colleges', href: '/private-medical-colleges' },
  { label: 'MBBS in Karnataka', href: '/mbbs-in-karnataka' },
  { label: 'MBBS in Maharashtra', href: '/mbbs-in-maharashtra' },
  { label: 'MBBS in Uttar Pradesh', href: '/mbbs-in-uttar-pradesh' },
  { label: 'MBBS in Kerala', href: '/mbbs-in-kerala' },
  { label: 'MBBS in Tamil Nadu', href: '/mbbs-in-tamil-nadu' },
  { label: 'Special Regions', href: '/special-regions' },
  { label: 'View All States', href: '/mbbs/india' },
]

/** Top state links shown under the homepage MBBS India slider (doc §3.1, Phase 3). */
export const MBBS_INDIA_TOP_STATES: MenuLink[] = [
  { label: 'MBBS in Kerala', href: '/mbbs-in-kerala' },
  { label: 'MBBS in Uttar Pradesh', href: '/mbbs-in-uttar-pradesh' },
  { label: 'MBBS in Maharashtra', href: '/mbbs-in-maharashtra' },
  { label: 'MBBS in Karnataka', href: '/mbbs-in-karnataka' },
  { label: 'MBBS in Tamil Nadu', href: '/mbbs-in-tamil-nadu' },
]

export interface MbbsIndiaCollege {
  id: number
  name: string
  state: string
  type: 'Government' | 'Private'
  href: string
}

/** Static institute cards for the homepage MBBS India slider (doc §3.1). */
export const MBBS_INDIA_COLLEGES: MbbsIndiaCollege[] = [
  { id: 1, name: 'AIIMS New Delhi', state: 'Delhi', type: 'Government', href: '/government-medical-colleges' },
  { id: 2, name: 'JIPMER Puducherry', state: 'Puducherry', type: 'Government', href: '/government-medical-colleges' },
  { id: 3, name: 'Maulana Azad Medical College', state: 'Delhi', type: 'Government', href: '/government-medical-colleges' },
  { id: 4, name: 'Kasturba Medical College', state: 'Karnataka', type: 'Private', href: '/mbbs-in-karnataka' },
  { id: 5, name: 'Christian Medical College', state: 'Tamil Nadu', type: 'Private', href: '/mbbs-in-tamil-nadu' },
  { id: 6, name: 'B.J. Medical College', state: 'Maharashtra', type: 'Government', href: '/mbbs-in-maharashtra' },
  { id: 7, name: 'Govt. Medical College Thiruvananthapuram', state: 'Kerala', type: 'Government', href: '/mbbs-in-kerala' },
  { id: 8, name: "St. John's Medical College", state: 'Karnataka', type: 'Private', href: '/mbbs-in-karnataka' },
]
