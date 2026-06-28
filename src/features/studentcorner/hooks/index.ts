import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/lib/query-keys'
import { getBlogsByCategory } from '../api'

export function useBlogsByCategory(category: string) {
  return useQuery({
    queryKey: queryKeys.studentCorner.category(category),
    queryFn: () => getBlogsByCategory(category),
    staleTime: 5 * 60 * 1000,
  })
}
