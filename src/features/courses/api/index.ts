/**
 * Courses API service — wraps `GET /courses` and `GET /courses/{slug}`.
 *
 * Endpoint: https://api.epcsecure.in/api/v1/courses
 * Auth:     Public (no API key required for GET)
 *
 * Shape:    v2 (flat fields, relative image paths, `stream_id` instead of
 *           nested `stream` object). Note: `thumbnil_img` is a DB-side typo
 *           that the API preserves verbatim.
 */

import { apiGet, type ApiListData } from '@/services/api-client'
import { fixApiImageUrl } from '@/lib/fixApiImageUrl'
import { getCmsCss } from '@/lib/cms-css'

export interface ApiCourseStream {
  id: number
  name: string
  slug: string
  frontend_url?: string | null
}

export interface ApiCourse {
  id: number
  stream_id: number
  title: string
  slug: string
  sub_text: string | null
  /** HTML blob */
  description: string | null
  picture: string | null
  hero_img: string | null
  icon_img: string | null
  /** DB typo preserved by the API — represents the course thumbnail. */
  thumbnil_img: string | null
  seo_title: string | null
  seo_description: string | null
  seo_metakeyword: string | null
  social_featuredimg: string | null
  created_at: string
  updated_at: string
  /** Parent stream (id, name, slug) — used to group/filter the listing. */
  stream?: ApiCourseStream | null
  /** Absolute canonical URL from the API, e.g. ".../{stream}/{course}". */
  frontend_url?: string | null
  /** Absolute SEO/featured image URL. */
  image_url?: string | null
}

export interface ListCoursesParams {
  page?: number
  per_page?: number
  stream_slug?: string
  stream_id?: number
  search?: string
  featured?: 1
  hero?: 1
}

function fixCourseImages(c: ApiCourse): ApiCourse {
  return {
    ...c,
    picture: c.picture ? fixApiImageUrl(c.picture) : null,
    hero_img: c.hero_img ? fixApiImageUrl(c.hero_img) : null,
    icon_img: c.icon_img ? fixApiImageUrl(c.icon_img) : null,
    thumbnil_img: c.thumbnil_img ? fixApiImageUrl(c.thumbnil_img) : null,
    social_featuredimg: c.social_featuredimg ? fixApiImageUrl(c.social_featuredimg) : null,
  }
}

/** GET /courses — list all courses (paginated). */
export async function listCourses(params: ListCoursesParams = {}) {
  const data = await apiGet<ApiListData<ApiCourse>>('/courses', params as Record<string, unknown>)
  return {
    ...data,
    items: data.items.map(fixCourseImages),
  }
}

/** GET /courses/{slug} — single course detail. */
export async function getCourse(slug: string) {
  const data = await apiGet<ApiCourse>(`/courses/${slug}`)
  return fixCourseImages(data)
}

// ── Course detail (page) ──────────────────────────────────────────────────────

export interface CourseFaq {
  id: number
  question: string
  answer: string
}

export interface CourseDetail {
  id: number
  title: string
  slug: string
  /** Parent stream slug — used to validate/build the `/{stream}/{course}` URL. */
  streamSlug: string | null
  /** Body HTML (self-styled — contains its own <style> + markup). */
  description: string
  /** Banner image (proxied / absolute), else null. */
  banner: string | null
  seoTitle: string | null
  seoDescription: string | null
  seoKeywords: string | null
  seoOgImage: string | null
  schema: Record<string, unknown> | null
  faqs: CourseFaq[]
}

interface RawCourseDetail extends ApiCourse {
  seo_og_image?: string | null
  stream?: ApiCourseStream | null
  schema?: unknown
  faqs?: Array<{ id: number; question: string; answer: string }>
}

/** Treat the API's literal "None" string and empty values as null. */
function cleanStr(v: string | null | undefined): string | null {
  return v && v !== 'None' ? v : null
}

/** GET /courses/{slug} — normalized detail for the course page. */
export async function getCourseDetail(slug: string): Promise<CourseDetail | null> {
  try {
    const c = await apiGet<RawCourseDetail>(`/courses/${slug}`)
    if (!c || !c.title) return null
    const heroRel = cleanStr(c.hero_img) ?? cleanStr(c.picture)
    return {
      id: Number(c.id),
      title: c.title,
      slug: c.slug,
      streamSlug: c.stream?.slug ?? null,
      description: c.description ?? '',
      banner: heroRel ? fixApiImageUrl(heroRel) : cleanStr(c.image_url ?? null),
      seoTitle: cleanStr(c.seo_title),
      seoDescription: cleanStr(c.seo_description),
      seoKeywords: cleanStr(c.seo_metakeyword),
      seoOgImage: cleanStr(c.seo_og_image) ? fixApiImageUrl(c.seo_og_image as string) : null,
      schema: c.schema && typeof c.schema === 'object' ? (c.schema as Record<string, unknown>) : null,
      faqs: (c.faqs ?? []).map((f) => ({ id: f.id, question: f.question, answer: f.answer })),
    }
  } catch {
    return null
  }
}

/** GET /cms-css/course — raw scoped CSS (text/css) for the course detail page. */
export async function getCourseCss(): Promise<string> {
  return getCmsCss('course')
}

/** Client-side filter by stream id — the API's `stream_id` query filter
 *  currently returns empty for some streams, so we fetch all + filter
 *  in-memory. */
export function filterByStreamId(items: ApiCourse[], streamId: number): ApiCourse[] {
  return items.filter((c) => c.stream_id === streamId)
}
