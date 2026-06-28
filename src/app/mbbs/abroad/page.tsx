/* eslint-disable @next/next/no-img-element */
'use client'

import { InnerPageShell } from '@/components/shared/InnerPageShell'
import { QuickSideNav } from '@/features/pages/components/QuickSideNav'
import { useMbbsAbroadCountries } from '@/features/mbbs/hooks'

const FALLBACK_IMG = '/images/innerbanner1.jpg'

const CSS = `
@keyframes ma-pulse { 0%,100%{opacity:1} 50%{opacity:.45} }
.ma-skel { background: #e8ecf4; animation: ma-pulse 1.5s ease-in-out infinite; }
.ma-skel-img  { height: 160px; }
.ma-skel-line { height: 14px; border-radius: 6px; margin: 10px 12px 6px; }
.ma-skel-btn  { height: 32px; border-radius: 4px; margin: 6px 12px 12px; width: 40%; }
`

function SkeletonCard() {
  return (
    <div className="universities_item">
      <div className="container_thumbnail">
        <div className="container_thumbnail_help ma-skel ma-skel-img" />
      </div>
      <div className="slider-item__content">
        <div className="ma-skel ma-skel-line" style={{ width: '70%' }} />
        <div className="ma-skel ma-skel-btn" />
      </div>
    </div>
  )
}

export default function MbbsAbroadPage() {
  const { data: countries, isLoading, isError } = useMbbsAbroadCountries()

  return (
    <InnerPageShell title="MBBS Abroad" pageBg={FALLBACK_IMG}>
      <style>{CSS}</style>
      <div className="container">
        <div className="about-content" style={{ display: 'flex', width: '100%', justifyContent: 'center' }}>
          <div className="about">
            <div className="about__wrap">
              <div className="about-text">
                <div className="paragraph">
                  <div className="universities_head_list cus_course_mob_list">

                    {isLoading ? (
                      Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
                    ) : isError ? (
                      <p style={{ color: '#8a93a6', padding: '2rem 0' }}>
                        Unable to load countries. Please try again later.
                      </p>
                    ) : !countries || countries.length === 0 ? (
                      <p style={{ color: '#8a93a6', padding: '2rem 0' }}>No countries available yet.</p>
                    ) : (
                      countries.map((c) => (
                        <div key={c.id} className="universities_item">
                          <div className="container_thumbnail">
                            <div className="container_thumbnail_help">
                              <img
                                width={1308}
                                height={536}
                                src={c.picture ?? FALLBACK_IMG}
                                className="attachment-post-thumbnail size-post-thumbnail wp-post-image"
                                alt={`Edu Plan Consultants - ${c.name}`}
                                loading="lazy"
                                sizes="(max-width: 1308px) 100vw, 1308px"
                                onError={(e) => { (e.target as HTMLImageElement).src = FALLBACK_IMG }}
                              />
                            </div>
                          </div>
                          <div className="slider-item__content">
                            <div className="slider-item__header_container">
                              <h2 className="slider-item__header" style={{ alignItems: 'self-start' }}>
                                {c.name}
                              </h2>
                            </div>
                            <a href={`/${c.slug}`} rel="canonical" className="btn slider-item__btn">
                              View Country →
                            </a>
                          </div>
                        </div>
                      ))
                    )}

                    <br />
                  </div>
                </div>
                <br />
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
