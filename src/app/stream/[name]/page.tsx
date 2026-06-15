/* eslint-disable @next/next/no-img-element */
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { InnerPageShell } from '@/components/shared/InnerPageShell'
import { AdmissionBanner } from '@/components/shared/AdmissionBanner'
import { QuickSideNav } from '@/features/pages/components/QuickSideNav'
import { getStream } from '@/features/streams/api'
import { listCourses } from '@/features/courses/api'

interface Props {
  params: Promise<{ name: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params
  const stream = await getStream(name).catch(() => null)
  if (!stream) return { title: `${decodeURIComponent(name)} - Edu Plan Consultants` }
  return {
    title: stream.seo_title ?? `${stream.name} - Edu Plan Consultants`,
    description: stream.seo_description ?? stream.subtext ?? undefined,
    ...(stream.seo_metakeyword ? { keywords: stream.seo_metakeyword } : {}),
  }
}

export default async function StreamCoursesPage({ params }: Props) {
  const { name } = await params

  const stream = await getStream(name).catch(() => null)
  if (!stream) return notFound()

  const coursesData = await listCourses({ stream_slug: name, per_page: 500 }).catch(() => ({ items: [] }))
  const courses = coursesData.items
  const banner = stream.pageheader ?? stream.hero_img ?? stream.picture ?? '/images/innerbanner1.jpg'

  return (
    <InnerPageShell title={stream.name} pageBg={banner}>
      <div className="container">
        <div className="about-content" style={{ display: 'flex', width: '100%', justifyContent: 'center' }}>
          <div className="about">
            <div>
              <AdmissionBanner pageTitle={stream.name} />
            </div>

            <div className="about__wrap">
              <div className="about-text">
                <div className="paragraph">
                  {courses.length > 0 ? (
                    <div className="universities_head_list cus_course_mob_list">
                      {courses.map((c) => (
                        <div key={c.id} className="universities_item">
                          <div className="container_thumbnail">
                            <div className="container_thumbnail_help">
                              <img
                                width={1308}
                                height={536}
                                src={c.picture ?? c.thumbnil_img ?? c.hero_img ?? '/images/innerbanner1.jpg'}
                                alt={c.title}
                                className="attachment-post-thumbnail size-post-thumbnail wp-post-image"
                                loading="lazy"
                                sizes="(max-width: 1308px) 100vw, 1308px"
                              />
                            </div>
                          </div>
                          <div className="slider-item__content">
                            <div className="slider-item__header_container">
                              <h2 className="slider-item__header" style={{ alignItems: 'self-start' }}>
                                {c.title}
                              </h2>
                            </div>

                            <div className="line line--slide-item" style={{ marginTop: 15 }}>
                              <span className="line-country">
                                <span style={{ marginLeft: '5%', marginRight: '5%' }}>{stream.name}</span>
                              </span>
                            </div>
                            <br />
                            <br />
                            <a
                              href={`/stream/${stream.slug}/${c.slug}`}
                              className="btn slider-item__btn"
                            >
                              View Course →
                            </a>
                          </div>
                        </div>
                      ))}
                      <br />
                    </div>
                  ) : (
                    <p style={{ textAlign: 'center', padding: '2rem 0', color: '#888' }}>
                      No courses available for this stream yet.
                    </p>
                  )}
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
