/**
 * NEET UG menu data layer.
 *
 * Endpoints return a bare array in `data` (apiGet unwraps the `data` envelope):
 *   GET /neet-ug-pages               → [{ id, year_id, page_key, page_title, slug, ... }]
 *   GET /neet-ug-states              → [{ id, year_id, state_name, slug, is_special_region, ... }]
 *   GET /neet-ug-state-content-pages → [{ id, year_id, state_id, category_type, slug, ... }]
 *
 * None of these carry URLs, so links are built from slugs:
 *   page    → /{page.slug}
 *   state   → /{yearBaseSlug}/{state.slug}
 *   content → /{yearBaseSlug}/{state.slug}/{content.slug}
 * where `yearBaseSlug` is the year's `about` page slug (e.g. "neet-ug-2026").
 */

import { apiGet } from '@/services/api-client'
import type {
  NeetUgCategoryPage,
  NeetUgPage,
  NeetUgState,
  NeetUgYearGroup,
} from '../types'

// ── URL builders (single source of truth, shared with the detail resolver) ────

export const neetUgStateUrl = (yearBaseSlug: string, stateSlug: string) =>
  `/${yearBaseSlug}/${stateSlug}`

export const neetUgContentUrl = (
  yearBaseSlug: string,
  stateSlug: string,
  contentSlug: string,
) => `/${yearBaseSlug}/${stateSlug}/${contentSlug}`

// ── Category labels ───────────────────────────────────────────────────────────

const CATEGORY_LABELS: Record<string, string> = {
  govt_college: 'Govt College',
  private_college: 'Private College',
  deemed_college: 'Deemed College',
  counselling_admission: 'Counselling & Admission',
  seat_matrix: 'Seat Matrix',
  fees_structure: 'Fees Structure',
  cut_off: 'Cut Off',
  hospital_details: 'Hospital Details',
}

export function categoryLabel(type: string): string {
  return (
    CATEGORY_LABELS[type] ??
    type.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
  )
}

/** Pull a 4-digit year out of a title/slug ("NEET UG 2026" → "2026"). */
function extractYear(s: string): string {
  return s.match(/(\d{4})/)?.[1] ?? ''
}

// ── Pages (top dropdown level) ────────────────────────────────────────────────

interface RawNeetUgPage {
  id: number
  year_id: number
  page_key: string
  page_title: string
  slug: string
}

/** GET /neet-ug-pages — apiGet unwraps `data` (a bare array). */
export async function getNeetUgPages(): Promise<NeetUgPage[]> {
  const data = await apiGet<RawNeetUgPage[]>('/neet-ug-pages')
  return (data ?? []).map((p) => ({
    id: p.id,
    year_id: p.year_id,
    page_key: p.page_key,
    title: p.page_title,
    slug: p.slug,
    frontend_url: `/${p.slug}`,
  }))
}

/**
 * Group pages by year (newest first). The year's `about` page supplies the year
 * label and base slug; pages within a year are sorted by id (landing page first).
 */
export function groupPagesByYear(pages: NeetUgPage[]): NeetUgYearGroup[] {
  const byYearId = new Map<number, NeetUgPage[]>()
  for (const page of pages) {
    const arr = byYearId.get(page.year_id) ?? []
    arr.push(page)
    byYearId.set(page.year_id, arr)
  }

  const groups: NeetUgYearGroup[] = []
  for (const [yearId, yearPages] of byYearId) {
    yearPages.sort((a, b) => a.id - b.id)
    const about = yearPages.find((p) => p.page_key === 'about') ?? yearPages[0]
    const yearStr = extractYear(about.title) || extractYear(about.slug) || String(yearId)
    groups.push({
      year: {
        id: yearId,
        year: yearStr,
        slug: about.slug,
        frontend_url: `/${about.slug}`,
      },
      pages: yearPages,
    })
  }

  return groups.sort((a, b) => Number(b.year.year) - Number(a.year.year))
}

// ── States / regions (second dropdown level) ──────────────────────────────────

interface RawNeetUgState {
  id: number
  year_id: number
  state_name: string
  slug: string
  is_special_region: number | boolean
}

/** GET /neet-ug-states — apiGet unwraps `data` (a bare array). */
export async function getNeetUgStates(): Promise<NeetUgState[]> {
  const data = await apiGet<RawNeetUgState[]>('/neet-ug-states')
  return (data ?? []).map((s) => ({
    id: s.id,
    year_id: s.year_id,
    title: s.state_name,
    slug: s.slug,
    is_special_region: s.is_special_region === 1 || s.is_special_region === true,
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

interface RawNeetUgCategoryPage {
  id: number
  year_id: number
  state_id: number
  category_type: string
  slug: string
}

/** GET /neet-ug-state-content-pages — apiGet unwraps `data` (a bare array). */
export async function getNeetUgStateContentPages(): Promise<NeetUgCategoryPage[]> {
  const data = await apiGet<RawNeetUgCategoryPage[]>('/neet-ug-state-content-pages')
  return (data ?? []).map((c) => ({
    id: c.id,
    year_id: c.year_id,
    state_id: c.state_id,
    title: categoryLabel(c.category_type),
    slug: c.slug,
    category_type: c.category_type,
    category_label: categoryLabel(c.category_type),
  }))
}

/** Category pages for one state — joined by state id. Order preserved. */
export function categoriesForState(
  pages: NeetUgCategoryPage[],
  stateId: number,
): NeetUgCategoryPage[] {
  return pages.filter((p) => p.state_id === stateId)
}
