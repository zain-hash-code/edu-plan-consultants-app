import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Header } from '@/components/shared/Header'
import { Footer } from '@/components/shared/Footer'
import { AdmissionDialog } from '@/components/shared/AdmissionDialog'
import { WhatsAppChat } from '@/components/shared/WhatsAppChat'
import { CmsPageContent } from '@/features/pages/components/CmsPageContent'
import { endpointForSlug, cmsMetadata, safeGetCmsPageServer } from '@/features/pages/api'

interface Props {
  params: Promise<{ slug: string }>
}

const prettify = (slug: string) => decodeURIComponent(slug).replace(/-/g, ' ')

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const endpoint = endpointForSlug(slug)
  const fallbackMeta: Metadata = {
    title: `${prettify(slug)} - Edu Plan Consultants`,
  }
  if (!endpoint) return fallbackMeta
  return cmsMetadata(endpoint, fallbackMeta)
}

export default async function CmsPage({ params }: Props) {
  const { slug } = await params
  const endpoint = endpointForSlug(slug)

  if (!endpoint) notFound()

  // Fetch server-side only for schema JSON-LD injection.
  // Next.js deduplicates this fetch with the one inside cmsMetadata above.
  const page = endpoint ? await safeGetCmsPageServer(endpoint) : null

  return (
    <>
      {page?.schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(page.schema) }}
        />
      )}
      <Header />
      <CmsPageContent slug={slug} />
      <Footer />
      <AdmissionDialog />
      <WhatsAppChat />
    </>
  )
}
