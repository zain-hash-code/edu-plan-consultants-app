/* eslint-disable @next/next/no-img-element */
'use client'

import { useCmsPage } from '../../hooks'
import { HeroPage } from '../HeroPage'
import { QuickSideNav } from '../QuickSideNav'
import { replaceDateTokens } from '@/lib/replaceDateTokens'
import { endpointForSlug } from '../../api'

interface Props {
  slug: string
}

const prettify = (slug: string) => decodeURIComponent(slug).replace(/-/g, ' ')
const FALLBACK_BANNER = '/images/innerbanner1.jpg'

export function CmsPageContent({ slug }: Props) {
  const endpoint = endpointForSlug(slug)
  const { data: page, isLoading } = useCmsPage(endpoint ?? undefined)

  const title = page?.name ?? prettify(slug)
  const banner = page?.headerImage ?? FALLBACK_BANNER
  const description = page?.description ?? null
  const faqs = page?.faqs ?? []

  return (
    <>
      <HeroPage title={title} pageBg={banner} />

      <section className="about-section single_page only_page">
        <div className="rectangle-decorate-block">
          <img className="rectangle-decorate-block__arr-transparent" src="/vendor/themes/edu/img/icons/arr-decorateTranspatent.svg" alt="Edu Plan Consultants" loading="lazy" />
          <img className="rectangle-decorate-block__arr-white" src="/vendor/themes/edu/img/icons/arr-decorateWhiteOpacity.svg" alt="Edu Plan Consultants" loading="lazy" />
          <div className="rectangle-decorate-block__red" />
          <div className="rectangle-decorate-block__transparent" />
        </div>
        <div className="square-decorate" />
        <div className="square-decorate square-decorate--transparent" />
        <img src="/vendor/themes/edu/img/icons/arr-decorate-grey.svg" alt="Edu Plan Consultants" loading="lazy" className="arrow-decorate" />
        <div className="diamond-decorate diamond-decorate--blue">
          <div className="diamond-decorate-transparent" />
        </div>

        <div className="container">
          <div className="about-content" style={{ display: 'flex', width: '100%', justifyContent: 'center' }}>
            <div className="about">
              <div className="about__wrap">
                {isLoading ? (
                  <div style={{ padding: '1rem 0' }}>
                    <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}`}</style>
                    {[100, 90, 95, 80, 88, 70].map((w, i) => (
                      <div key={i} style={{ width: `${w}%`, height: 14, borderRadius: 6, background: '#e0e0e0', marginBottom: 12, animation: 'pulse 1.5s ease-in-out infinite' }} />
                    ))}
                    <div style={{ width: '60%', height: 14, borderRadius: 6, background: '#e0e0e0', marginTop: 24, marginBottom: 12, animation: 'pulse 1.5s ease-in-out infinite' }} />
                    {[85, 75, 90].map((w, i) => (
                      <div key={`b${i}`} style={{ width: `${w}%`, height: 14, borderRadius: 6, background: '#e0e0e0', marginBottom: 12, animation: 'pulse 1.5s ease-in-out infinite' }} />
                    ))}
                  </div>
                ) : description ? (
                  <div
                    className="ck-content"
                    dangerouslySetInnerHTML={{ __html: replaceDateTokens(description) }}
                  />
                ) : !endpoint ? (
                  <p style={{ textAlign: 'center', padding: '2rem 0' }}>
                    Content for this page is coming soon.
                  </p>
                ) : (
                  <p style={{ textAlign: 'center', padding: '2rem 0' }}>
                    We&rsquo;re unable to load this content right now. Please try again later.
                  </p>
                )}

                {faqs.length > 0 && (
                  <div className="ck-content" style={{ marginTop: '1.5rem' }}>
                    {faqs.map((f) => (
                      <details key={f.id} style={{ marginBottom: '0.75rem' }}>
                        <summary style={{ cursor: 'pointer', fontWeight: 600 }}>{f.question}</summary>
                        <div dangerouslySetInnerHTML={{ __html: replaceDateTokens(f.answer) }} />
                      </details>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div>
              <QuickSideNav />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
