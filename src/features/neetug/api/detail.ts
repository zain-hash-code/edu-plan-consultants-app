/**
 * NEET UG page detail — server-side resolver for the dynamic routes the menu
 * links to. There are no by-slug detail endpoints, so we fetch the relevant
 * list endpoint (ISR-cached + request-deduped) and match the item whose
 * `frontend_url` path equals the requested path. Segment count selects the API:
 *   1 → /neet-ug-pages   2 → /neet-ug-states   3 → /neet-ug-state-content-pages
 */

import { fixApiImageUrl } from '@/lib/fixApiImageUrl'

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
  /** `frontend_url` — canonical production URL. */
  frontendUrl: string | null
  /** `schema` — JSON-LD, injected as-is. */
  schema: Record<string, unknown> | null
  faqs: NeetUgDetailFaq[]
}

/** Raw item — only the keys we read are typed. */
interface RawItem {
  title?: string
  description?: string | null
  full_details?: string | null
  page_header_image?: string | null
  meta_title?: string | null
  meta_description?: string | null
  meta_keywords?: string | null
  meta_og_image?: string | null
  frontend_url?: string | null
  schema?: unknown
  faqs?: unknown
}

/** Pathname of a frontend_url, trailing slash stripped — null if unparseable. */
function pathOf(url: string | null | undefined): string | null {
  if (!url) return null
  try {
    return new URL(url).pathname.replace(/\/+$/, '')
  } catch {
    return null
  }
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

function normalize(raw: RawItem): NeetUgDetail {
  return {
    title: raw.title ?? '',
    banner: raw.page_header_image ? fixApiImageUrl(raw.page_header_image) : null,
    html: raw.description ?? raw.full_details ?? null,
    metaTitle: raw.meta_title ?? null,
    metaDescription: raw.meta_description ?? null,
    metaKeywords: raw.meta_keywords ?? null,
    metaOgImage: raw.meta_og_image ? fixApiImageUrl(raw.meta_og_image) : null,
    frontendUrl: raw.frontend_url ?? null,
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
  const json = (await res.json()) as { data?: { items?: RawItem[] } }
  return Array.isArray(json?.data?.items) ? (json.data!.items as RawItem[]) : []
}

const ENDPOINT_BY_DEPTH: Record<number, string> = {
  1: 'neet-ug-pages',
  2: 'neet-ug-states',
  3: 'neet-ug-state-content-pages',
}

/** Resolve the route segments to a NEET UG detail, or null if no match. */
export async function getNeetUgByPath(segments: string[]): Promise<NeetUgDetail | null> {
  const endpoint = ENDPOINT_BY_DEPTH[segments.length]
  if (!endpoint) return null
  const target = `/${segments.join('/')}`.replace(/\/+$/, '')
  try {
    const items = await fetchItems(endpoint)
    const match = items.find((it) => pathOf(it.frontend_url) === target)
    return match ? normalize(match) : null
  } catch {
    return null
  }
}
