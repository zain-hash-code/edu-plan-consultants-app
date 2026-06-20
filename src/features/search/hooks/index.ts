import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/lib/query-keys'
import { searchAll } from '../api'

export function useSearch(query: string) {
  const [debounced, setDebounced] = useState(query)

  useEffect(() => {
    const t = setTimeout(() => setDebounced(query), 300)
    return () => clearTimeout(t)
  }, [query])

  return useQuery({
    queryKey: queryKeys.search.results(debounced),
    queryFn: () => searchAll(debounced),
    enabled: debounced.trim().length >= 2,
    staleTime: 60 * 1000,
    placeholderData: (prev) => prev,
  })
}
