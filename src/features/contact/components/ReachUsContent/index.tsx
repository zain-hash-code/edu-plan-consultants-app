'use client'

import { useCmsPage } from '@/features/pages/hooks'
import { PAGE_ENDPOINTS } from '@/features/pages/api'
import { InnerPageShell } from '@/components/shared/InnerPageShell'
import { ContactInfo } from '../ContactInfo'

const FALLBACK_BANNER = '/images/innerbanner1.jpg'

function ContactSkeleton() {
  return (
    <>
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}`}</style>
      <div style={{ padding: '2rem 0' }}>
        <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 280, height: 320, borderRadius: 8, background: '#e0e0e0', animation: 'pulse 1.5s ease-in-out infinite' }} />
          <div style={{ flex: 1, minWidth: 280 }}>
            {[40, 20, 100, 48, 48, 48].map((h, i) => (
              <div key={i} style={{ height: h, borderRadius: 6, background: '#e0e0e0', marginBottom: 12, animation: 'pulse 1.5s ease-in-out infinite' }} />
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ flex: 1, minWidth: 140, height: 100, borderRadius: 8, background: '#e0e0e0', animation: 'pulse 1.5s ease-in-out infinite' }} />
          ))}
        </div>
      </div>
    </>
  )
}

export function ReachUsContent() {
  const { data: page, isLoading } = useCmsPage(PAGE_ENDPOINTS.reachUs)

  const banner = page?.headerImage ?? FALLBACK_BANNER

  return (
    <InnerPageShell title="Reach Us" pageBg={banner}>
      <link href="/edu/css/contact.css" rel="stylesheet" />
      <div className="container">
        <div>
          <div>
            <div className="contact-area">
              <div className="container">
                {isLoading ? <ContactSkeleton /> : <ContactInfo />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </InnerPageShell>
  )
}
