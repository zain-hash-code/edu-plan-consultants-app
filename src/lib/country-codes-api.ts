/**
 * Country dialing codes — sourced from the free, no-auth countriesnow.space API.
 * Endpoint: GET https://countriesnow.space/api/v0.1/countries/codes
 *   → { error, msg, data: [{ name, code (ISO-2), dial_code }] }
 * Flag emoji is derived from the ISO-2 code (regional indicator symbols),
 * so no second request is needed.
 */

export interface CountryCode {
  name: string
  iso2: string
  dialCode: string
  flag: string
}

const SOURCE = 'https://countriesnow.space/api/v0.1/countries/codes'

/** ISO-2 (e.g. "IN") → 🇮🇳 via Unicode regional indicator symbols. */
function flagFromIso2(iso2: string): string {
  if (!iso2 || iso2.length !== 2) return '🌐'
  const BASE = 0x1f1e6
  const A = 'A'.charCodeAt(0)
  try {
    return String.fromCodePoint(
      ...[...iso2.toUpperCase()].map((ch) => BASE + (ch.charCodeAt(0) - A)),
    )
  } catch {
    return '🌐'
  }
}

interface RawItem {
  name: string
  code: string
  dial_code: string
}

export async function getCountryCodes(): Promise<CountryCode[]> {
  const res = await fetch(SOURCE, { headers: { Accept: 'application/json' } })
  if (!res.ok) throw new Error('Failed to load country codes')
  const json = (await res.json()) as { error?: boolean; data?: RawItem[] }
  if (json.error || !Array.isArray(json.data)) throw new Error('Bad country code response')

  const seen = new Set<string>()
  const list: CountryCode[] = []
  for (const it of json.data) {
    const iso2 = (it.code ?? '').toUpperCase()
    const dialCode = (it.dial_code ?? '').replace(/\s+/g, '')
    if (!iso2 || !dialCode || seen.has(iso2)) continue
    seen.add(iso2)
    list.push({ name: it.name?.trim() || iso2, iso2, dialCode, flag: flagFromIso2(iso2) })
  }
  list.sort((a, b) => a.name.localeCompare(b.name))
  return list
}

/** Used while the API loads and as a hard fallback if it is unreachable. */
export const FALLBACK_COUNTRY_CODES: CountryCode[] = [
  ['India', 'IN', '+91'],
  ['Pakistan', 'PK', '+92'],
  ['United States', 'US', '+1'],
  ['United Kingdom', 'GB', '+44'],
  ['United Arab Emirates', 'AE', '+971'],
  ['Saudi Arabia', 'SA', '+966'],
  ['Nepal', 'NP', '+977'],
  ['Bangladesh', 'BD', '+880'],
  ['Sri Lanka', 'LK', '+94'],
  ['Russia', 'RU', '+7'],
  ['China', 'CN', '+86'],
  ['Armenia', 'AM', '+374'],
  ['Georgia', 'GE', '+995'],
  ['Kazakhstan', 'KZ', '+7'],
  ['Kyrgyzstan', 'KG', '+996'],
  ['Philippines', 'PH', '+63'],
  ['Australia', 'AU', '+61'],
  ['Canada', 'CA', '+1'],
].map(([name, iso2, dialCode]) => ({ name, iso2, dialCode, flag: flagFromIso2(iso2) }))
