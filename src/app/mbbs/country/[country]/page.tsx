/* eslint-disable @next/next/no-img-element */
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { InnerPageShell } from '@/components/shared/InnerPageShell'
import { QuickSideNav } from '@/features/pages/components/QuickSideNav'
import { COUNTRIES } from '@/features/mbbs/data'
import { replaceDateTokens } from '@/lib/replaceDateTokens'

/** 1:1 port of resources/views/frontend/consultant/countryview.blade.php
 *  Reached via the rewrite in next.config.ts: /MBBS-In-{country} → /mbbs/country/{country} */

interface Props {
  params: Promise<{ country: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params
  const c = COUNTRIES.find((x) => x.slug === `MBBS-In-${country}`)
  if (!c) return { title: 'Country Not Found' }
  return {
    title: c.seo_title,
    description: c.seo_description,
  }
}

export default async function CountryViewPage({ params }: Props) {
  const { country } = await params
  const c = COUNTRIES.find((x) => x.slug === `MBBS-In-${country}`)
  if (!c) notFound()

  return (
    <InnerPageShell title={c.name} pageBg={c.hero ?? c.thumbnail ?? '/images/innerbanner1.jpg'}>
      <div className="container">
        <div className="about-content" style={{ display: 'flex', width: '100%', justifyContent: 'center' }}>
          <div className="about">
            <div className="about__wrap">
              <div className="about_text">
                <div
                  className="ck-content"
                  dangerouslySetInnerHTML={{ __html: replaceDateTokens(c.description) }}
                />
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
