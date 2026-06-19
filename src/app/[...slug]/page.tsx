import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Header } from '@/components/shared/Header'
import { Footer } from '@/components/shared/Footer'
import { AdmissionDialog } from '@/components/shared/AdmissionDialog'
import { WhatsAppChat } from '@/components/shared/WhatsAppChat'
import { NeetUgContent } from '@/features/neetug/components/NeetUgContent'
import { getNeetUgByPath } from '@/features/neetug/api/detail'
import { CmsPageContent } from '@/features/pages/components/CmsPageContent'
import { endpointForSlug, cmsMetadata, safeGetCmsPageServer } from '@/features/pages/api'

interface Props {
  params: Promise<{ slug: string[] }>
}

/** NEET UG paths (1–3 segments, first starting with `neet-ug-`). */
function isNeetUgPath(segments: string[]): boolean {
  return (
    segments.length >= 1 &&
    segments.length <= 3 &&
    segments[0].startsWith('neet-ug-')
  )
}

/** CMS pages — single lowercase segment, e.g. `/about-epc`, `/visa-assistance`. */
function cmsEndpointForPath(segments: string[]): string | null {
  if (segments.length !== 1) return null
  return endpointForSlug(segments[0])
}

const prettify = (slug: string) => decodeURIComponent(slug).replace(/-/g, ' ')

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params

  if (isNeetUgPath(slug)) {
    const detail = await getNeetUgByPath(slug)
    if (!detail) return {}
    const ogImage = detail.metaOgImage ?? detail.banner
    return {
      title: detail.metaTitle ?? detail.title,
      description: detail.metaDescription ?? undefined,
      ...(detail.metaKeywords ? { keywords: detail.metaKeywords } : {}),
      ...(detail.frontendUrl ? { alternates: { canonical: detail.frontendUrl } } : {}),
      openGraph: {
        title: detail.metaTitle ?? detail.title,
        description: detail.metaDescription ?? undefined,
        ...(detail.frontendUrl ? { url: detail.frontendUrl } : {}),
        ...(ogImage ? { images: [ogImage] } : {}),
      },
    }
  }

  const cmsEndpoint = cmsEndpointForPath(slug)
  if (cmsEndpoint) {
    const fallbackMeta: Metadata = { title: `${prettify(slug[0])} - Edu Plan Consultants` }
    return cmsMetadata(cmsEndpoint, fallbackMeta)
  }

  return {}
}

export default async function CatchAllPage({ params }: Props) {
  const { slug } = await params

  if (isNeetUgPath(slug)) {
    const detail = await getNeetUgByPath(slug)
    if (!detail) notFound()

    return (
      <>
        {detail.schema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(detail.schema) }}
          />
        )}
        <Header />
        <NeetUgContent
          title={detail.title}
          banner={detail.banner}
          html={detail.html}
          faqs={detail.faqs}
        />
        <Footer />
        <AdmissionDialog />
        <WhatsAppChat />
      </>
    )
  }

  const cmsEndpoint = cmsEndpointForPath(slug)
  if (cmsEndpoint) {
    // Fetch server-side only for schema JSON-LD injection.
    // Next.js deduplicates this fetch with the one inside cmsMetadata above.
    const page = await safeGetCmsPageServer(cmsEndpoint)

    return (
      <>
        {page?.schema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(page.schema) }}
          />
        )}
        <Header />
        <CmsPageContent slug={slug[0]} />
        <Footer />
        <AdmissionDialog />
        <WhatsAppChat />
      </>
    )
  }

  notFound()
}
