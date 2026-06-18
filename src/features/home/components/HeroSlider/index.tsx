'use client'

import { useEffect, useRef, useState } from 'react'
import { useHomeStreamsWithHero, type HomeStream } from '@/features/streams/hooks'
import { useSettings } from '@/features/settings/hooks'
import { stripHtml } from '@/features/streams/api'

/* eslint-disable @next/next/no-img-element */

const openDialog = () => {
  const d = document.getElementById('admissionopen') as HTMLDialogElement | null
  d?.showModal()
}

export function HeroSlider() {
  const { data: streams = [], isLoading } = useHomeStreamsWithHero()
  const { data: settings } = useSettings()
  const [activeIndex, setActiveIndex] = useState(0)

  const CONTACT_1 = settings?.contact.primary_phone ?? '+91 7006 (779) 532'
  const CONTACT_2 = settings?.contact.secondary_phone ?? '+91 7298 (082) 243'
  const EMAIL_1 = settings?.contact.primary_email ?? 'eduplanconsultants@gmail.com'
  const EMAIL_2 = settings?.contact.secondary_email ?? 'info@eduplanconsultants.com'
  const WA_PRIMARY = settings?.contact.whatsapp_number ?? '917006779532'
  const WA_SECONDARY = CONTACT_2.replace(/\D/g, '')
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (streams.length === 0) return
    intervalRef.current = setInterval(() => {
      setActiveIndex((i) => (i + 1) % streams.length)
    }, 5000)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [streams.length])

  useEffect(() => {
    if (activeIndex >= streams.length && streams.length > 0) setActiveIndex(0)
  }, [streams.length, activeIndex])

  const active = streams[activeIndex]
  const heroImg = active?.hero_img ?? ''

  useEffect(() => {
    if (!heroImg || !active) return
    console.log(`[HeroSlider] stream="${active.name}" heroImg src="${heroImg}"`)
    const probe = new Image()
    probe.onload = () =>
      console.log(
        `[HeroSlider] LOADED stream="${active.name}" src="${heroImg}" naturalSize=${probe.naturalWidth}x${probe.naturalHeight}`,
      )
    probe.onerror = () =>
      console.error(`[HeroSlider] FAILED to load stream="${active.name}" src="${heroImg}"`)
    probe.src = heroImg
  }, [heroImg, active])

  if (isLoading || streams.length === 0) return <HeroSkeleton />

  const goNext = () => setActiveIndex((i) => (i + 1) % streams.length)
  const goPrev = () => setActiveIndex((i) => (i - 1 + streams.length) % streams.length)

  return (
    <>
      <section
        className="header-slider"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <img src="/vendor/themes/edu/img/icons/arrow-decorate_header_slider.svg" alt="Edu Plan Consultants" loading="lazy" className="arrow-decorate arrow-decorate--left" />
        <img src="/vendor/themes/edu/img/icons/arrow-decorate.svg" alt="Edu Plan Consultants" width={216} height={322} loading="lazy" className="arrow-decorate arrow-decorate--right" />

        <button onClick={goPrev} className="slider-header-btn slider-header-btn--mobile-prev js-header-slide-prev-mobile" aria-label="Previous">
          <img src="/vendor/themes/edu/img/icons/header-slider-mobile-prev.svg" alt="Edu Plan Consultants" loading="lazy" width={53} height={53} />
        </button>
        <button onClick={goNext} className="slider-header-btn slider-header-btn--mobile-next js-header-slide-next-mobile" aria-label="Next">
          <img src="/vendor/themes/edu/img/icons/header-slider-mobile-next.svg" alt="Edu Plan Consultants" loading="lazy" width={53} height={53} />
        </button>

        <div className="rectangle-decorate_container">
          <div className="rectangle-decorate">
            <div className="rectangle-decorate__inner" />
            <img className="rectangle-decorate-block__arr-transparent" src="/vendor/themes/edu/img/icons/arr-decorateTranspatent.svg" alt="Edu Plan Consultants" loading="lazy" />
            <img className="rectangle-decorate-block__arr-white" src="/vendor/themes/edu/img/icons/arr-decorateWhiteOpacity.svg" alt="Edu Plan Consultants" loading="lazy" />
          </div>
        </div>

        <div className="container">
          <div className="header-slider__content">
            <div className="connection-info">
              <div className="connection-info__item">
                <div className="navigation-item navigation-item--phones">
                  <img src="/vendor/themes/edu/img/icons/phone-icon.svg" alt="Edu Plan Consultants" className="navigation-item__icon navigation-item__icon--header-slider" loading="lazy" />
                  <div className="navigation-item__inner">
                    <a href={`https://wa.me/${WA_PRIMARY}`} rel="nofollow" className="navigation-item__link">{CONTACT_1}</a>
                    <a href={`https://wa.me/${WA_SECONDARY}`} rel="nofollow" className="navigation-item__link">{CONTACT_2}</a>
                  </div>
                </div>
                <div className="navigation-item navigation-item--email">
                  <img src="/vendor/themes/edu/img/icons/mail-icon.svg" loading="lazy" alt="mail" className="navigation-item__icon navigation-item__icon--header-slider" />
                  <div className="container_navigation-item__link">
                    <a className="navigation-item__link" href={`mailto:${EMAIL_1}`} rel="nofollow">{EMAIL_1}</a>
                    <a className="navigation-item__link" href={`mailto:${EMAIL_2}`} rel="nofollow">{EMAIL_2}</a>
                  </div>
                </div>
              </div>

              <div className="connection-info__item">
                <div className="search">
                  <select
                    className="search__input"
                    aria-required="true"
                    aria-invalid="true"
                    value={active.name}
                    onChange={(e) => {
                      const idx = streams.findIndex((s) => s.name === e.target.value)
                      if (idx >= 0) setActiveIndex(idx)
                    }}
                  >
                    <option value="" hidden disabled>Search</option>
                    {streams.map((s) => (
                      <option key={s.id} value={s.name}>{s.name}</option>
                    ))}
                  </select>
                  <button className="search__btn" aria-label="Search">
                    <img src="/vendor/themes/edu/img/icons/icon_search.svg" loading="lazy" alt="search" />
                  </button>
                </div>
                <a href="#" onClick={(e) => { e.preventDefault(); openDialog() }} className="btn connection-info__btn btn--header" rel="nofollow">
                  Apply online
                </a>
              </div>
            </div>

            {streams.map((s, i) => (
              <div
                key={s.id}
                className="header-slider__block data-stream"
                style={{ display: i === activeIndex ? 'block' : 'none' }}
              >
                <h1
                  className="header-slider__mail-title js-title"
                  data-stream-id={s.id}
                  data-stream-heroimg={s.hero_img ?? ''}
                >
                  {s.name}
                </h1>
                <div className="subtitle-wrap">
                  <img src="/vendor/themes/edu/img/icons/dots.svg" alt="Edu Plan Consultants" loading="lazy" className="dots-img" />
                  <h2 className="header-slider__subtitle">
                    Edu plan<br />
                    <span className="header-subtitle-decorate">Consultants</span>
                  </h2>
                </div>
                <p className="header-slider__info js-info" style={{ height: 20, marginTop: -20 }}>
                  {stripHtml(s.description).slice(0, 150)}...
                </p>
                <a href={`/stream/${s.name}`} className="btn btn--header-slider js-link more_det_dn">More details →</a>
                <a href="#" onClick={(e) => { e.preventDefault(); openDialog() }} className="btn connection-info__btn btn--header" rel="nofollow">
                  Apply online
                </a>
              </div>
            ))}

            <nav className="header-slider__nav header-slider__nav--desktop">
              <ul className="header-slider__nav-list">
                {streams.map((s, i) => (
                  <li
                    key={s.id}
                    className={`header-slider__nav-item${i === activeIndex ? ' header-slider__nav-item--active' : ''}`}
                    onClick={() => setActiveIndex(i)}
                    data-num={i + 1}
                  >
                    {s.icon && (
                      <img className="header-slider__nav-icon" src={s.icon} loading="lazy" alt={s.name} />
                    )}
                    <span className="header-slider__nav-num">0{i + 1}</span>
                  </li>
                ))}
              </ul>
              <div className="header-slider__buttons">
                <button onClick={goPrev} className="slider-header-btn js-header-slide-prev" aria-label="Previous">
                  <img src="/vendor/themes/edu/img/icons/btn-prev.svg" alt="Edu Plan Consultants" loading="lazy" width={35} height={35} />
                </button>
                <button onClick={goNext} className="slider-header-btn js-header-slide-next" aria-label="Next">
                  <img src="/vendor/themes/edu/img/icons/next-btn.svg" alt="Edu Plan Consultants" loading="lazy" width={35} height={35} />
                </button>
              </div>
            </nav>
          </div>
        </div>
      </section>

      <AssistantSlider streams={streams} activeIndex={activeIndex} />
    </>
  )
}

