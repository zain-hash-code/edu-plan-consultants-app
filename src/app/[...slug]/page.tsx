import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Header } from '@/components/shared/Header'
import { Footer } from '@/components/shared/Footer'
import { AdmissionDialog } from '@/components/shared/AdmissionDialog'
import { WhatsAppChat } from '@/components/shared/WhatsAppChat'
import { NeetUgContent } from '@/features/neetug/components/NeetUgContent'
import { getNeetUgByPath } from '@/features/neetug/api/detail'

interface Props {
  params: Promise<{ slug: string[] }>
}

/** Only NEET UG paths (1–3 segments, first starting with `neet-ug-`) are handled
 *  here; anything else falls through to a 404 as before. */
function isNeetUgPath(segments: string[]): boolean {
  return (
    segments.length >= 1 &&
    segments.length <= 3 &&
    segments[0].startsWith('neet-ug-')
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  if (!isNeetUgPath(slug)) return {}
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

export default async function NeetUgCatchAllPage({ params }: Props) {
  const { slug } = await params
  if (!isNeetUgPath(slug)) notFound()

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
