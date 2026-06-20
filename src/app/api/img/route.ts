import { type NextRequest, NextResponse } from 'next/server'

const API_HOST = 'https://api.epcsecure.in'

// The API host serves uploads from different paths depending on the file type/module:
//   - Most files (universities, streams, …) → /storage/app/public/{path}
//   - MBBS India institutes and some others  → /public/{path}
//   - Fallback                               → /{path}
const CANDIDATES = [
  (p: string) => `${API_HOST}/storage/app/public/${p}`,
  (p: string) => `${API_HOST}/public/${p}`,
  (p: string) => `${API_HOST}/${p}`,
]

export async function GET(request: NextRequest) {
  const path = request.nextUrl.searchParams.get('path')
  if (!path) return new NextResponse(null, { status: 400 })

  const clean = path.replace(/^\/+/, '')
  console.log(`[api/img] requested path="${path}" clean="${clean}"`)

  for (const buildUrl of CANDIDATES) {
    const upstreamUrl = buildUrl(clean)
    try {
      // TEMP (debugging wrong-image issue): bypass Next's data cache so every
      // request hits the real upstream and we get an honest log line.
      const res = await fetch(upstreamUrl, { cache: 'no-store' })
      const upstreamContentType = res.headers.get('content-type') || ''
      const upstreamContentLength = res.headers.get('content-length') || 'unknown'
      console.log(
        `[api/img] tried="${upstreamUrl}" status=${res.status} ok=${res.ok} content-type="${upstreamContentType}" content-length=${upstreamContentLength}`,
      )

      if (!res.ok) continue

      // Guard against upstream returning a 200 HTML/JSON fallback page
      // (e.g. a generic error/placeholder response) instead of real image bytes.
      if (!upstreamContentType.startsWith('image/') && !inferType(clean)) {
        console.warn(
          `[api/img] SUSPICIOUS: upstream returned 200 but content-type="${upstreamContentType}" is not an image for path="${clean}" url="${upstreamUrl}" — skipping candidate`,
        )
        continue
      }

      const buf = await res.arrayBuffer()
      const contentType = inferType(clean) || upstreamContentType || 'application/octet-stream'

      console.log(
        `[api/img] SUCCESS path="${clean}" served from="${upstreamUrl}" bytes=${buf.byteLength} content-type="${contentType}"`,
      )

      return new NextResponse(buf, {
        headers: {
          'Content-Type': contentType,
          // `private` (not `public`) — keeps per-browser caching but stops Netlify's
          // shared CDN from caching/reusing one image's bytes for a different ?path=
          // value, which is what was causing the same photo to render everywhere.
          'Cache-Control': 'private, max-age=86400, stale-while-revalidate=604800',
        },
      })
    } catch (err) {
      console.error(`[api/img] FETCH ERROR for url="${upstreamUrl}":`, err)
      continue
    }
  }

  console.warn(`[api/img] ALL CANDIDATES FAILED for path="${clean}" — returning 404`)
  return new NextResponse(null, { status: 404 })
}

function inferType(path: string): string {
  const ext = path.split('.').pop()?.toLowerCase()
  const map: Record<string, string> = {
    svg: 'image/svg+xml',
    png: 'image/png',
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    webp: 'image/webp',
    avif: 'image/avif',
    gif: 'image/gif',
    ico: 'image/x-icon',
  }
  return map[ext ?? ''] ?? ''
}
