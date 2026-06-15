/**
 * CMS page data layer — talks to the `/page-*` REST endpoints.
 *
 * Every endpoint returns the standard envelope:
 *   { success, status, message, data: { ... } }
 *
 * `data` always has `id` + SEO fields. Content pages additionally carry
 * `name` + `description` (HTML) + `header_image`/`image_url`. Listing/meta
 * pages carry only the banner image + SEO. The FAQ page adds `faqs[]`.
 *
 * Server components use `getCmsPageServer` (native fetch + ISR). Client
 * components use `useCmsPage` (see ../hooks). Both share `normalizeCmsPage`.
 */

import type { Metadata } from 'next'
import { fixApiImageUrl } from '@/lib/fixApiImageUrl'

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'https://api.epcsecure.in/api/v1'

/** A single FAQ entry. Shape is best-effort — the live `faqs[]` is empty, so we
 *  accept the common key variants the CMS might emit. */
export interface CmsFaq {
  id?: number
  question: string
  answer: string
}

/** Normalized CMS page — field names mapped from the raw API response. */
export interface CmsPageData {
  id: number
  /** `data.name` — present on content pages, null on listing/meta pages. */
  name: string | null
  /** `data.description` — raw HTML, present on content pages only. */
  description: string | null
  /** Banner image — derived from `data.image_url` (absolute) ?? `header_image`,
   *  routed through the local /api/img proxy. */
  headerImage: string | null
  /** `data.seo_title` */
  seoTitle: string | null
  /** `data.seo_description` */
  seoDescription: string | null
  /** `data.seo_metakeyword` */
  seoKeywords: string | null
  /** `data.seo_og_image` (proxied) */
  seoOgImage: string | null
  /** `data.frontend_url` — canonical production URL. */
  frontendUrl: string | null
  /** `data.faqs[]` — only the FAQ page; empty otherwise. */
  faqs: CmsFaq[]
  /** `data.schema` — JSON-LD object from the API, injected as-is into <script type="application/ld+json">. */
  schema: Record<string, unknown> | null
}

/** Raw envelope + raw data — only the keys we read are typed. */
interface RawEnvelope {
  success?: boolean
  status?: boolean
  message?: string
  data?: RawCmsPage
}
interface RawCmsPage {
  id: number
  name?: string | null
  description?: string | null
  header_image?: string | null
  image_url?: string | null
  seo_title?: string | null
  seo_description?: string | null
  seo_metakeyword?: string | null
  seo_og_image?: string | null
  frontend_url?: string | null
  faqs?: unknown
  schema?: unknown
}

function normalizeFaq(raw: unknown, i: number): CmsFaq | null {
  if (!raw || typeof raw !== 'object') return null
  const f = raw as Record<string, unknown>
  const question = (f.question ?? f.title ?? f.name ?? '') as string
  const answer = (f.answer ?? f.description ?? f.content ?? '') as string
  if (!question && !answer) return null
  return { id: typeof f.id === 'number' ? f.id : i, question, answer }
}

/** Maps the raw `data` object onto our normalized shape. Shared by server + client. */
export function normalizeCmsPage(d: RawCmsPage): CmsPageData {
  const banner = d.image_url ?? d.header_image ?? null
  return {
    id: d.id,
    name: d.name ?? null,
    description: d.description ?? null,
    headerImage: banner ? fixApiImageUrl(banner) : null,
    seoTitle: d.seo_title ?? null,
    seoDescription: d.seo_description ?? null,
    seoKeywords: d.seo_metakeyword ?? null,
    seoOgImage: d.seo_og_image ? fixApiImageUrl(d.seo_og_image) : null,
    frontendUrl: d.frontend_url ?? null,
    faqs: Array.isArray(d.faqs)
      ? (d.faqs.map(normalizeFaq).filter(Boolean) as CmsFaq[])
      : [],
    schema: d.schema && typeof d.schema === 'object' ? (d.schema as Record<string, unknown>) : null,
  }
}

function unwrap(json: RawEnvelope): CmsPageData {
  const ok = json?.success ?? json?.status
  if (!ok || !json?.data) {
    throw new Error(json?.message || 'CMS page request failed')
  }
  return normalizeCmsPage(json.data)
}

/**
 * Server-side runtime fetch (native fetch + ISR revalidation).
 * Throws on network error, non-200, or unsuccessful envelope.
 */
export async function getCmsPageServer(endpoint: string): Promise<CmsPageData> {
  const url = `${API_BASE}/${endpoint.replace(/^\/+/, '')}`
  const res = await fetch(url, { next: { revalidate: 300 } })
  if (!res.ok) throw new Error(`CMS page "${endpoint}" returned HTTP ${res.status}`)
  const json = (await res.json()) as RawEnvelope
  return unwrap(json)
}

