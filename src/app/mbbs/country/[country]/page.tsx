import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { InnerPageShell } from '@/components/shared/InnerPageShell'
import { CmsStyle } from '@/components/shared/CmsStyle'
import { QuickSideNav } from '@/features/pages/components/QuickSideNav'
import { getCountryPageData, getCountryCss } from '@/features/mbbs/api'
import { replaceDateTokens } from '@/lib/replaceDateTokens'

interface Props {
  params: Promise<{ country: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params
  const data = await getCountryPageData(`mbbs-in-${country}`)
  if (!data) return { title: 'Country Not Found' }
  return {
    title: `${data.name} 2026-27: Fees, Universities & Admission | Edu Plan Consultants`,
    description: `Complete guide to ${data.name} — fees, top universities, admission process, eligibility and FMGE data for Indian students.`,
  }
}

export default async function CountryViewPage({ params }: Props) {
  const { country } = await params
  const [data, css] = await Promise.all([
    getCountryPageData(`mbbs-in-${country}`),
    getCountryCss(),
  ])
  if (!data) notFound()

  return (
    <>
      <CmsStyle css={css} />
      <InnerPageShell title={data.name} pageBg={data.picture ?? '/images/innerbanner1.jpg'}>
      <div className="container">
        <div className="about-content" style={{ display: 'flex', width: '100%', justifyContent: 'center' }}>
          <div className="about">
            <div className="about__wrap">
              <div className="about_text">
                <div
                  className="ck-content"
                  dangerouslySetInnerHTML={{ __html: replaceDateTokens(data.description) }}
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
    </>
  )
}
