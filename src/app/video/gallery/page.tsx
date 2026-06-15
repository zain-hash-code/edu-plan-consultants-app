import type { Metadata } from 'next'
import { PAGE_ENDPOINTS, cmsMetadata, safeGetCmsPageServer } from '@/features/pages/api'
import { VideoGalleryContent } from '@/features/gallery/components/VideoGalleryContent'

const FALLBACK: Metadata = {
  title: 'Video Gallery - Edu Plan Consultants',
  description: 'Videos from EPC counsellors, campus tours, and student journeys.',
}

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(PAGE_ENDPOINTS.videoGallery, FALLBACK)
}

export default async function VideoGalleryPage() {
  const page = await safeGetCmsPageServer(PAGE_ENDPOINTS.videoGallery)
  return (
    <>
      {page?.schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(page.schema) }}
        />
      )}
      <VideoGalleryContent />
    </>
  )
}
