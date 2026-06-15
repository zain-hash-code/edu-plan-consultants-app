'use client'

import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/services/api-client'
import { normalizeCmsPage, type CmsPageData } from '../api'

interface RawEnvelope {
  success?: boolean
  status?: boolean
  message?: string
  data?: Parameters<typeof normalizeCmsPage>[0]
}

/**
 * Client-side CMS page fetch (TanStack Query). Used by client components that
 * need a page's banner/SEO/content at runtime. `endpoint` may be undefined to
 * keep the query disabled until ready.
 */
export function useCmsPage(endpoint?: string) {
  return useQuery<CmsPageData>({
    queryKey: ['cms-page', endpoint] as const,
    enabled: !!endpoint,
    staleTime: 5 * 60 * 1000,
    queryFn: async () => {
      const res = await apiClient.get<RawEnvelope>(`/${endpoint!.replace(/^\/+/, '')}`)
      const json = res.data
      const ok = json?.success ?? json?.status
      if (!ok || !json?.data) throw new Error(json?.message || 'CMS page request failed')
      return normalizeCmsPage(json.data)
    },
  })
}
