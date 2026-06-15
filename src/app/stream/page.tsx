/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next'
import { InnerPageShell } from '@/components/shared/InnerPageShell'
import { QuickSideNav } from '@/features/pages/components/QuickSideNav'
import { STREAMS } from '@/features/streams/data'

/** 1:1 port of resources/views/frontend/consultant/stream.blade.php */

export const metadata: Metadata = {
  title: 'Courses - Edu Plan Consultants',
  description: 'Explore all courses offered through Edu Plan Consultants — Medical, Engineering, Arts, Science, Management, Commerce and more.',
}

export default function StreamPage() {
  return (
    <InnerPageShell title="Courses" pageBg="/images/innerbanner1.jpg">
      <div className="container">
        <div className="about-content">
          <div className="about">
            <div className="about__wrap">
              <div className="about-text">
                <div className="paragraph">
                  <div className="universities_head_list" id="myurl" style={{ justifyContent: 'center' }}>
                    {STREAMS.map((s) => (
                      <div key={s.id} className="universities_item">
                        <a href={`/stream/${s.name.replace(/\s+/g, '-')}`}>
                          <div className="container_thumbnail">
                            <div className="container_thumbnail_help">
                              <img
                                width={1308}
                                height={536}
                                src={s.icon}
                                alt="EPC"
                                className="attachment-post-thumbnail size-post-thumbnail wp-post-image"
                                loading="lazy"
                                sizes="(max-width: 1308px) 100vw, 1308px"
                              />
                            </div>
                            <div className="centered">
                              <span style={{ marginLeft: '5%', marginRight: '5%' }}>{s.name}</span>
                            </div>
                          </div>
                        </a>
                        <br />
                      </div>
                    ))}
                  </div>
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
