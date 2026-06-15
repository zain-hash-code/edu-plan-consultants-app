import { useQuery } from '@tanstack/react-query'
import {
  getNeetUgPages,
  getNeetUgStateContentPages,
  getNeetUgStates,
  groupPagesByYear,
} from '../api'

/** Flat list of NEET UG pages from /neet-ug-pages. */
export function useNeetUgPages() {
  return useQuery({
    queryKey: ['neet-ug', 'pages'],
    queryFn: getNeetUgPages,
    staleTime: 5 * 60 * 1000,
  })
}

/** Pages grouped by year (newest first) — the top NEET UG dropdown level. */
export function useNeetUgYears() {
  const query = useNeetUgPages()
  return {
    ...query,
    data: query.data ? groupPagesByYear(query.data) : undefined,
  }
}

/** Flat list of NEET UG states/regions from /neet-ug-states (second level). */
export function useNeetUgStates() {
  return useQuery({
    queryKey: ['neet-ug', 'states'],
    queryFn: getNeetUgStates,
    staleTime: 5 * 60 * 1000,
  })
}

/** Flat list of NEET UG category content pages (deepest level). */
export function useNeetUgStateContentPages() {
  return useQuery({
    queryKey: ['neet-ug', 'state-content-pages'],
    queryFn: getNeetUgStateContentPages,
    staleTime: 5 * 60 * 1000,
  })
}
