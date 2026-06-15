'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useHomePhotoGallery } from '../../hooks'

/* eslint-disable @next/next/no-img-element */

function GallerySkeleton() {
  return (
    <section className="gallery">
      <div className="container">
        <div className="title-block">
          <h3 className="title-block__header">Gallery</h3>
          <div className="line"><span className="line-circle" /></div>
        </div>
      </div>
      <div className="container-fluid">
        <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}`}</style>
        <div style={{ display: 'flex', gap: 16, marginTop: '1.5rem', overflow: 'hidden' }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} style={{ flexShrink: 0, width: 300, height: 200, borderRadius: 8, background: '#e0e0e0', animation: 'pulse 1.5s ease-in-out infinite' }} />
          ))}
        </div>
      </div>
    </section>
  )
}

/** 1:1 port of resources/views/frontend/element/gallery.blade.php */
export function GallerySection() {
  const { data: gallery = [], isLoading } = useHomePhotoGallery()
  const trackRef = useRef<HTMLDivElement>(null)
  const [lightbox, setLightbox] = useState<string | null>(null)

  useEffect(() => {
    if (isLoading || gallery.length === 0) return
    const id = setInterval(() => {
      if (!trackRef.current) return
      const w = trackRef.current.scrollWidth
      const cur = trackRef.current.scrollLeft
      const step = 320
      if (cur + trackRef.current.clientWidth >= w - 10) {
        trackRef.current.scrollTo({ left: 0, behavior: 'smooth' })
      } else {
        trackRef.current.scrollTo({ left: cur + step, behavior: 'smooth' })
      }
    }, 4000)
    return () => clearInterval(id)
  }, [isLoading, gallery.length])

  const scrollBy = (dir: 'prev' | 'next') => {
    if (!trackRef.current) return
    const step = 320
    trackRef.current.scrollBy({ left: dir === 'next' ? step : -step, behavior: 'smooth' })
  }

  if (isLoading) return <GallerySkeleton />

  return (
    <section className="gallery">
      <div className="container">
        <div className="title-block">
          <h3 className="title-block__header">Gallery</h3>
          <div className="line"><span className="line-circle" /></div>
          <p className="title-block__info">
            Student years are considered the best time of your life. Check out our Gallery and see our students&apos; best memories. Join us and create your unique unforgettable memories.
          </p>
          <div className="line"><span className="line-circle" /></div>
        </div>
      </div>

      <div className="container-fluid">
        <div
          ref={trackRef}
          className="owl-carousel gsilder popup-gallery"
          style={{ marginTop: '1.5rem', display: 'flex', overflowX: 'auto', scrollbarWidth: 'none' }}
        >
          {gallery.map((g) => (
            <div key={g.id} className="owl-item" style={{ marginLeft: '0.5rem', marginRight: '0.5rem', flexShrink: 0, width: 300 }}>
              <div className="gallery-item">
                <img style={{ width: '100%' }} src={g.picture} loading="lazy" alt={g.title || 'Edu Plan Consultants'} />
                <a
                  className="popup-img"
                  href={g.picture}
                  title={g.title}
                  onClick={(e) => { e.preventDefault(); setLightbox(g.picture) }}
                >
                  <i className="fa fa-plus" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="slider-nav" style={{ float: 'right' }}>
          <div className="btn-wrap">
            <button className="slider-nav-btn slider-nav-btn--prev js-gallery-slider__prev-btn" onClick={() => scrollBy('prev')} aria-label="Previous">
              <img src="/vendor/themes/edu/img/icons/prev-btn-blue.svg" alt="Edu Plan Consultants" loading="lazy" />
              <img src="/vendor/themes/edu/img/icons/prev-btn-blue-white.svg" alt="Edu Plan Consultants" loading="lazy" />
              <img src="/vendor/themes/edu/img/icons/header-slider-mobile-prev.svg" alt="Edu Plan Consultants" loading="lazy" width={33} height={33} />
            </button>
            <button className="slider-nav-btn slider-nav-btn--next js-gallery-slider__next-btn" onClick={() => scrollBy('next')} aria-label="Next">
              <img src="/vendor/themes/edu/img/icons/next-btn-Blue.svg" alt="Edu Plan Consultants" loading="lazy" />
              <img src="/vendor/themes/edu/img/icons/next-btn-Blue-white.svg" alt="Edu Plan Consultants" loading="lazy" />
              <img src="/vendor/themes/edu/img/icons/header-slider-mobile-next.svg" alt="Edu Plan Consultants" loading="lazy" width={33} height={33} />
            </button>
          </div>
        </div>
      </div>

      <div className="universities-navigations container">
        <button className="btn--university btn-universities-nav btn--university-universities-more btn--university-url-button btn--posive btn--slider-link">
          <Link href="/photo/gallery">Open Gallery</Link>
        </button>
      </div>

      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,.85)', zIndex: 9999,
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          }}
        >
          <img src={lightbox} alt="" style={{ maxHeight: '90vh', maxWidth: '90vw' }} />
        </div>
      )}
    </section>
  )
}
