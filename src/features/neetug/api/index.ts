/**
 * NEET UG menu data layer.
 *
 * GET /neet-ug-pages — pages grouped by year. Standard envelope:
 *   { success, status, message, data: { items: [...] } }
 *
 * Drives the first level of the NEET UG navbar dropdown (Year → year pages).
 * The API's `frontend_url` is a full URL hardcoded to its own production
 * domain — stripped down to just the path here so menu links stay relative
 * and work on whatever domain is actually serving the app.
 */

import { apiGet, type ApiListData } from '@/services/api-client'
import { pathFromUrl } from '@/lib/pathFromUrl'
import type {
  NeetUgCategoryPage,
  NeetUgPage,
  NeetUgState,
  NeetUgYearGroup,
} from '../types'

/** Raw page row — only the keys the menu reads are typed. */
interface RawNeetUgPage {
  id: number
  year_id: number
  title: string
  slug: string
  frontend_url: string
  year: { id: number; year: string; slug: string; frontend_url: string }
}

/** GET /neet-ug-pages — apiGet unwraps the `data` envelope; returns `items`. */
export async function getNeetUgPages(): Promise<NeetUgPage[]> {
  const data = await apiGet<ApiListData<RawNeetUgPage>>('/neet-ug-pages')
  return data.items.map((p) => ({
    id: p.id,
    year_id: p.year_id,
    title: p.title,
    slug: p.slug,
    frontend_url: pathFromUrl(p.frontend_url) ?? p.frontend_url,
    year: { ...p.year, frontend_url: pathFromUrl(p.year.frontend_url) ?? p.year.frontend_url },
  }))
}

/** Group pages by their year, newest year first; pages within a year sorted by
 *  id ascending (the year landing page first, then its sub-pages). */
export function groupPagesByYear(pages: NeetUgPage[]): NeetUgYearGroup[] {
  const byYearId = new Map<number, NeetUgYearGroup>()
  for (const page of pages) {
    if (!page.year) continue
    let group = byYearId.get(page.year.id)
    if (!group) {
      group = { year: page.year, pages: [] }
      byYearId.set(page.year.id, group)
    }
    group.pages.push(page)
  }
  for (const group of byYearId.values()) {
    group.pages.sort((a, b) => a.id - b.id)
  }
  return [...byYearId.values()].sort(
    (a, b) => Number(b.year.year) - Number(a.year.year),
  )
}

// ── States / regions (second dropdown level) ─────────────────────────────────

/** Raw state row — only the keys the menu reads are typed. */
interface RawNeetUgState {
  year_id: number
  title: string
  slug: string
  frontend_url: string
  is_special_region: boolean
}

/** GET /neet-ug-states — apiGet unwraps the `data` envelope; returns `items`. */
export async function getNeetUgStates(): Promise<NeetUgState[]> {
  const data = await apiGet<ApiListData<RawNeetUgState>>('/neet-ug-states')
  return data.items.map((s) => ({
    year_id: s.year_id,
    title: s.title,
    slug: s.slug,
    frontend_url: pathFromUrl(s.frontend_url) ?? s.frontend_url,
    is_special_region: s.is_special_region,
  }))
}

/**
 * States scoped to one year, split into normal states/UTs and special regions
 * (AFMC, AIIMS, All India Quota, …). Order within each group is preserved.
 */
export function statesForYear(
  states: NeetUgState[],
  yearId: number,
): { states: NeetUgState[]; specialRegions: NeetUgState[] } {
  const scoped = states.filter((s) => s.year_id === yearId)
  return {
    states: scoped.filter((s) => !s.is_special_region),
    specialRegions: scoped.filter((s) => s.is_special_region),
  }
}

// ── Category content pages (deepest dropdown level) ──────────────────────────

/** Raw category page row — only the keys the menu reads are typed. */
interface RawNeetUgCategoryPage {
  id: number
  year_id: number
  state_id: number
  title: string
  slug: string
  category_type: string
  category_label: string
  frontend_url: string
  state: { id: number; slug: string }
}

/** GET /neet-ug-state-content-pages — apiGet unwraps `data`; returns `items`. */
export async function getNeetUgStateContentPages(): Promise<NeetUgCategoryPage[]> {
  const data = await apiGet<ApiListData<RawNeetUgCategoryPage>>(
    '/neet-ug-state-content-pages',
  )
  return data.items.map((c) => ({
    id: c.id,
    year_id: c.year_id,
    state_id: c.state_id,
    title: c.title,
    slug: c.slug,
    category_type: c.category_type,
    category_label: c.category_label,
    frontend_url: pathFromUrl(c.frontend_url) ?? c.frontend_url,
    state_slug: c.state?.slug ?? '',
  }))
}

/**
 * Category pages for one state within a year — the deepest dropdown level.
 * Joined by state slug + year (states carry no top-level id). Order preserved.
 */
export function categoriesForState(
  pages: NeetUgCategoryPage[],
  yearId: number,
  stateSlug: string,
): NeetUgCategoryPage[] {
  return pages.filter((p) => p.year_id === yearId && p.state_slug === stateSlug)
}
