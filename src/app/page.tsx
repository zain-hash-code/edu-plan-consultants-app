import type { Metadata } from 'next'
import { HomePageClient } from '@/features/home/components/HomePageClient'
import { PAGE_ENDPOINTS, cmsMetadata, safeGetCmsPageServer } from '@/features/pages/api'

const FALLBACK: Metadata = {
  title: 'Edu Plan Consultants - Best Education Consultants in J&K',
  description: 'Edu Plan Consultants offers expert guidance for studying abroad, MBBS abroad, university selection, visa assistance, and scholarships.',
  keywords: 'Edu Plan Consultants, MBBS Abroad, Education Consultant Srinagar, Study Abroad J&K',
}

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(PAGE_ENDPOINTS.homePage, FALLBACK)
}

export default async function HomePage() {
  const page = await safeGetCmsPageServer(PAGE_ENDPOINTS.homePage)

  return (
    <>
      {page?.schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(page.schema) }}
        />
      )}
      <HomePageClient />
    </>
  )
}
