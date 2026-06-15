'use client'

import { useEffect } from 'react'
import { useCmsPage } from '@/features/pages/hooks'

/**
 * Runtime SEO sync for client-rendered pages (which can't export Next
 * `metadata`). Fetches a `/page-*` endpoint and writes the title + meta
 * description into the document head once data arrives. Renders nothing.
 */
export function CmsSeo({ endpoint }: { endpoint: string }) {
  const { data } = useCmsPage(endpoint)

  useEffect(() => {
    if (!data) return
    if (data.seoTitle) document.title = data.seoTitle
    if (data.seoDescription) {
      let tag = document.querySelector('meta[name="description"]')
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute('name', 'description')
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', data.seoDescription)
    }
  }, [data])

  return null
}
