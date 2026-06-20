import { type MetadataRoute } from 'next'

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'https://api.epcsecure.in/api/v1'
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://eduplanconsultants.com').replace(/\/$/, '')

// Revalidate once per day — sitemap changes infrequently
export const revalidate = 86400

interface SitemapItem {
  loc: string
  lastmod: string
  changefreq: string
  priority: string
}

interface SitemapApiResponse {
  status: boolean
  base_url: string
  items: SitemapItem[]
}

type ChangeFreq = MetadataRoute.Sitemap[number]['changeFrequency']

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  try {
    const res = await fetch(`${API_BASE}/frontend-sitemap`, {
      next: { revalidate: 86400 },
    })

    if (!res.ok) return []

    const data = (await res.json()) as SitemapApiResponse
    if (!data.status || !Array.isArray(data.items)) return []

    // Strip trailing slash from whatever domain the API hardcodes
    const apiOrigin = data.base_url.replace(/\/$/, '')

    return data.items.map((item) => ({
      url: item.loc.replace(apiOrigin, SITE_URL),
      lastModified: new Date(item.lastmod),
      changeFrequency: item.changefreq as ChangeFreq,
      priority: parseFloat(item.priority),
    }))
  } catch {
    return []
  }
}
