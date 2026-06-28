import { apiGet } from '@/services/api-client'
import { fixApiImageUrl } from '@/lib/fixApiImageUrl'
import type { ScholarshipBlog } from '../types'

interface RawResponse {
  blogs: ScholarshipBlog[]
}

export async function getBlogsByCategory(category: string): Promise<ScholarshipBlog[]> {
  const data = await apiGet<RawResponse>(`/blogs/${category}/list`)
  return (data.blogs ?? []).map((b) => ({
    ...b,
    social_featuredimg: b.social_featuredimg ? fixApiImageUrl(b.social_featuredimg) : null,
  }))
}
