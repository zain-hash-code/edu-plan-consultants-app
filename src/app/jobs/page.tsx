import type { Metadata } from 'next'
import { PAGE_ENDPOINTS, cmsMetadata, safeGetCmsPageServer } from '@/features/pages/api'
import { CmsListingPage } from '@/features/pages/components/CmsListingPage'

const ENDPOINT = PAGE_ENDPOINTS.jobs
const FALLBACK: Metadata = { title: 'Jobs - Edu Plan Consultants' }

export const generateMetadata = (): Promise<Metadata> => cmsMetadata(ENDPOINT, FALLBACK)

export default async function JobsPage() {
  const page = await safeGetCmsPageServer(ENDPOINT)
  return (
    <>
      {page?.schema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(page.schema) }} />
      )}
      <CmsListingPage endpoint={ENDPOINT} title="Jobs" />
    </>
  )
}
