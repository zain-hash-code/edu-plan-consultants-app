import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/lib/query-keys'
import { getHomeExams } from '../api'

export function useHomeExams() {
  return useQuery({
    queryKey: queryKeys.exams.homeList(),
    queryFn: getHomeExams,
    staleTime: 5 * 60 * 1000,
  })
}
