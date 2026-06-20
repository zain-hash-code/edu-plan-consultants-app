import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/lib/query-keys'
import { getScholarshipExams } from '../api'

export function useScholarshipExams() {
  return useQuery({
    queryKey: queryKeys.exams.list(),
    queryFn: getScholarshipExams,
    staleTime: 5 * 60 * 1000,
  })
}