function AssistantSlider({ streams, activeIndex }: { streams: HomeStream[]; activeIndex: number }) {
  return (
    <div className="assistent-slider-wrap container">
      <div className="header-assistent-slider slick-initialized slick-slider">
        <div className="slick-list draggable">
          {streams.map((s, i) => (
            <div
              key={s.id}
              className="slick-track streamcro data-stream-course"
              style={{ display: i === activeIndex ? 'flex' : 'none' }}
            >
              {s.courses.slice(0, 3).map((c) => (
                <div key={c.id} className="assistent-slider-item slick-slide slick-cloned">
                  <div className="assistent-slider-item__title-wrap">
                    <h5 className="assistent-slider-item__title" />
                    {c.picture && (
                      <img
                        src={c.picture}
                        alt={c.name}
                        loading="lazy"
                        className="assistent-slider-item__icon"
                      />
                    )}
                  </div>
                  <h6 className="assistent-slider-item__subtitle">{c.name}</h6>
                  <a href={`/stream/${s.name}`} className="btn assistent-slider-item__btn">
                    Read More →
                  </a>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function HeroSkeleton() {
  return (
    <section className="header-slider" style={{ background: '#f2f2f2', minHeight: '70vh' }}>
      <div className="container">
        <div style={{ padding: '4rem 0' }}>
          <div style={{ width: '60%', height: '4rem', background: '#e0e0e0', borderRadius: 8, marginBottom: '1.5rem' }} />
          <div style={{ width: '40%', height: '2rem', background: '#e0e0e0', borderRadius: 8, marginBottom: '1rem' }} />
          <div style={{ width: '70%', height: '1rem', background: '#e0e0e0', borderRadius: 4 }} />
        </div>
      </div>
    </section>
  )
}