/** Error-swallowing variant — returns null instead of throwing. */
export async function safeGetCmsPageServer(endpoint: string): Promise<CmsPageData | null> {
  try {
    return await getCmsPageServer(endpoint)
  } catch {
    return null
  }
}

// ─── Endpoint registry ────────────────────────────────────────────────────────

/** All page endpoints by logical key. */
export const PAGE_ENDPOINTS = {
  aboutEpc: 'page-about-epc',
  directorsMessage: 'page-directors-message',
  csr: 'page-csr',
  careerCounselling: 'page-career-counselling',
  universitySelection: 'page-university-selection',
  admissionGuidance: 'page-admission-guidance',
  financeAssistance: 'page-finance-assistance',
  scholarshipsGuidance: 'page-scholarships-guidance',
  travelAssistance: 'page-travel-assistance',
  preDepartureGuidance: 'page-pre-depature-guidance',
  visaAssistance: 'page-visa-assistance',
  faq: 'page-faq',
  homePage: 'page-home-page',
  photoGallery: 'page-photo-gallery',
  videoGallery: 'page-video-gallery',
  reachUs: 'page-reach-us',
  scholarships: 'page-scholarships',
  studyMaterial: 'page-study-material',
  jobs: 'page-jobs',
  result: 'page-result',
  notifications: 'page-notifications',
  eduNews: 'page-edu-news',
  blogs: 'page-blogs',
  eventMedia: 'page-events-media',
  refundPolicy: 'page-refund-policy',
  privacyPolicy: 'page-privacy-policy',
  termsConditions: 'page-terms-conditions',
} as const

/**
 * Slug → endpoint for the generic /page/[slug] route. Keys are UPPERCASE
 * (slugs are case-insensitive). Includes the slug variants emitted by the
 * Header/Footer (`str_replace(' ','-', NAME)`).
 */
const SLUG_TO_ENDPOINT: Record<string, string> = {
  'ABOUT-EPC': PAGE_ENDPOINTS.aboutEpc,
  'DIRECTORS-MESSAGE': PAGE_ENDPOINTS.directorsMessage,
  CSR: PAGE_ENDPOINTS.csr,
  'CAREER-COUNSELLING': PAGE_ENDPOINTS.careerCounselling,
  'UNIVERSITY-SELECTION': PAGE_ENDPOINTS.universitySelection,
  'ADMISSION-GUIDANCE': PAGE_ENDPOINTS.admissionGuidance,
  'FINANCE-ASSISTANCE': PAGE_ENDPOINTS.financeAssistance,
  'SCHOLARSHIPS-GUIDANCE': PAGE_ENDPOINTS.scholarshipsGuidance,
  'TRAVEL-ASSISTANCE': PAGE_ENDPOINTS.travelAssistance,
  'PRE-DEPATURE-GUIDANCE': PAGE_ENDPOINTS.preDepartureGuidance,
  'VISA-ASSISTANCE': PAGE_ENDPOINTS.visaAssistance,
  FAQS: PAGE_ENDPOINTS.faq,
  'REFUND-POLICY': PAGE_ENDPOINTS.refundPolicy,
  'PRIVACY-POLICY': PAGE_ENDPOINTS.privacyPolicy,
  'TERMS-CONDITIONS': PAGE_ENDPOINTS.termsConditions,
  'TERMS-AND-CONDITIONS': PAGE_ENDPOINTS.termsConditions,
}

/** Resolve a /page/[slug] slug to its endpoint, or null if unknown. */
export function endpointForSlug(slug: string): string | null {
  return SLUG_TO_ENDPOINT[slug.toUpperCase()] ?? null
}

/**
 * Build Next.js `Metadata` from an endpoint's SEO fields, server-side.
 * Falls back to the supplied defaults on any error / null fields.
 */
export async function cmsMetadata(endpoint: string, fallback: Metadata): Promise<Metadata> {
  const page = await safeGetCmsPageServer(endpoint)
  if (!page) return fallback
  const ogImage = page.seoOgImage ?? page.headerImage
  return {
    title: page.seoTitle ?? fallback.title,
    description: page.seoDescription ?? fallback.description,
    ...(page.seoKeywords ? { keywords: page.seoKeywords } : {}),
    ...(page.frontendUrl ? { alternates: { canonical: page.frontendUrl } } : {}),
    openGraph: {
      title: page.seoTitle ?? undefined,
      description: page.seoDescription ?? undefined,
      ...(page.frontendUrl ? { url: page.frontendUrl } : {}),
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  }
}
