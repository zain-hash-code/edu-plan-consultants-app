import { cache } from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Header } from '@/components/shared/Header'
import { Footer } from '@/components/shared/Footer'
import { AdmissionDialog } from '@/components/shared/AdmissionDialog'
import { WhatsAppChat } from '@/components/shared/WhatsAppChat'
import { InnerPageShell } from '@/components/shared/InnerPageShell'
import { CmsStyle } from '@/components/shared/CmsStyle'
import { NeetUgContent } from '@/features/neetug/components/NeetUgContent'
import { getNeetUgByPath } from '@/features/neetug/api/detail'
import { getCourseDetail, getCourseCss } from '@/features/courses/api'
import { CmsPageContent } from '@/features/pages/components/CmsPageContent'
import { endpointForSlug, cmsMetadata, safeGetCmsPageServer } from '@/features/pages/api'
import { getCombinedCmsCss, type CmsCssKey } from '@/lib/cms-css'
import { replaceDateTokens } from '@/lib/replaceDateTokens'

// Cached per-request so generateMetadata and the page share one fetch.
const getCourse = cache((slug: string) => getCourseDetail(slug))
const getCourseStyles = cache(() => getCourseCss())

/** Course paths — exactly 2 segments, e.g. `/vocational-courses/diploma-...`. */
function isCoursePath(segments: string[]): boolean {
  return segments.length === 2 && !segments[0].startsWith('mbbs-in-')
}

/** NEET UG CSS = base + the level matching the segment depth. */
const NEET_LEVEL_CSS: Record<number, CmsCssKey> = {
  1: 'neet-ug/pages',
  2: 'neet-ug/states',
  3: 'neet-ug/state-content-pages',
}
const getNeetUgStyles = cache((depth: number) =>
  getCombinedCmsCss('neet-ug', NEET_LEVEL_CSS[depth] ?? 'neet-ug/pages'),
)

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

  if (isCoursePath(slug)) {
    const detail = await getCourse(slug[1])
    if (!detail || (detail.streamSlug && detail.streamSlug !== slug[0])) return {}
    const canonical = `/${slug[0]}/${slug[1]}`
    const title = replaceDateTokens(detail.seoTitle ?? `${detail.title} | Edu Plan Consultants`)
    const description = detail.seoDescription ? replaceDateTokens(detail.seoDescription) : undefined
    const ogImage = detail.seoOgImage ?? detail.banner
    return {
      title,
      description,
      ...(detail.seoKeywords ? { keywords: detail.seoKeywords } : {}),
      alternates: { canonical },
      openGraph: {
        title,
        description,
        url: canonical,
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
    const [detail, css] = await Promise.all([
      getNeetUgByPath(slug),
      getNeetUgStyles(slug.length),
    ])
    if (!detail) notFound()

    return (
      <>
        <CmsStyle css={css} />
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

  if (isCoursePath(slug)) {
    const detail = await getCourse(slug[1])
    if (!detail || (detail.streamSlug && detail.streamSlug !== slug[0])) notFound()
    const css = await getCourseStyles()

    return (
      <>
        <CmsStyle css={css} />
        {detail.schema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(detail.schema) }}
          />
        )}
        <InnerPageShell title={detail.title} pageBg={detail.banner ?? '/images/innerbanner1.jpg'}>
          <div className="container">
            <div className="about-content" style={{ display: 'flex', width: '100%', justifyContent: 'center' }}>
              <div className="about" style={{ width: '100%' }}>
                <div className="about__wrap">
                  <div
                    className="ck-content course-detail"
                    dangerouslySetInnerHTML={{ __html: replaceDateTokens(detail.description) }}
                  />

                  {detail.faqs.length > 0 && (
                    <div className="ck-content" style={{ marginTop: '2rem' }}>
                      <h2>Frequently Asked Questions</h2>
                      {detail.faqs.map((f) => (
                        <details key={f.id} style={{ margin: '0.5rem 0', borderBottom: '1px solid #e4ebf4', paddingBottom: '0.5rem' }}>
                          <summary style={{ cursor: 'pointer', fontWeight: 600 }}>{f.question}</summary>
                          <div
                            style={{ marginTop: '0.5rem' }}
                            dangerouslySetInnerHTML={{ __html: replaceDateTokens(f.answer) }}
                          />
                        </details>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </InnerPageShell>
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
