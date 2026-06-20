import { apiGet } from '@/services/api-client'

export interface SearchResultItem {
  type: string
  id: number
  title: string
  slug: string
  excerpt: string | null
  url: string | null
}

const TYPE_LABELS: Record<string, string> = {
  country: 'MBBS Abroad',
  university: 'University',
  course: 'Course',
  exam: 'Examination',
  page: 'Page',
  blog: 'Blog / News',
}

export function typeLabel(type: string): string {
  return TYPE_LABELS[type.toLowerCase()] ?? type
}

interface ApiSearchData {
  items: SearchResultItem[]
}

export async function searchAll(q: string): Promise<SearchResultItem[]> {
  if (!q.trim()) return []
  const data = await apiGet<ApiSearchData>('/search', { q })
  return data.items ?? []
}
