'use client'

import { useSettings } from '@/features/settings/hooks'
import { useHomeStreams } from '@/features/streams/hooks'

/* eslint-disable @next/next/no-img-element */

/**
 * 1:1 port of resources/views/frontend/element/heropage.blade.php
 * Banner shown at the top of every /page/{slug} CMS page.
 * Contact info comes from /settings; the search dropdown is populated from
 * the /streams API (top 6, matching the Laravel header).
 */

interface HeroPageProps {
  title: string
  pageBg: string
}

const openDialog = () => {
  const d = document.getElementById('admissionopen') as HTMLDialogElement | null
  d?.showModal()
}

export function HeroPage({ title, pageBg }: HeroPageProps) {
  const { data: settings } = useSettings()
  const { data: streams = [] } = useHomeStreams()
  const STREAMS = streams.slice(0, 6)

  const CONTACT_1 = settings?.contact.primary_phone ?? '+91 7006 (779) 532'
  const CONTACT_2 = settings?.contact.secondary_phone ?? '+91 7298 (082) 243'
  const EMAIL_1 = settings?.contact.primary_email ?? 'info@eduplanconsultants.com'
  const EMAIL_2 = settings?.contact.secondary_email ?? 'eduplanconsultants@gmail.com'
  const WA_PRIMARY = settings?.contact.whatsapp_number ?? '917006779532'
  const WA_SECONDARY = CONTACT_2.replace(/\D/g, '')

  return (
    <section
      className="header-slider single_page"
      style={{ background: `url('${pageBg}') no-repeat center center / cover` }}
    >
      <div className="header-decorate">
        <div className="header-decorate__inner" />
      </div>
      <div className="header_arrows">
        <img className="rectangle-decorate-block__arr-transparent" src="/vendor/themes/edu/img/icons/arr-decorateTranspatent.svg" alt="Edu Plan Consultants" loading="lazy" />
        <img className="rectangle-decorate-block__arr-white" src="/vendor/themes/edu/img/icons/arr-decorateWhiteOpacity.svg" alt="Edu Plan Consultants" loading="lazy" />
      </div>
      <img src="/vendor/themes/edu/img/icons/arrow-decorate.svg" alt="Edu Plan Consultants" loading="lazy" className="arrow-decorate arrow-decorate--left" />
      <img src="/vendor/themes/edu/img/icons/arrow-decorate.svg" alt="Edu Plan Consultants" width={216} height={322} loading="lazy" className="arrow-decorate arrow-decorate--right" />

      <div className="container">
        <div className="connection-info">
          <div className="connection-info__item">
            <div className="navigation-item navigation-item--phones">
              <img src="/vendor/themes/edu/img/icons/phone-icon.svg" alt="Edu Plan Consultants" className="navigation-item__icon" loading="lazy" />
              <div className="navigation-item__inner">
                <a href={`https://wa.me/${WA_PRIMARY}`} rel="nofollow" className="navigation-item__link">{CONTACT_1}</a>
                <a href={`https://wa.me/${WA_SECONDARY}`} rel="nofollow" className="navigation-item__link">{CONTACT_2}</a>
              </div>
            </div>
            <div className="navigation-item navigation-item--email">
              <img src="/vendor/themes/edu/img/icons/mail-icon.svg" alt="Edu Plan Consultants" loading="lazy" className="navigation-item__icon" />
              <div className="container_navigation-item__link">
                <a className="navigation-item__link" rel="nofollow" href={`mailto:${EMAIL_1}`}>{EMAIL_1}</a>
                <a className="navigation-item__link" rel="nofollow" href={`mailto:${EMAIL_2}`}>{EMAIL_2}</a>
              </div>
            </div>
          </div>
          <div className="connection-info__item">
            <div className="search">
              <select
                className="search__input"
                aria-required="true"
                aria-invalid="true"
                defaultValue=""
                onChange={(e) => {
                  if (e.target.value) window.location.href = `/stream/${e.target.value}`
                }}
              >
                <option value="" hidden disabled>Search</option>
                {STREAMS.map((s) => (
                  <option key={s.id} value={s.name}>{s.name}</option>
                ))}
              </select>
              <button className="search__btn" aria-label="Search">
                <img src="/vendor/themes/edu/img/icons/icon_search.svg" alt="Edu Plan Consultants" loading="lazy" />
              </button>
            </div>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); openDialog() }}
              className="btn connection-info__btn btn--header"
            >
              Apply online
            </a>
          </div>
        </div>

        <div className="header-slider__block">
          <div className="head_slider_title_container">
            <h1 className="header-slider__mail-title js-title">{title}</h1>
          </div>
          <br />
          <div className="subtitle-wrap">
            <img src="/vendor/themes/edu/img/icons/dots.svg" alt="Edu Plan Consultants" loading="lazy" className="dots-img" />
            <h2 className="header-slider__subtitle">
              Edu plan<br />
              <span className="header-subtitle-decorate">Consultants</span>
            </h2>
          </div>
        </div>
      </div>
    </section>
  )
}
