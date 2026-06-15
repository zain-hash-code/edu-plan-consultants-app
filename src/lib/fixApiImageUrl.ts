/**
 * The EPC API returns image fields in two shapes:
 *
 *   1. Relative path (current API after v2 shape change):
 *      "uploads/streams/26/banner/banner-1778695953-irposg.webp"
 *
 *   2. Absolute URL pointing at the API host (legacy v1):
 *      "https://api.epcsecure.in/storage/app/public/uploads/..."
 *      "https://api.epcsecure.in/uploads/..."
 *
 * All API image paths are routed through the local /api/img proxy so images
 * are served from the same origin as the Next.js app. External URLs (not from
 * api.epcsecure.in) pass through unchanged.
 */

const API_HOST = 'https://api.epcsecure.in'

function localProxy(path: string): string {
  return `/api/img?path=${encodeURIComponent(path.replace(/^\/+/, ''))}`
}

export function fixApiImageUrl(url: string | null | undefined): string {
  if (!url) return ''
  const trimmed = url.trim()
  if (!trimmed) return ''

  // Already a local proxy URL — pass through
  if (trimmed.startsWith('/api/img')) return trimmed

  // External URLs not from our API host — pass through unchanged
  if (/^https?:\/\//i.test(trimmed) && !trimmed.includes('api.epcsecure.in')) {
    return trimmed
  }

  // Absolute URL from API host — extract everything after the host
  // Handles both https://api.epcsecure.in/uploads/... and
  // legacy https://api.epcsecure.in/storage/app/public/uploads/...
  if (trimmed.startsWith(API_HOST + '/')) {
    return localProxy(trimmed.slice(API_HOST.length + 1))
  }

  // Relative path (v2): "uploads/streams/26/banner/..."
  return localProxy(trimmed)
}

/**
 * Legacy nested-images shape (v1 API). Kept for backwards compatibility with
 * any consumers that still expect this structure.
 */
export interface ApiImages {
  featured: string | null
  icon: string | null
  hero: string | null
  thumbnail: string | null
  seo_featured: string | null
}

export function fixApiImages(images: ApiImages): ApiImages {
  return {
    featured: fixApiImageUrl(images.featured) || null,
    icon: fixApiImageUrl(images.icon) || null,
    hero: fixApiImageUrl(images.hero) || null,
    thumbnail: fixApiImageUrl(images.thumbnail) || null,
    seo_featured: fixApiImageUrl(images.seo_featured) || null,
  }
}
