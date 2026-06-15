'use client'

import { useCmsPage } from '@/features/pages/hooks'
import { PAGE_ENDPOINTS } from '@/features/pages/api'
import { InnerPageShell } from '@/components/shared/InnerPageShell'
import { QuickSideNav } from '@/features/pages/components/QuickSideNav'
import { replaceDateTokens } from '@/lib/replaceDateTokens'

const FALLBACK_BANNER = '/images/innerbanner1.jpg'

export function PhotoGalleryContent() {
  const { data: page, isLoading } = useCmsPage(PAGE_ENDPOINTS.photoGallery)

  const title = page?.name ?? 'Photo Gallery'
  const banner = page?.headerImage ?? FALLBACK_BANNER

  return (
    <InnerPageShell title={title} pageBg={banner}>
      <div className="container">
        <div className="row">
          <div className="col-12 col-sm-12 col-md-9 col-lg-9 col-xl-9">
            {isLoading ? (
              <>
                <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}`}</style>
                <div style={{ padding: '1.5rem 0 1rem' }}>
                  {[80, 65, 72].map((w, i) => (
                    <div key={i} style={{ width: `${w}%`, height: 13, borderRadius: 6, background: '#e0e0e0', marginBottom: 10, animation: 'pulse 1.5s ease-in-out infinite' }} />
                  ))}
                </div>
              </>
            ) : page?.description ? (
              <div
                className="ck-content"
                style={{ marginBottom: '1.5rem' }}
                dangerouslySetInnerHTML={{ __html: replaceDateTokens(page.description) }}
              />
            ) : null}

            <div className="gallery-area py-120">
              {!isLoading && (
                <p style={{ textAlign: 'center', padding: '2rem 0', color: '#888' }}>
                  No photos available yet.
                </p>
              )}
            </div>
          </div>

          <div className="col-12 col-sm-12 col-md-3 col-lg-3 col-xl-3" style={{ display: 'flex', width: '100%', justifyContent: 'center' }}>
            <QuickSideNav />
          </div>
        </div>
      </div>
    </InnerPageShell>
  )
}
