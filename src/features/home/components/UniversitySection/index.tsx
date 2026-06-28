'use client'

import { useState } from 'react'
import { useHomeUniversities } from '../../hooks'
import type { HomeUniversity, HomeCountry } from '../../types'

/* eslint-disable @next/next/no-img-element */

export function UniversitySection() {
  const { data, isLoading } = useHomeUniversities()
  const [activeFilter, setActiveFilter] = useState<string>('all')
  const [scrollIdx, setScrollIdx] = useState(0)

  const countries: HomeCountry[] = data?.countries ?? []

  const filtered: HomeUniversity[] =
    activeFilter === 'all'
      ? (data?.featured_universities ?? [])
      : (countries.find((c) => c.name === activeFilter)?.universities ?? [])

  const next = () => setScrollIdx((i) => Math.min(i + 1, Math.max(filtered.length - 1, 0)))
  const prev = () => setScrollIdx((i) => Math.max(i - 1, 0))

  const resetFilter = (filter: string) => {
    setActiveFilter(filter)
    setScrollIdx(0)
  }

  return (
    <>
      <div className="container">
        <div className="universities-wrap">
          <img src="/vendor/themes/edu/img/icons/dots-decorate-blue.svg" alt="Edu Plan Consultants" loading="lazy" className="dots-decorate dots-decorate-blue" />
          <div className="title-block">
            <img src="/vendor/themes/edu/img/icons/logo.svg" loading="lazy" alt="logo " width={280} height={70} className="title-block__img" />
            <div className="line"><span className="line-circle" /></div>
            <h3 className="title-block__header">THE MOST FAMOUS INSTITUTES</h3>
            <p className="title-block__info">
              We cooperate with the best Universities/College&apos;s around the Globe. Choose your top University/College and get Admission!
            </p>
          </div>
          <br />
        </div>

        <div className="universities__mobile-navigations">
          <div className="universities__mobile-navigations_left">
            <button
              className={`btn btn--university btn--top-universities-mobile btn-universities-nav btn--posive js-fav-universes${activeFilter === 'all' ? ' btn--university-active' : ''}`}
              onClick={() => resetFilter('all')}
            >
              Top Universities
            </button>
          </div>
          <div className="universities__mobile-navigations_right">
            {countries.map((c) => (
              <button
                key={c.id}
                className={`btn btn--university btn--posive btn-universities-nav js-pol-universes${activeFilter === c.name ? ' btn--university-active' : ''}`}
                onClick={() => resetFilter(c.name)}
              >
                {c.name.replace('MBBS In ', '')}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="uni__contents">
        <div
          className="slider-wrap universities__slider"
          style={{
            display: 'flex',
            overflow: 'hidden',
            transform: `translateX(-${scrollIdx * 320}px)`,
            transition: 'transform 0.3s ease',
          }}
        >
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="slider-item js-slider-item-universities js--universes">
                  <div className="js-slider-item-universities_container_thumbnail">
                    <div className="js-slider-item-universities_container_thumbnail_for_post" style={{ background: '#eee', height: 200 }} />
                  </div>
                  <div className="slider-item__content">
                    <div className="slider-item__header"><h4 style={{ background: '#ddd', height: 16, borderRadius: 4 }} /></div>
                  </div>
                </div>
              ))
            : filtered.map((u) => (
                <div key={u.id} className="slider-item js-slider-item-universities js--universes">
                  <div className="js-slider-item-universities_container_thumbnail">
                    <div className="js-slider-item-universities_container_thumbnail_for_post">
                      {u.picture ? (
                        <img
                          width={1308}
                          height={536}
                          src={u.picture}
                          className="attachment-post-thumbnail size-post-thumbnail wp-post-image"
                          alt={`Edu plan Consultants-${u.title}`}
                          loading="lazy"
                          onLoad={(e) => {
                            const img = e.currentTarget
                            console.log(
                              `[UniversitySection] LOADED title="${u.title}" src="${img.src}" naturalSize=${img.naturalWidth}x${img.naturalHeight}`,
                            )
                          }}
                          onError={(e) => {
                            console.error(
                              `[UniversitySection] FAILED to load title="${u.title}" src="${e.currentTarget.src}"`,
                            )
                          }}
                        />
                      ) : (
                        <div style={{ background: '#eee', width: '100%', height: 200 }} />
                      )}
                    </div>
                  </div>
                  <div className="slider-item__content">
                    <div className="slider-item__header"><h4>{u.title}</h4></div>
                    <div className="line line--slide-item" style={{ marginTop: '1rem' }}>
                      <span
                        className="line-country"
                        style={{
                          width: '100%',
                          backgroundColor: 'red',
                          textAlign: 'center',
                          fontWeight: 'bolder',
                          textTransform: 'uppercase',
                          position: 'absolute',
                          color: 'white',
                          fontSize: 'small',
                          top: '50%',
                          transform: 'translate(-50%, -50%)',
                          paddingRight: '5%',
                          border: '3px solid #fff0',
                        }}
                      >
                        <span style={{ marginLeft: '2%', marginRight: '2%' }}>{u.country}</span>
                      </span>
                    </div>
                    <div className="slider-item__info" style={{ marginTop: '1rem' }}>
                      {u.description}..
                    </div>
                    <a
                      href={`/mbbs-in-${u.country.replace('MBBS In ', '').toLowerCase()}/${u.title.replace(/\s+/g, '-')}`}
                      rel="canonical"
                      className="btn slider-item__btn"
                    >
                      Read more →
                    </a>
                  </div>
                </div>
              ))}
        </div>

        <div className="container">
          <div className="slider-nav">
            <div className="slider-line">
              <ul className="slider-line__list js-slider-line-universities" />
            </div>
            <div className="btn-wrap btn-wrap--university">
              <button className="slider-nav-btn slider-nav-btn--blue slider-nav-btn--prev js-university-slider__prev-btn" onClick={prev} aria-label="Previous">
                <img src="/vendor/themes/edu/img/icons/prev-btn-blue.svg" alt="Edu Plan Consultants" loading="lazy" />
                <img src="/vendor/themes/edu/img/icons/prev-btn-blue-white.svg" alt="Edu Plan Consultants" loading="lazy" />
                <img src="/vendor/themes/edu/img/icons/header-slider-mobile-prev.svg" alt="Edu Plan Consultants" loading="lazy" width={33} height={33} />
              </button>
              <button className="slider-nav-btn slider-nav-btn--next js-university-slider__next-btn" onClick={next} aria-label="Next">
                <img src="/vendor/themes/edu/img/icons/next-btn-Blue.svg" alt="Edu Plan Consultants" loading="lazy" />
                <img src="/vendor/themes/edu/img/icons/next-btn-Blue-white.svg" alt="Edu Plan Consultants" loading="lazy" />
                <img src="/vendor/themes/edu/img/icons/header-slider-mobile-next.svg" alt="Edu Plan Consultants" loading="lazy" width={33} height={33} />
              </button>
            </div>
          </div>

          <div className="universities-navigations">
            <button
              className={`btn--university btn--university-top-universities btn--posive btn-universities-nav js-fav-universes${activeFilter === 'all' ? ' btn--university-active' : ''}`}
              onClick={() => resetFilter('all')}
            >
              Top Universities
            </button>
            {countries.map((c) => (
              <button
                key={c.id}
                className={`btn--university btn--university-universities-russia btn--posive btn-universities-nav js-universes${activeFilter === c.name ? ' btn--university-active' : ''}`}
                onClick={() => resetFilter(c.name)}
              >
                {c.name}
              </button>
            ))}
            <button
              className="btn--university btn--university-universities-more btn-universities-nav btn--university-url-button btn--posive btn--slider-link"
              onClick={() => { window.location.href = '/mbbs/abroad' }}
            >
              View All Countries
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
