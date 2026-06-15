/**
 * Courses data hooks — wraps the API service with TanStack Query.
 */

import { useQuery } from '@tanstack/react-query'
import {
  listCourses,
  getCourse,
  filterByStreamId,
  type ApiCourse,
  type ListCoursesParams,
} from '../api'

/** Returns the full courses list (large page so we can filter client-side). */
export function useCourses(params: ListCoursesParams = {}) {
  return useQuery({
    queryKey: ['courses', 'list', params],
    queryFn: () => listCourses({ per_page: 500, ...params }),
    staleTime: 5 * 60 * 1000,
  })
}

/** Top 3 courses for a given stream id — used by the homepage assistant
 *  slider beneath the hero. */
export function useCoursesForStreamId(streamId: number | undefined) {
  const query = useCourses()
  return {
    ...query,
    data:
      query.data && streamId != null
        ? filterByStreamId(query.data.items, streamId).slice(0, 3)
        : undefined,
  }
}

/** Single course by slug. */
export function useCourse(slug: string | undefined) {
  return useQuery({
    queryKey: ['courses', 'detail', slug],
    queryFn: () => getCourse(slug as string),
    enabled: !!slug,
    staleTime: 5 * 60 * 1000,
  })
}

export type { ApiCourse }
