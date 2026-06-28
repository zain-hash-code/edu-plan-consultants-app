/**
 * NEET UG page detail — server-side resolver for the dynamic routes the menu
 * links to. There are no by-slug detail endpoints, so we fetch the relevant
 * list endpoint(s) (ISR-cached + request-deduped) and match by slug. Segment
 * count selects the level:
 *   1 → /neet-ug-pages                (match page.slug)
 *   2 → /neet-ug-states               (match year `about` slug + state.slug)
 *   3 → /neet-ug-state-content-pages  (match year + state + content slug)
 */

import { fixApiImageUrl } from '@/lib/fixApiImageUrl'
import { categoryLabel } from './index'

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'https://api.epcsecure.in/api/v1'

export interface NeetUgDetailFaq {
  id?: number
  question: string
  answer: string
}

/** Normalized content for a NEET UG page/state/category route. */
export interface NeetUgDetail {
  title: string
  /** Banner image (proxied) — `page_header_image`, else null. */
  banner: string | null
  /** Body HTML — `description` (pages) or `full_details` (states/categories). */
  html: string | null
  metaTitle: string | null
  metaDescription: string | null
  metaKeywords: string | null
  /** `meta_og_image` (proxied). */
  metaOgImage: string | null
  /** Canonical URL (the resolved relative path). */
  frontendUrl: string | null
  /** `schema` — JSON-LD, injected as-is (if the API provides it). */
  schema: Record<string, unknown> | null
  faqs: NeetUgDetailFaq[]
}

/** Raw item — superset of the fields across the three endpoints. */
interface RawItem {
  id?: number
  year_id?: number
  state_id?: number
  page_key?: string
  page_title?: string
  state_name?: string
  category_type?: string
  slug?: string
  description?: string | null
  full_details?: string | null
  page_header_image?: string | null
  meta_title?: string | null
  meta_description?: string | null
  meta_keywords?: string | null
  meta_og_image?: string | null
  schema?: unknown
  faqs?: unknown
}

function normalizeFaqs(raw: unknown): NeetUgDetailFaq[] {
  if (!Array.isArray(raw)) return []
  const out: NeetUgDetailFaq[] = []
  raw.forEach((r, i) => {
    if (!r || typeof r !== 'object') return
    const f = r as Record<string, unknown>
    const question = (f.question ?? '') as string
    const answer = (f.answer ?? '') as string
    if (!question && !answer) return
    out.push({ id: typeof f.id === 'number' ? f.id : i, question, answer })
  })
  return out
}

function normalize(title: string, raw: RawItem): NeetUgDetail {
  return {
    title,
    banner: raw.page_header_image ? fixApiImageUrl(raw.page_header_image) : null,
    html: raw.description ?? raw.full_details ?? null,
    metaTitle: raw.meta_title ?? null,
    metaDescription: raw.meta_description ?? null,
    metaKeywords: raw.meta_keywords ?? null,
    metaOgImage: raw.meta_og_image ? fixApiImageUrl(raw.meta_og_image) : null,
    frontendUrl: null,
    schema:
      raw.schema && typeof raw.schema === 'object'
        ? (raw.schema as Record<string, unknown>)
        : null,
    faqs: normalizeFaqs(raw.faqs),
  }
}

async function fetchItems(endpoint: string): Promise<RawItem[]> {
  const res = await fetch(`${API_BASE}/${endpoint}`, { next: { revalidate: 300 } })
  if (!res.ok) throw new Error(`NEET UG "${endpoint}" returned HTTP ${res.status}`)
  const json = (await res.json()) as { data?: unknown }
  return Array.isArray(json?.data) ? (json.data as RawItem[]) : []
}

/** Resolve the route segments to a NEET UG detail, or null if no match. */
export async function getNeetUgByPath(segments: string[]): Promise<NeetUgDetail | null> {
  const canonical = `/${segments.join('/')}`.replace(/\/+$/, '')
  try {
    // Level 1 — a year landing page or sub-page.
    if (segments.length === 1) {
      const pages = await fetchItems('neet-ug-pages')
      const page = pages.find((p) => p.slug === segments[0])
      if (!page) return null
      const detail = normalize(page.page_title ?? '', page)
      detail.frontendUrl = canonical
      return detail
    }

    // Level 2 — a state/region under a year.
    if (segments.length === 2) {
      const [base, stateSlug] = segments
      const [pages, states] = await Promise.all([
        fetchItems('neet-ug-pages'),
        fetchItems('neet-ug-states'),
      ])
      const about = pages.find((p) => p.page_key === 'about' && p.slug === base)
      if (!about) return null
      const state = states.find(
        (s) => s.year_id === about.year_id && s.slug === stateSlug,
      )
      if (!state) return null
      const detail = normalize(state.state_name ?? '', state)
      detail.frontendUrl = canonical
      return detail
    }

    // Level 3 — a category content page under a state.
    if (segments.length === 3) {
      const [base, stateSlug, contentSlug] = segments
      const [pages, states, contents] = await Promise.all([
        fetchItems('neet-ug-pages'),
        fetchItems('neet-ug-states'),
        fetchItems('neet-ug-state-content-pages'),
      ])
      const about = pages.find((p) => p.page_key === 'about' && p.slug === base)
      if (!about) return null
      const state = states.find(
        (s) => s.year_id === about.year_id && s.slug === stateSlug,
      )
      if (!state) return null
      const content = contents.find(
        (c) => c.state_id === state.id && c.slug === contentSlug,
      )
      if (!content) return null
      const label = categoryLabel(content.category_type ?? '')
      const detail = normalize(`${state.state_name ?? ''} – ${label}`.trim(), content)
      detail.frontendUrl = canonical
      return detail
    }

    return null
  } catch {
    return null
  }
}
