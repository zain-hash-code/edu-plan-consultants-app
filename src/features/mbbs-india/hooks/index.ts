import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/lib/query-keys'
import { getHomeMbbsIndia } from '../api'

export function useHomeMbbsIndia() {
  return useQuery({
    queryKey: queryKeys.mbbsIndia.home(),
    queryFn: getHomeMbbsIndia,
    staleTime: 10 * 60 * 1000,
  })
}
