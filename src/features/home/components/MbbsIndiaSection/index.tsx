'use client'

import { useState } from 'react'
import Link from 'next/link'
import { MBBS_INDIA_COLLEGES, MBBS_INDIA_TOP_STATES } from '@/config/menus'

/* eslint-disable @next/next/no-img-element */

const CARD_W = 280

export function MbbsIndiaSection() {
  const [scrollIdx, setScrollIdx] = useState(0)
  const total = MBBS_INDIA_COLLEGES.length
  const next = () => setScrollIdx((i) => Math.min(i + 1, total - 1))
  const prev = () => setScrollIdx((i) => Math.max(i - 1, 0))

  return (
    <section className="universities" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <div className="container">
        <div className="universities-wrap">
          <div className="title-block">
            <div className="line"><span className="line-circle" /></div>
            <h3 className="title-block__header">MBBS IN INDIA</h3>
            <p className="title-block__info">
              Explore top government and private medical colleges across India with Edu Plan Consultants.
            </p>
          </div>
        </div>
      </div>

      <div className="uni__contents">
        <div
          className="slider-wrap universities__slider"
          style={{
            display: 'flex',
            overflow: 'hidden',
            transform: `translateX(-${scrollIdx * CARD_W}px)`,
            transition: 'transform 0.3s ease',
          }}
        >
          {MBBS_INDIA_COLLEGES.map((college) => (
            <div
              key={college.id}
              className="slider-item js-slider-item-universities js--universes"
              style={{ minWidth: CARD_W }}
            >
              <div className="js-slider-item-universities_container_thumbnail">
                <div
                  className="js-slider-item-universities_container_thumbnail_for_post"
                  style={{
                    background: college.type === 'Government' ? '#e8f0fe' : '#fef3e2',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: 160,
                  }}
                >
                  <img
                    src="/vendor/themes/edu/img/icons/logo.svg"
                    alt={college.name}
                    loading="lazy"
                    style={{ width: 100, opacity: 0.35 }}
                  />
                </div>
              </div>
              <div className="slider-item__content">
                <div className="slider-item__header"><h4>{college.name}</h4></div>
                <div className="line line--slide-item" style={{ marginTop: '0.75rem' }}>
                  <span
                    className="line-country"
                    style={{
                      width: '100%',
                      backgroundColor: college.type === 'Government' ? '#0031C4' : '#e30613',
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
                    <span style={{ marginLeft: '2%', marginRight: '2%' }}>
                      {college.state} · {college.type}
                    </span>
                  </span>
                </div>
                <div className="slider-item__info" style={{ marginTop: '1rem', fontSize: '0.85rem', color: '#555' }}>
                  One of the premier medical colleges in {college.state}.
                </div>
                <a href={college.href} rel="canonical" className="btn slider-item__btn">
                  View Details →
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="container">
          <div className="slider-nav">
            <div className="slider-line"><ul className="slider-line__list" /></div>
            <div className="btn-wrap btn-wrap--university">
              <button
                className="slider-nav-btn slider-nav-btn--blue slider-nav-btn--prev"
                onClick={prev}
                aria-label="Previous"
                disabled={scrollIdx === 0}
              >
                <img src="/vendor/themes/edu/img/icons/prev-btn-blue.svg" alt="prev" loading="lazy" />
                <img src="/vendor/themes/edu/img/icons/prev-btn-blue-white.svg" alt="" loading="lazy" />
                <img src="/vendor/themes/edu/img/icons/header-slider-mobile-prev.svg" alt="" loading="lazy" width={33} height={33} />
              </button>
              <button
                className="slider-nav-btn slider-nav-btn--next"
                onClick={next}
                aria-label="Next"
                disabled={scrollIdx >= total - 1}
              >
                <img src="/vendor/themes/edu/img/icons/next-btn-Blue.svg" alt="next" loading="lazy" />
                <img src="/vendor/themes/edu/img/icons/next-btn-Blue-white.svg" alt="" loading="lazy" />
                <img src="/vendor/themes/edu/img/icons/header-slider-mobile-next.svg" alt="" loading="lazy" width={33} height={33} />
              </button>
            </div>
          </div>

          {/* State quick-links */}
          <div className="universities-navigations" style={{ marginTop: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            {MBBS_INDIA_TOP_STATES.map((s) => (
              <a
                key={s.href}
                href={s.href}
                rel="canonical"
                className="btn--university btn--posive btn-universities-nav"
                style={{ textDecoration: 'none', display: 'inline-block' }}
              >
                {s.label}
              </a>
            ))}
            <Link
              href="/mbbs/india"
              rel="canonical"
              className="btn--university btn--university-universities-more btn-universities-nav btn--university-url-button btn--posive btn--slider-link"
              style={{ textDecoration: 'none', display: 'inline-block' }}
            >
              View All States
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
