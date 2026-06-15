import type { Metadata } from 'next'
import { PAGE_ENDPOINTS, cmsMetadata, safeGetCmsPageServer } from '@/features/pages/api'
import { ReachUsContent } from '@/features/contact/components/ReachUsContent'

const FALLBACK: Metadata = {
  title: 'Reach Us - Edu Plan Consultants',
  description: 'Get in touch with Edu Plan Consultants for expert education counselling and admissions guidance.',
}

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(PAGE_ENDPOINTS.reachUs, FALLBACK)
}

export default async function ReachUsPage() {
  const page = await safeGetCmsPageServer(PAGE_ENDPOINTS.reachUs)
  return (
    <>
      {page?.schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(page.schema) }}
        />
      )}
      <ReachUsContent />
    </>
  )
}
