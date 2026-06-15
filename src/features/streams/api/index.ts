/**
 * Streams API service.
 *
 * GET /home-streams — flat array of streams with embedded courses.
 * GET /streams/{slug} — single stream detail (used on stream detail pages).
 */

import { apiGet, type ApiListData } from '@/services/api-client'
import { fixApiImageUrl } from '@/lib/fixApiImageUrl'

// ── Home-streams (new endpoint) ──────────────────────────────────────────────

export interface HomeStreamCourse {
  id: number
  name: string
  picture: string | null
}

export interface HomeStream {
  id: number
  name: string
  description: string | null
  hero_img: string | null
  icon: string | null
  courses: HomeStreamCourse[]
}

function fixHomeStreamImages(s: HomeStream): HomeStream {
  return {
    ...s,
    hero_img: s.hero_img ? fixApiImageUrl(s.hero_img) : null,
    icon: s.icon ? fixApiImageUrl(s.icon) : null,
    courses: s.courses.map((c) => ({
      ...c,
      picture: c.picture ? fixApiImageUrl(c.picture) : null,
    })),
  }
}

/** GET /home-streams — { success, status, message, data: [...] } envelope.
 *  apiGet unwraps `data`; images pre-fixed. `courses` may be empty. */
export async function getHomeStreams(): Promise<HomeStream[]> {
  const data = await apiGet<HomeStream[]>('/home-streams')
  return data.map(fixHomeStreamImages)
}

/** Filter to streams that have a hero banner — used by the hero carousel. */
export function withHeroImageHome(items: HomeStream[]): HomeStream[] {
  return items.filter((s) => !!s.hero_img)
}

// ── Legacy /streams (kept for stream detail pages) ───────────────────────────

/** Stream row from the paginated /streams endpoint (detail pages). */
export interface ApiStream {
  id: number
  name: string
  slug: string
  subname: string | null
  subtext: string | null
  picture: string | null
  icon: string | null
  hero_img: string | null
  pageheader: string | null
  seo_title: string | null
  seo_description: string | null
  seo_metakeyword: string | null
  social_featuredimg: string | null
  created_at: string
  updated_at: string
}

export interface ListStreamsParams {
  page?: number
  per_page?: number
  search?: string
}

function fixStreamImages(s: ApiStream): ApiStream {
  return {
    ...s,
    picture: s.picture ? fixApiImageUrl(s.picture) : null,
    icon: s.icon ? fixApiImageUrl(s.icon) : null,
    hero_img: s.hero_img ? fixApiImageUrl(s.hero_img) : null,
    pageheader: s.pageheader ? fixApiImageUrl(s.pageheader) : null,
    social_featuredimg: s.social_featuredimg ? fixApiImageUrl(s.social_featuredimg) : null,
  }
}

export async function listStreams(params: ListStreamsParams = {}) {
  const data = await apiGet<ApiListData<ApiStream>>('/streams', params as Record<string, unknown>)
  return { ...data, items: data.items.map(fixStreamImages) }
}

export async function getStream(slug: string) {
  const data = await apiGet<ApiStream>(`/streams/${slug}`)
  return fixStreamImages(data)
}

export function withHeroImage(items: ApiStream[]): ApiStream[] {
  return items.filter((s) => !!s.hero_img)
}

export function stripHtml(html: string | null | undefined): string {
  if (!html) return ''
  return html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
}
