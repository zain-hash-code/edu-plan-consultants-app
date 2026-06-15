import { type NextRequest, NextResponse } from 'next/server'

const API_HOST = 'https://api.epcsecure.in'

// Some paths (uploads/settings/...) are served directly from the root.
// Others (uploads/streams/..., uploads/courses/...) live under /storage/app/public/.
// Try storage path first (most content), fall back to direct.
const CANDIDATES = [
  (p: string) => `${API_HOST}/storage/app/public/${p}`,
  (p: string) => `${API_HOST}/${p}`,
]

export async function GET(request: NextRequest) {
  const path = request.nextUrl.searchParams.get('path')
  if (!path) return new NextResponse(null, { status: 400 })

  const clean = path.replace(/^\/+/, '')

  for (const buildUrl of CANDIDATES) {
    try {
      const res = await fetch(buildUrl(clean), { next: { revalidate: 86400 } })
      if (!res.ok) continue

      const buf = await res.arrayBuffer()
      const contentType = inferType(clean) || res.headers.get('content-type') || 'application/octet-stream'

      return new NextResponse(buf, {
        headers: {
          'Content-Type': contentType,
          'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
        },
      })
    } catch {
      continue
    }
  }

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
