'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useHomeMbbsIndia } from '@/features/mbbs-india/hooks'
import type { MbbsIndiaInstitute } from '@/features/mbbs-india/types'

/* eslint-disable @next/next/no-img-element */

const CARD_W = 320

function getInitials(name: string) {
  return name.split(' ').slice(0, 2).map((w) => w[0] ?? '').join('').toUpperCase()
}

function InstituteCard({ inst }: { inst: MbbsIndiaInstitute }) {
  const [imgFailed, setImgFailed] = useState(false)
  const isGov = inst.institute_type === 'Government'
  const badgeColor = isGov ? '#0031C4' : '#e30613'

  return (
    <div className="slider-item js-slider-item-universities js--universes">
      <div className="js-slider-item-universities_container_thumbnail" style={{ position: 'relative' }}>
        <div className="js-slider-item-universities_container_thumbnail_for_post">
          {inst.logo && !imgFailed ? (
            <img
              src={inst.logo}
              alt={inst.name}
              loading="lazy"
              width={320}
              height={200}
              style={{ width: '100%', height: 200, objectFit: 'cover' }}
              onError={() => setImgFailed(true)}
            />
          ) : (
            <div
              style={{
                width: '100%',
                height: 200,
                background: isGov ? '#e8f0fe' : '#fff0f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: '50%',
                  background: badgeColor,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontSize: '1.6rem',
                  fontWeight: 700,
                }}
              >
                {getInitials(inst.name)}
              </div>
            </div>
          )}
        </div>
        {/* Type badge */}
        <span
          style={{
            position: 'absolute',
            top: 10,
            right: 10,
            background: badgeColor,
            color: '#fff',
            fontSize: '0.62rem',
            fontWeight: 700,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            padding: '3px 9px',
            borderRadius: 20,
          }}
        >
          {inst.institute_type}
        </span>
      </div>

      <div className="slider-item__content">
        <div className="slider-item__header">
          <h4>{inst.name}</h4>
        </div>
        <div className="line line--slide-item" style={{ marginTop: '0.75rem' }}>
          <span
            className="line-country"
            style={{
              width: '100%',
              backgroundColor: badgeColor,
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
              {inst.state} · {inst.institute_type}
            </span>
          </span>
        </div>
        <Link href="/mbbs/india" rel="canonical" className="btn slider-item__btn">
          View Details →
        </Link>
      </div>
    </div>
  )
}

type Filter = 'featured' | 'states'

export function MbbsIndiaSection() {
  const { data, isLoading } = useHomeMbbsIndia()
  const [activeFilter, setActiveFilter] = useState<Filter>('featured')
  const [scrollIdx, setScrollIdx] = useState(0)

  const featuredInstitutes = data?.featured_institutes ?? []
  const stateInstitutes: MbbsIndiaInstitute[] = (data?.states ?? []).flatMap((s) => s.institutes)

  if (!isLoading && featuredInstitutes.length === 0 && stateInstitutes.length === 0) return null

  const currentInstitutes = activeFilter === 'featured' ? featuredInstitutes : stateInstitutes

  const resetFilter = (filter: Filter) => {
    setActiveFilter(filter)
    setScrollIdx(0)
  }

  const total = currentInstitutes.length
  const next = () => setScrollIdx((i) => Math.min(i + 1, Math.max(total - 1, 0)))
  const prev = () => setScrollIdx((i) => Math.max(i - 1, 0))

  return (
    <>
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
          {isLoading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="slider-item js-slider-item-universities js--universes">
                  <div className="js-slider-item-universities_container_thumbnail">
                    <div
                      className="js-slider-item-universities_container_thumbnail_for_post"
                      style={{ background: '#e8ecf4', height: 200 }}
                    />
                  </div>
                  <div className="slider-item__content">
                    <div className="slider-item__header">
                      <h4 style={{ background: '#ddd', height: 16, borderRadius: 4 }} />
                    </div>
                  </div>
                </div>
              ))
            : currentInstitutes.map((inst) => (
                <InstituteCard key={inst.id} inst={inst} />
              ))}
        </div>

        <div className="container">
          <div className="slider-nav">
            <div className="slider-line">
              <ul className="slider-line__list" />
            </div>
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

          {/* Filter buttons */}
          <div style={{ display: 'inline-flex', gap: '0.5rem', marginTop: '1rem' }}>
            <button
              className={`btn--university btn--posive btn-universities-nav js-fav-universes${activeFilter === 'featured' ? ' btn--university-active' : ''}`}
              style={{ width: 'auto', flex: 'none' }}
              onClick={() => resetFilter('featured')}
            >
              Featured
            </button>
            <button
              className={`btn--university btn--posive btn-universities-nav${activeFilter === 'states' ? ' btn--university-active' : ''}`}
              style={{ width: 'auto', flex: 'none' }}
              onClick={() => resetFilter('states')}
            >
              States
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
