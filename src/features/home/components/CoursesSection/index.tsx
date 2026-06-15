'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { useHomeCourses } from '../../hooks'
import type { HomeCourse, HomeCourseStream } from '../../types'

/* eslint-disable @next/next/no-img-element */

export function CoursesSection() {
  const { data, isLoading } = useHomeCourses()
  const [activeStreamId, setActiveStreamId] = useState<number | null>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  const streams: HomeCourseStream[] = data?.streams ?? []

  const courses: HomeCourse[] =
    activeStreamId === null
      ? (data?.featured_courses ?? [])
      : (streams.find((s) => s.id === activeStreamId)?.courses ?? [])

  const scrollBy = (dir: 'prev' | 'next') => {
    if (!trackRef.current) return
    const step = 280
    trackRef.current.scrollBy({ left: dir === 'next' ? step : -step, behavior: 'smooth' })
  }

  const switchFilter = (streamId: number | null) => {
    setActiveStreamId(streamId)
    trackRef.current?.scrollTo({ left: 0 })
  }

  const courseHref = (course: HomeCourse) => {
    const sName = (course.streamName ?? '').replace(/\s+/g, '-')
    const cName = course.title.replace(/\s+/g, '-')
    return `/stream/${sName}/${cName}`
  }

  return (
    <section className="courses">
      <div className="title-block container">
        <img
          src="/vendor/themes/edu/img/icons/dots-decorate-blue.svg"
          alt="Edu Plan Consultants"
          loading="lazy"
          className="dots-decorate"
        />
        <h3 className="title-block__header">COURSES AVAILABLE</h3>
        <div className="line"><span className="line-circle" /></div>
        <p className="title-block__info">Choose course to study in World top University/Collage.</p>
        <div className="line"><span className="line-circle" /></div>
      </div>

      <div className="cour__contents">
        <div
          ref={trackRef}
          className="slider-wrap courses__slider"
          style={{
            display: 'flex',
            overflowX: 'auto',
            scrollbarWidth: 'none',
            paddingTop: '4.375rem',
            paddingBottom: '1.5rem',
          }}
        >
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="slider-item js-slider-item-courses" style={{ flexShrink: 0, width: '15rem' }}>
                  <div className="js-slider-item-universities_container_thumbnail" style={{ background: '#eee' }} />
                  <div className="slider-item__content">
                    <div className="slider-item__header" style={{ display: 'block', height: '3.25rem' }}>
                      <h4 style={{ background: '#ddd', height: 16, borderRadius: 4 }} />
                    </div>
                  </div>
                </div>
              ))
            : courses.map((course) => (
                <div key={course.id} className="slider-item js-slider-item-courses" style={{ flexShrink: 0, width: '15rem' }}>
                  <div className="js-slider-item-universities_container_thumbnail">
                    <div className="js-slider-item-universities_container_thumbnail_for_post" style={{ position: 'relative' }}>
                      {course.picture ? (
                        <img
                          width={1308}
                          height={536}
                          src={course.picture}
                          alt={`Edu Plan Consultants-${course.streamName ?? ''}`}
                          className="attachment-post-thumbnail size-post-thumbnail wp-post-image"
                          loading="lazy"
                        />
                      ) : (
                        <div style={{ background: '#eee', width: '100%', height: '100%' }} />
                      )}
                      <div className="top-left">{course.streamName ?? ''}</div>
                    </div>
                  </div>
                  <div className="slider-item__content">
                    <div className="slider-item__header" style={{ display: 'block', height: '3.25rem' }}>
                      <h4>{course.title}</h4>
                    </div>
                    <a href={courseHref(course)} className="btn slider-item__btn">
                      View Course →
                    </a>
                  </div>
                </div>
              ))}
        </div>

        <div className="container">
          <div className="slider-nav">
            <div className="slider-line">
              <ul className="slider-line__list js-slider-line-courses" />
            </div>
            <div className="btn-wrap btn-wrap--courses">
              <button
                className="slider-nav-btn slider-nav-btn--prev js-courses-slider__prev-btn"
                onClick={() => scrollBy('prev')}
                aria-label="Previous"
              >
                <img src="/vendor/themes/edu/img/icons/prev-btn-blue.svg" alt="Edu Plan Consultants" loading="lazy" />
                <img src="/vendor/themes/edu/img/icons/prev-btn-blue-white.svg" alt="Edu Plan Consultants" loading="lazy" />
                <img src="/vendor/themes/edu/img/icons/header-slider-mobile-prev.svg" alt="Edu Plan Consultants" loading="lazy" width={33} height={33} />
              </button>
              <button
                className="slider-nav-btn slider-nav-btn--next js-courses-slider__next-btn"
                onClick={() => scrollBy('next')}
                aria-label="Next"
              >
                <img src="/vendor/themes/edu/img/icons/next-btn-Blue.svg" loading="lazy" alt="next" />
                <img src="/vendor/themes/edu/img/icons/next-btn-Blue-white.svg" alt="Edu Plan Consultants" loading="lazy" />
                <img src="/vendor/themes/edu/img/icons/header-slider-mobile-next.svg" alt="Edu Plan Consultants" loading="lazy" width={33} height={33} />
              </button>
            </div>
          </div>

          <div
            className="universities-navigations"
            style={{ flexWrap: 'wrap', justifyContent: 'center', alignItems: 'stretch', gap: '0.625rem 0.75rem' }}
          >
            <button
              className={`btn--university btn--university-top-universities btn--posive btn-universities-nav js-fav-universes${activeStreamId === null ? ' btn--university-active' : ''}`}
              onClick={() => switchFilter(null)}
              style={{ margin: 0 }}
            >
              Featured Courses
            </button>
            {streams.map((s) => (
              <button
                key={s.id}
                className={`btn--university btn--university-top-universities btn--posive btn-universities-nav${activeStreamId === s.id ? ' btn--university-active' : ''}`}
                onClick={() => switchFilter(s.id)}
                style={{ margin: 0 }}
              >
                {s.name}
              </button>
            ))}
          </div>

          <div
            className="universities-navigations"
            style={{ justifyContent: 'center', marginTop: '1.25rem' }}
          >
            <button className="btn--university btn--university-universities-more btn-universities-nav btn--university-url-button btn--posive btn--slider-link" style={{ margin: 0 }}>
              <Link href="/stream">Open all Courses</Link>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
