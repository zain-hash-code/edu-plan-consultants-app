/* eslint-disable @next/next/no-img-element */
import { HeroPage } from '@/features/pages/components/HeroPage'
import { replaceDateTokens } from '@/lib/replaceDateTokens'
import type { NeetUgDetailFaq } from '@/features/neetug/api/detail'

const FALLBACK_BANNER = '/images/innerbanner1.jpg'

interface Props {
  title: string
  banner: string | null
  html: string | null
  faqs: NeetUgDetailFaq[]
}

/**
 * Renders a NEET UG page/state/category body — same layout as the CMS content
 * pages (hero banner + `.ck-content` HTML + FAQ accordion). Server component:
 * the HTML is rendered directly, no client data fetching.
 */
export function NeetUgContent({ title, banner, html, faqs }: Props) {
  return (
    <>
      <HeroPage title={title} pageBg={banner ?? FALLBACK_BANNER} />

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
                {html ? (
                  <div
                    className="ck-content"
                    dangerouslySetInnerHTML={{ __html: replaceDateTokens(html) }}
                  />
                ) : (
                  <p style={{ textAlign: 'center', padding: '2rem 0' }}>
                    Content for this page is coming soon.
                  </p>
                )}

                {faqs.length > 0 && (
                  <div className="ck-content" style={{ marginTop: '1.5rem' }}>
                    {faqs.map((f, i) => (
                      <details key={f.id ?? i} style={{ marginBottom: '0.75rem' }}>
                        <summary style={{ cursor: 'pointer', fontWeight: 600 }}>{f.question}</summary>
                        <div dangerouslySetInnerHTML={{ __html: replaceDateTokens(f.answer) }} />
                      </details>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
