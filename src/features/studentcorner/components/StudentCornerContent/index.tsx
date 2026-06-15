'use client'

/* eslint-disable @next/next/no-img-element */

import { useCmsPage } from '@/features/pages/hooks'
import { InnerPageShell } from '@/components/shared/InnerPageShell'
import { QuickSideNav } from '@/features/pages/components/QuickSideNav'

interface Props {
  label: string
  endpoint: string
  fallbackBg: string
}

function PostsSkeleton() {
  return (
    <>
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}`}</style>
      <div className="row">
        {[0, 1, 2].map((i) => (
          <div key={i} className="col-12 col-sm-6 col-md-4 mb-4">
            <div style={{ borderRadius: '1rem', overflow: 'hidden', boxShadow: '0 4px 8px rgba(0,0,0,.1)' }}>
              <div style={{ height: 200, background: '#e0e0e0', animation: 'pulse 1.5s ease-in-out infinite' }} />
              <div style={{ padding: '1rem' }}>
                <div style={{ height: 16, borderRadius: 6, background: '#e0e0e0', marginBottom: 8, animation: 'pulse 1.5s ease-in-out infinite' }} />
                <div style={{ height: 12, width: '50%', borderRadius: 6, background: '#e0e0e0', animation: 'pulse 1.5s ease-in-out infinite' }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export function StudentCornerContent({ label, endpoint, fallbackBg }: Props) {
  const { data: page, isLoading, isError } = useCmsPage(endpoint)

  const banner = page?.headerImage ?? fallbackBg

  return (
    <InnerPageShell title={label} pageBg={banner}>
      <img src="/vendor/themes/edu/img/icons/arrow-decorate.svg" alt="Edu Plan Consultants" width={216} height={322} loading="lazy" className="arrow-decorate-right" />

      <div className="container">
        <div className="about-content" style={{ display: 'flex', width: '100%', justifyContent: 'center' }}>
          <div className="about">
            <div className="title-block">
              <h1 className="title-block__header">{label}</h1>
            </div>
            <br /><br />

            <div className="about__wrap">
              <div className="paragraph">
                {isLoading ? (
                  <PostsSkeleton />
                ) : isError ? (
                  <p style={{ textAlign: 'center', padding: '2rem 0', color: '#888' }}>
                    Unable to load content right now. Please try again later.
                  </p>
                ) : (
                  <p style={{ textAlign: 'center', padding: '2rem 0', color: '#888' }}>
                    No posts available yet.
                  </p>
                )}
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
