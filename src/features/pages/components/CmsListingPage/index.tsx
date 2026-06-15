import { InnerPageShell } from '@/components/shared/InnerPageShell'
import { QuickSideNav } from '@/features/pages/components/QuickSideNav'
import { safeGetCmsPageServer } from '../../api'

export async function CmsListingPage({ endpoint, title }: { endpoint: string; title: string }) {
  const page = await safeGetCmsPageServer(endpoint)

  return (
    <>
      {page?.schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(page.schema) }}
        />
      )}
      <InnerPageShell title={title} pageBg={page?.headerImage ?? '/images/innerbanner1.jpg'}>
        <div className="container">
          <div className="about-content" style={{ display: 'flex', width: '100%', justifyContent: 'center' }}>
            <div className="about">
              <div className="about__wrap">
                <p style={{ textAlign: 'center', padding: '2rem 0' }}>
                  {title} will be available here soon.
                </p>
              </div>
            </div>
            <div>
              <QuickSideNav />
            </div>
          </div>
        </div>
      </InnerPageShell>
    </>
  )
}
