import { cache } from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { InnerPageShell } from '@/components/shared/InnerPageShell'
import { CmsStyle } from '@/components/shared/CmsStyle'
import { getUniversityPageData, getUniversityCss } from '@/features/mbbs/api'
import { replaceDateTokens } from '@/lib/replaceDateTokens'

interface Props {
  params: Promise<{ country: string; university: string }>
}

// Cached per-request so generateMetadata and the page share one fetch chain.
const getData = cache((country: string, university: string) =>
  getUniversityPageData(country, university),
)
const getCss = cache(() => getUniversityCss())

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country, university } = await params
  const data = await getData(country, university)
  if (!data) return { title: 'University Not Found' }

  const canonical = `/mbbs-in-${country}/${university}`
  const title = replaceDateTokens(data.seoTitle ?? `${data.name} | Edu Plan Consultants`)
  const description = data.seoDescription ? replaceDateTokens(data.seoDescription) : undefined
  const ogImage = data.seoOgImage ?? data.hero

  return {
    title,
    description,
    ...(data.seoKeywords ? { keywords: data.seoKeywords } : {}),
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  }
}

export default async function UniversityDetailPage({ params }: Props) {
  const { country, university } = await params
  const [data, css] = await Promise.all([getData(country, university), getCss()])
  if (!data) notFound()

  // The scoped CSS targets `.mbbs-universities-wrap`; wrap the body unless the
  // content already provides that wrapper.
  const hasWrap = data.description.includes('mbbs-universities-wrap')
  const contentClass = hasWrap ? 'ck-content' : 'mbbs-universities-wrap ck-content'

  return (
    <>
      <CmsStyle css={css} />
      {data.schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data.schema) }}
        />
      )}

      <InnerPageShell title={data.name} pageBg={data.hero ?? '/images/innerbanner1.jpg'}>
        <div className="container">
          <div className="about-content" style={{ display: 'flex', width: '100%', justifyContent: 'center' }}>
            <div className="about" style={{ width: '100%' }}>
              <div className="about__wrap">
                <div
                  className={contentClass}
                  dangerouslySetInnerHTML={{ __html: replaceDateTokens(data.description) }}
                />

                {data.faqs.length > 0 && (
                  <div className="mbbs-universities-wrap" style={{ marginTop: '2rem' }}>
                    <div className="ck-content">
                      <h2>Frequently Asked Questions</h2>
                      {data.faqs.map((f) => (
                        <details key={f.id} style={{ margin: '0.5rem 0', borderBottom: '1px solid #e4ebf4', paddingBottom: '0.5rem' }}>
                          <summary style={{ cursor: 'pointer', fontWeight: 600 }}>{f.question}</summary>
                          <div
                            style={{ marginTop: '0.5rem' }}
                            dangerouslySetInnerHTML={{ __html: replaceDateTokens(f.answer) }}
                          />
                        </details>
                      ))}
                    </div>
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
