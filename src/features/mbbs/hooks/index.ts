import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/lib/query-keys'
import { getMbbsAbroadCountries } from '../api'

export function useMbbsAbroadCountries() {
  return useQuery({
    queryKey: queryKeys.mbbsAbroad.list(),
    queryFn: getMbbsAbroadCountries,
    staleTime: 10 * 60 * 1000,
  })
}
