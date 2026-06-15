import type { Metadata } from 'next'
import { PAGE_ENDPOINTS, cmsMetadata, safeGetCmsPageServer } from '@/features/pages/api'
import { PhotoGalleryContent } from '@/features/gallery/components/PhotoGalleryContent'

const FALLBACK: Metadata = {
  title: 'Photo Gallery - Edu Plan Consultants',
  description: 'Photos from our campus visits, student success events, and university partnerships.',
}

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(PAGE_ENDPOINTS.photoGallery, FALLBACK)
}

export default async function PhotoGalleryPage() {
  const page = await safeGetCmsPageServer(PAGE_ENDPOINTS.photoGallery)
  return (
    <>
      {page?.schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(page.schema) }}
        />
      )}
      <PhotoGalleryContent />
    </>
  )
}
