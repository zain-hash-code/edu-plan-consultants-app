import type { Metadata } from 'next'
import { PAGE_ENDPOINTS, cmsMetadata, safeGetCmsPageServer } from '@/features/pages/api'
import { EventMediaContent } from '@/features/events/components/EventMediaContent'

const FALLBACK: Metadata = {
  title: 'Events / Media - Edu Plan Consultants',
  description: 'News, events, partnerships, and media coverage from Edu Plan Consultants.',
}

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(PAGE_ENDPOINTS.eventMedia, FALLBACK)
}

export default async function EventMediaPage() {
  const page = await safeGetCmsPageServer(PAGE_ENDPOINTS.eventMedia)
  return (
    <>
      {page?.schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(page.schema) }}
        />
      )}
      <EventMediaContent />
    </>
  )
}
