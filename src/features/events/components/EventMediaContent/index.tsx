'use client'

/* eslint-disable @next/next/no-img-element */

import { useCmsPage } from '@/features/pages/hooks'
import { PAGE_ENDPOINTS } from '@/features/pages/api'
import { InnerPageShell } from '@/components/shared/InnerPageShell'
import { QuickSideNav } from '@/features/pages/components/QuickSideNav'
import { replaceDateTokens } from '@/lib/replaceDateTokens'

const FALLBACK_BANNER = '/images/innerbanner1.jpg'

function EventMediaSkeleton() {
  return (
    <>
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}`}</style>
      <div style={{ padding: '1.5rem 0' }}>
        {[90, 75, 85].map((w, i) => (
          <div key={i} style={{ width: `${w}%`, height: 14, borderRadius: 6, background: '#e0e0e0', marginBottom: 12, animation: 'pulse 1.5s ease-in-out infinite' }} />
        ))}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ flex: '1 1 260px', height: 220, borderRadius: 12, background: '#e0e0e0', animation: 'pulse 1.5s ease-in-out infinite' }} />
          ))}
        </div>
      </div>
    </>
  )
}

export function EventMediaContent() {
  const { data: page, isLoading, isError } = useCmsPage(PAGE_ENDPOINTS.eventMedia)

  const banner = page?.headerImage ?? FALLBACK_BANNER

  return (
    <InnerPageShell title="Events / Media" pageBg={banner}>
      <style>{`
        @media (max-width:767px){.row .col-12 .col-md-4{width:100%!important;}.col-md-4{max-width:100%!important;flex:0 0 100%!important;margin-right:auto;}}
        @media (min-width:768px){.row .col-12{width:auto;}}
      `}</style>

      <img src="/vendor/themes/edu/img/icons/arrow-decorate.svg" alt="Edu Plan Consultants" width={216} height={322} loading="lazy" className="arrow-decorate-right" />

      <div className="container">
        <div className="about-content" style={{ display: 'flex', width: '100%', justifyContent: 'center' }}>
          <div className="about">
            <div className="title-block" />
            <br /><br />

            <div className="about__wrap">
              <div>
                <div className="paragraph">
                  {isLoading ? (
                    <EventMediaSkeleton />
                  ) : isError ? (
                    <p style={{ textAlign: 'center', padding: '2rem 0', color: '#888' }}>
                      Unable to load content right now. Please try again later.
                    </p>
                  ) : (
                    <>
                      {page?.description && (
                        <div
                          className="ck-content"
                          style={{ marginBottom: '1.5rem' }}
                          dangerouslySetInnerHTML={{ __html: replaceDateTokens(page.description) }}
                        />
                      )}
                      <p style={{ textAlign: 'center', padding: '2rem 0', color: '#888' }}>
                        No events available yet.
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div>
            <QuickSideNav />
          </div>
        </div>
      </div>
    </InnerPageShell>
  )
}
