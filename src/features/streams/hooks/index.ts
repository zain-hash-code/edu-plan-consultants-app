import { useQuery } from '@tanstack/react-query'
import {
  getHomeStreams,
  withHeroImageHome,
  listStreams,
  getStream,
  withHeroImage,
  type HomeStream,
  type ApiStream,
  type ListStreamsParams,
} from '../api'

/** All streams from /home-streams (flat array, includes embedded courses). */
export function useHomeStreams() {
  return useQuery({
    queryKey: ['streams', 'home'],
    queryFn: getHomeStreams,
    staleTime: 5 * 60 * 1000,
  })
}

/** Streams with a hero banner — used by the homepage hero carousel. */
export function useHomeStreamsWithHero() {
  const query = useHomeStreams()
  return {
    ...query,
    data: query.data ? withHeroImageHome(query.data) : undefined,
  }
}

/** Paginated stream list from /streams — kept for detail/listing pages. */
export function useStreams(params: ListStreamsParams = {}) {
  return useQuery({
    queryKey: ['streams', 'list', params],
    queryFn: () => listStreams({ per_page: 500, ...params }),
    staleTime: 5 * 60 * 1000,
  })
}

export function useStreamsWithHero() {
  const query = useStreams()
  return {
    ...query,
    data: query.data ? withHeroImage(query.data.items) : undefined,
  }
}

export function useStream(slug: string | undefined) {
  return useQuery({
    queryKey: ['streams', 'detail', slug],
    queryFn: () => getStream(slug as string),
    enabled: !!slug,
    staleTime: 5 * 60 * 1000,
  })
}

export type { HomeStream, ApiStream }
