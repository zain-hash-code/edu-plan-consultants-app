/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next'
import { InnerPageShell } from '@/components/shared/InnerPageShell'
import { QuickSideNav } from '@/features/pages/components/QuickSideNav'
import { COUNTRIES } from '@/features/mbbs/data'

/** 1:1 port of resources/views/frontend/consultant/country.blade.php
 *  Route: /mbbs/abroad */

export const metadata: Metadata = {
  title: 'MBBS Abroad — Top Medical Universities | Edu Plan Consultants',
  description: 'Study MBBS abroad with NMC approved universities in Bangladesh, Russia, Uzbekistan, Iran, China, Kyrgyzstan and more.',
}

export default function MbbsAbroadPage() {
  return (
    <InnerPageShell title="MBBS Abroad" pageBg="/images/innerbanner1.jpg">
      <div className="container">
        <div className="about-content" style={{ display: 'flex', width: '100%', justifyContent: 'center' }}>
          <div className="about">
            <div className="about__wrap">
              <div className="about-text">
                <div className="paragraph">
                  <div className="universities_head_list cus_course_mob_list">
                    {COUNTRIES.map((c) => (
                      <div key={c.id} className="universities_item">
                        <div className="container_thumbnail">
                          <div className="container_thumbnail_help">
                            <img
                              width={1308}
                              height={536}
                              src={c.thumbnail ?? '/images/innerbanner1.jpg'}
                              className="attachment-post-thumbnail size-post-thumbnail wp-post-image"
                              alt={`Edu plan Consultants-${c.name}`}
                              loading="lazy"
                              sizes="(max-width: 1308px) 100vw, 1308px"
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
                    ))}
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
