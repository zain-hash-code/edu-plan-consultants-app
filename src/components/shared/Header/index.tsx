'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { toast } from 'sonner'
import { useSettings } from '@/features/settings/hooks'
import { submitEnquiry } from '@/features/home/services'
import { NeetUgMenu } from './NeetUgMenu'
import { MobileNav } from './MobileNav'
import { SearchModal } from '@/components/shared/SearchModal'
import { useHomeMbbsIndia } from '@/features/mbbs-india/hooks'
import { STUDY_IN_INDIA } from '@/config/menus'

/* eslint-disable @next/next/no-img-element */

/**
 * Header — 1:1 port of resources/views/frontend/element/header.blade.php
 * Uses original CSS classes and asset paths. CSS is loaded in app/layout.tsx.
 */

/** Streams come from production DB `streams` table, ordered by latest('id')
 *  desc, take(6) — same query the Laravel header uses. */
const STREAMS = [
  { id: 26, name: 'Medical' },
  { id: 25, name: 'Engineering' },
  { id: 24, name: 'Arts' },
  { id: 23, name: 'Science' },
  { id: 22, name: 'Management' },
  { id: 21, name: 'Commerce' },
]

/** Countries from production DB `mbbsabroad_countries` table where status=1. */
const COUNTRIES = [
  { id: 10, name: 'MBBS In Bangladesh' },
  { id: 11, name: 'MBBS In Iran' },
  { id: 12, name: 'MBBS In China' },
  { id: 14, name: 'MBBS In Kyrgyzstan' },
  { id: 45, name: 'MBBS In Uzbekistan' },
]

/** Names match `pages.name` column in the production DB (rows 1-12, uppercase
 *  exactly as stored). `slug` applies the same transform Laravel uses in the
 *  blade: `str_replace(' ', '-', $page->name)`. Index order matches the
 *  controller's `page::get()` (sorted by id ASC). */
const PAGES = [
  { name: 'ABOUT EPC' },             // 0
  { name: 'DIRECTORS MESSAGE' },     // 1
  { name: 'CSR' },                   // 2
  { name: 'CAREER COUNSELLING' },    // 3
  { name: 'UNIVERSITY SELECTION' },  // 4
  { name: 'ADMISSION GUIDANCE' },    // 5
  { name: 'FINANCE ASSISTANCE' },    // 6
  { name: 'SCHOLARSHIPS GUIDANCE' }, // 7
  { name: 'TRAVEL ASSISTANCE' },     // 8 — DB says TRAVEL but menu LABEL says TRAVELING
  { name: 'PRE DEPATURE GUIDANCE' }, // 9 — DB has "DEPATURE" typo
  { name: 'VISA ASSISTANCE' },       // 10
  { name: 'FAQs' },                  // 11 — DB has it as 'FAQs' (lowercase 's')
]

const slug = (s: string) => s.replace(/\s+/g, '-').toLowerCase()

/** Fallback contact info — used while the /settings API request is in flight
 *  on the very first page load, so the header doesn't look empty. */
const FALLBACK = {
  CONTACT_1: '+91 7006 (779) 532',
  CONTACT_2: '+91 7298 (082) 243',
  EMAIL_1: 'info@eduplanconsultants.com',
  EMAIL_2: 'eduplanconsultants@gmail.com',
  LOGO: '/vendor/themes/edu/img/icons/logo.svg',
  WHATSAPP: '917006779532',
}

export function Header() {
  const [isSticky, setIsSticky] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { data: mbbsIndiaData } = useHomeMbbsIndia()
  const { data: settings } = useSettings()

  // Pull live values from the API, falling back to the constants above
  // until the first /settings response arrives.
  const CONTACT_1 = settings?.contact.primary_phone ?? FALLBACK.CONTACT_1
  const CONTACT_2 = settings?.contact.secondary_phone ?? FALLBACK.CONTACT_2
  const EMAIL_1 = settings?.contact.primary_email ?? FALLBACK.EMAIL_1
  const EMAIL_2 = settings?.contact.secondary_email ?? FALLBACK.EMAIL_2
  const HEADER_LOGO = settings?.header.logo ?? FALLBACK.LOGO
  const WHATSAPP = settings?.contact.whatsapp_number ?? FALLBACK.WHATSAPP
  const INSTAGRAM = settings?.social_links.instagram ?? 'https://instagram.com/eduplanconsultants'
  const LINKEDIN = settings?.social_links.linkedin ?? 'https://linkedin.com/company/eduplanconsultants'
  const YOUTUBE = settings?.social_links.youtube ?? 'https://youtube.com/@eduplanconsultants'

  useEffect(() => {
    const onScroll = () => setIsSticky(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const miniFormRef = useRef<HTMLFormElement>(null)

  const openDialog = () => {
    const d = document.getElementById('admissionopen') as HTMLDialogElement | null
    d?.showModal()
  }

  const onMiniFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const form = e.currentTarget
    try {
      await submitEnquiry({
        name: String(fd.get('name') ?? ''),
        phone: String(fd.get('tnumber') ?? ''),
        email: String(fd.get('email') ?? ''),
        course: String(fd.get('course') ?? ''),
      })
      form.reset()
      toast.success('Enquiry submitted! We will contact you shortly.')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    }
  }

  return (
    <>
      {/* Social Icons */}
      <div className="social-nav-wrap">
        <nav className="social-nav social-nav--index">
          <ul className="social-nav__list">
            <li className="social-nav__item">
              <div className="social-nav__main">
                <img src="/vendor/themes/edu/img/icons/whatsapp%201.svg" loading="lazy" alt="Edu Plan Consultants" />
              </div>
            </li>
            <li className="social-nav__item">
              <a href={`mailto:${EMAIL_1}`} rel="nofollow" target="_blank" className="social-nav__link">
                <img src="/vendor/themes/edu/img/icons/envelope.svg" loading="lazy" alt="Edu Plan Consultants" />
              </a>
            </li>
            <li className="social-nav__item">
              <a href={`https://wa.me/${WHATSAPP}`} rel="nofollow" target="_blank" className="social-nav__link">
                <img src="/vendor/themes/edu/img/icons/whatsUp.svg" loading="lazy" alt="Edu Plan Consultants" />
              </a>
            </li>
            <li className="social-nav__item">
              <a href={`tel:+${WHATSAPP}`} rel="nofollow" target="_blank" className="social-nav__link">
                <img src="/vendor/themes/edu/img/icons/vider.svg" loading="lazy" alt="Edu Plan Consultants" />
              </a>
            </li>
            <li className="social-nav__item">
              <a href="https://t.me/eduplanconsultants" rel="nofollow" target="_blank" className="social-nav__link">
                <img src="/vendor/themes/edu/img/icons/telegram.svg" loading="lazy" alt="Edu Plan Consultants" />
              </a>
            </li>
            <li className="social-nav__item">
              <a href={INSTAGRAM} rel="nofollow" target="_blank" className="social-nav__link">
                <img src="/vendor/themes/edu/img/icons/instagram.svg" loading="lazy" alt="Edu Plan Consultants" />
              </a>
            </li>
            <li className="social-nav__item">
              <a href={LINKEDIN} rel="nofollow" target="_blank" className="social-nav__link">
                <img src="/vendor/themes/edu/img/icons/linked-in.svg" loading="lazy" alt="Edu Plan Consultants" />
              </a>
            </li>
            <li className="social-nav__item">
              <a href={YOUTUBE} rel="nofollow" target="_blank" className="social-nav__link">
                <img src="/vendor/themes/edu/img/icons/youtube.svg" loading="lazy" alt="Edu Plan Consultants" />
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <header className={`header${isSticky ? ' header--sticky' : ''}`} id="header">
        {/* Adaptive Header — Tablet Mode */}
        <div className="adaptive-header">
          <div className="container">
            <div className="adaptive-header__inner adaptive-header__inner--tablet">
              <div className="connection-info-tablet">
                <div className="navigation-item navigation-item--tablet">
                  <img src="/vendor/themes/edu/img/icons/phone-icon-blue.svg" className="navigation-item__icon" width={20} height={20} loading="lazy" alt="phone" />
                  <a href={`https://wa.me/${WHATSAPP}`} rel="nofollow" className="navigation-item__link">{CONTACT_1}</a>
                </div>
                <div className="navigation-item navigation-item--tablet navigation-item--email">
                  <img src="/vendor/themes/edu/img/icons/icon-email-blue.svg" loading="lazy" alt="mail" className="navigation-item__icon" width={16} height={16} />
                  <a className="navigation-item__link" href={`mailto:${EMAIL_1}`} rel="nofollow">{EMAIL_1}</a>
                </div>
                <div className="navigation-item navigation-item--tablet">
                  <img src="/vendor/themes/edu/img/icons/phone-icon-blue.svg" className="navigation-item__icon" width={20} height={20} loading="lazy" alt="phone" />
                  <a href={`https://wa.me/${CONTACT_2.replace(/\D/g, '')}`} rel="nofollow" className="navigation-item__link">{CONTACT_2}</a>
                </div>
                <div className="navigation-item navigation-item--tablet navigation-item--email">
                  <img src="/vendor/themes/edu/img/icons/icon-email-blue.svg" loading="lazy" alt="mail" className="navigation-item__icon" width={16} height={16} />
                  <a className="navigation-item__link" href={`mailto:${EMAIL_2}`} rel="nofollow">{EMAIL_2}</a>
                </div>
              </div>
              <ul className="social-links-list">
                <li className="social-links-item">
                  <a href={`https://wa.me/${WHATSAPP}`} rel="nofollow" className="social-links-link social-links-list--menu">
                    <img className="social-links-icon" src="/vendor/themes/edu/img/icons/whatsappblue.svg" loading="lazy" alt="Edu Plan Consultants" />
                  </a>
                </li>
                <li className="social-links-item">
                  <a href={INSTAGRAM} rel="nofollow" className="social-links-link">
                    <img className="social-links-icon" src="/vendor/themes/edu/img/icons/instagram-sketched-blue.svg" loading="lazy" alt="Edu Plan Consultants" />
                  </a>
                </li>
                <li className="social-links-item">
                  <a href={LINKEDIN} rel="nofollow" className="social-links-link">
                    <img className="social-links-icon" src="/vendor/themes/edu/img/icons/linkedin-blue.svg" loading="lazy" alt="Edu Plan Consultants" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="header-info">
          <div className="container" />
        </div>

        <div className="container">
          <div className="header-wrap" style={{ flexWrap: 'unset' }}>
            <div className="logo logo--header">
              <img src={HEADER_LOGO} loading="lazy" alt="Logo" />
            </div>
            <nav className="header__nav">
              <div className="header__nav-sticky">
                <div className="navigation-item navigation-item--header--sticky">
                  <img src="/vendor/themes/edu/img/icons/phone-icon-blue.svg" className="navigation-item__icon" loading="lazy" alt="phone" width={20} height={20} />
                  <a href={`https://wa.me/${WHATSAPP}`} rel="nofollow" className="navigation-item__link">{CONTACT_1}</a>
                </div>
                <div className="navigation-item navigation-item--header--sticky">
                  <img src="/vendor/themes/edu/img/icons/icon-email-blue.svg" loading="lazy" alt="mail" className="navigation-item__icon" width={16} height={16} />
                  <a className="navigation-item__link" href={`mailto:${EMAIL_1}`} rel="nofollow">{EMAIL_1}</a>
                </div>
                <div className="navigation-item navigation-item--header--sticky">
                  <img src="/vendor/themes/edu/img/icons/phone-icon-blue.svg" className="navigation-item__icon" width={20} height={20} loading="lazy" alt="phone" />
                  <a href={`https://wa.me/${CONTACT_2.replace(/\D/g, '')}`} rel="nofollow" className="navigation-item__link">{CONTACT_2}</a>
                </div>
                <div className="navigation-item navigation-item--header--sticky">
                  <img src="/vendor/themes/edu/img/icons/icon-email-blue.svg" loading="lazy" alt="mail" className="navigation-item__icon" width={16} height={16} />
                  <a className="navigation-item__link" href={`mailto:${EMAIL_2}`} rel="nofollow">{EMAIL_2}</a>
                </div>
              </div>

              <div>
                <div className="header_list_df">
                  <ul className="header__list">
                    <li className="header__item"><Link href="/" className="header__link speech-text">HOME</Link></li>

                    <li className="header__item">
                      <a href="#" className="header__link speech-text">WHO WE ARE</a>
                      <div className="hover-items">
                        <ul className="hover-items__list">
                          <li className="subitem"><a className="subitem-link speech-text" href={`/${slug(PAGES[0].name)}`} rel="canonical">ABOUT EPC</a></li>
                          <li className="subitem"><a className="subitem-link speech-text" href={`/${slug(PAGES[1].name)}`} rel="canonical">DIRECTORS MESSAGE</a></li>
                          <li className="subitem"><a className="subitem-link speech-text" href={`/${slug(PAGES[2].name)}`} rel="canonical">CSR</a></li>
                        </ul>
                      </div>
                    </li>

                    <li className="header__item">
                      <Link href="/" className="header__link speech-text">SERVICES</Link>
                      <div className="hover-items">
                        <ul className="hover-items__list">
                          <li className="subitem"><a className="subitem-link speech-text" href={`/${slug(PAGES[3].name)}`} rel="canonical">CAREER COUNSELLING</a></li>
                          <li className="subitem"><a className="subitem-link speech-text" href={`/${slug(PAGES[4].name)}`} rel="canonical">UNIVERSITY SELECTION</a></li>
                          <li className="subitem"><a className="subitem-link speech-text" href={`/${slug(PAGES[5].name)}`} rel="canonical">ADMISSION GUIDANCE</a></li>
                          <li className="subitem"><a className="subitem-link speech-text" href={`/${slug(PAGES[6].name)}`} rel="canonical">FINANCE ASSISTANCE</a></li>
                          <li className="subitem"><a className="subitem-link speech-text" href={`/${slug(PAGES[7].name)}`} rel="canonical">SCHOLARSHIPS GUIDANCE</a></li>
                          <li className="subitem"><a className="subitem-link speech-text" href={`/${slug(PAGES[8].name)}`} rel="canonical">TRAVELING ASSISTANCE</a></li>
                          <li className="subitem"><a className="subitem-link speech-text" href={`/${slug(PAGES[9].name)}`} rel="canonical">PRE DEPATURE GUIDANCE</a></li>
                          <li className="subitem"><a className="subitem-link speech-text" href={`/${slug(PAGES[10].name)}`} rel="canonical">VISA ASSISTANCE</a></li>
                        </ul>
                      </div>
                    </li>

                    <li className="header__item">
                      <a href="#" className="header__link speech-text">COURSES</a>
                      <div className="hover-items">
                        <ul className="hover-items__list">
                          {STREAMS.map((s) => (
                            <li key={s.id} className="subitem">
                              <a className="subitem-link speech-text" href={`/stream/${s.name}`} rel="canonical">{s.name}</a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>

                    {/* NEET UG — dynamic mega-panel (Year → State/Region → Category) from API */}
                    <NeetUgMenu />

                    {/* MBBS India — dynamic dropdown from /home-mbbs-india, between NEET UG and MBBS Abroad */}
                    <li className="header__item">
                      <Link href="/mbbs/india" rel="canonical" className="header__link speech-text">MBBS INDIA</Link>
                      <div className="hover-items">
                        <ul className="hover-items__list">
                          <li className="subitem"><Link className="subitem-link speech-text" rel="canonical" href="/government-medical-colleges">Government Medical Colleges</Link></li>
                          <li className="subitem"><Link className="subitem-link speech-text" rel="canonical" href="/private-medical-colleges">Private Medical Colleges</Link></li>
                          {(mbbsIndiaData?.states ?? []).map((s) => (
                            <li key={s.id} className="subitem">
                              <Link className="subitem-link speech-text" rel="canonical" href={`/mbbs-in-${s.slug}`}>MBBS in {s.state_name}</Link>
                            </li>
                          ))}
                          <li className="subitem"><Link className="subitem-link speech-text" href="/mbbs/india" rel="canonical">View All States</Link></li>
                        </ul>
                      </div>
                    </li>

                    <li className="header__item">
                      <Link href="/mbbs/abroad" rel="canonical" className="header__link speech-text">MBBS ABROAD</Link>
                      <div className="hover-items">
                        <ul className="hover-items__list">
                          {COUNTRIES.map((c) => (
                            <li key={c.id} className="header__item subitem has-child" style={{ marginLeft: 0 }}>
                              <a className="subitem-link speech-text" rel="canonical" href={`/${slug(c.name)}`}>{c.name}</a>
                            </li>
                          ))}
                          <li className="subitem"><Link className="subitem-link speech-text" href="/mbbs/abroad" rel="canonical">View All Countries</Link></li>
                        </ul>
                      </div>
                    </li>

                    {/* Study in India — static dropdown (doc §1.3), placed after MBBS Abroad */}
                    <li className="header__item">
                      <Link href="/study-in-india" rel="canonical" className="header__link speech-text">STUDY IN INDIA</Link>
                      <div className="hover-items">
                        <ul className="hover-items__list">
                          {STUDY_IN_INDIA.map((m) => (
                            <li key={m.href} className="subitem">
                              <a className="subitem-link speech-text" rel="canonical" href={m.href}>{m.label}</a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>

                    <li className="header__item">
                      <a href="#" className="header__link speech-text">MEDIA</a>
                      <div className="hover-items">
                        <ul className="hover-items__list">
                          <li className="subitem"><Link className="subitem-link speech-text" href="/photo/gallery" rel="canonical">PHOTO GALLERY</Link></li>
                          <li className="subitem"><Link className="subitem-link speech-text" href="/video/gallery" rel="canonical">VIDEO GALLERY</Link></li>
                          <li className="subitem"><Link className="subitem-link speech-text" href="/event-media" rel="canonical">EVENTS AND MEDIA</Link></li>
                        </ul>
                      </div>
                    </li>

                    <li className="header__item"><Link href="/reach-us" rel="canonical" className="header__link speech-text">REACH US</Link></li>

                    <li className="header__item">
                      <a href="#" className="header__link speech-text">STUDENT CORNER </a>
                      <div className="hover-items">
                        <ul className="hover-items__list">
                          <li className="subitem"><Link className="subitem-link speech-text" href="/student-corner/Scholarships" rel="canonical">SCHOLARSHIPS</Link></li>
                          <li className="subitem"><Link className="subitem-link speech-text" href="/student-corner/Study-Material" rel="canonical">STUDY MATERIAL</Link></li>
                          <li className="subitem"><Link className="subitem-link speech-text" href="/student-corner/Jobs" rel="canonical">JOBS</Link></li>
                          <li className="subitem"><Link className="subitem-link speech-text" href="/student-corner/Result" rel="canonical">RESULTS</Link></li>
                          <li className="subitem"><Link className="subitem-link speech-text" href="/student-corner/Notifications" rel="canonical">NOTIFICATIONS</Link></li>
                          <li className="subitem"><Link className="subitem-link speech-text" href="/student-corner/Edu-News" rel="canonical">EDU NEWS</Link></li>
                        </ul>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Mini apply form */}
              <div className="apply_form_mini">
                <div role="form" className="wpcf7" lang="ru-RU" dir="ltr">
                  <form ref={miniFormRef} className="wpcf7-form init" onSubmit={onMiniFormSubmit}>
                    <div className="apply_form_mini_label">
                      <input type="hidden" name="type" value="top-header" readOnly />
                      <input type="text" name="name" defaultValue="" size={40} maxLength={25} className="wpcf7-form-control wpcf7-text apply_form_mini_input_fname" placeholder="Full Name" />
                    </div>
                    <div className="apply_form_mini_label">
                      <input type="text" name="course" defaultValue="" size={40} className="wpcf7-form-control wpcf7-text apply_form_mini_input_country" placeholder="Course" />
                    </div>
                    <div className="apply_form_mini_label">
                      <input type="tel" name="tnumber" defaultValue="" className="wpcf7-form-control wpcf7-text wpcf7-tel apply_form_mini_input_tnumber" placeholder="Phone number" />
                    </div>
                    <div className="apply_form_mini_label">
                      <input type="email" name="email" defaultValue="" size={40} className="wpcf7-form-control wpcf7-text wpcf7-email apply_form_mini_input_email" placeholder="Email Adress" />
                    </div>
                    <div>
                      <input type="submit" value="Submit" className="wpcf7-form-control has-spinner wpcf7-submit btn btn--submit admission-form__btn apply_form_mini_btn" />
                    </div>
                  </form>
                </div>
              </div>
            </nav>

            <div className="connection-info__item connection-info__item--tablet connection-info--tablet connection-info--tablet-main">
              <form
                className="search"
                onSubmit={(e) => {
                  e.preventDefault()
                  const val = (e.currentTarget.elements.namedItem('s') as HTMLInputElement)?.value ?? ''
                  setSearchQuery(val)
                  setSearchOpen(true)
                }}
              >
                <input
                  type="text"
                  name="s"
                  placeholder="search..."
                  className="search__input"
                  onFocus={() => setSearchOpen(true)}
                  readOnly
                />
                <button
                  className="search__btn"
                  type="button"
                  aria-label="Open search"
                  onClick={() => { setSearchQuery(''); setSearchOpen(true) }}
                >
                  <img src="/vendor/themes/edu/img/icons/icon_search.svg" loading="lazy" alt="search" />
                </button>
              </form>
            </div>

            <a
              href="#"
              onClick={(e) => { e.preventDefault(); openDialog() }}
              className="btn connection-info__btn connection-info__btn--red connection-info__btn--tablet"
            >
              Apply online
            </a>

            <div className="header_mobile_right">
              <ul className="social-links-list social-links-list--mobile" style={{ alignItems: 'center' }}>
                <li className="social-links-item">
                  <a href={`https://wa.me/${WHATSAPP}`} rel="nofollow" className="social-links-link">
                    <img className="social-links-icon" src="/vendor/themes/edu/img/icons/whatsapp-blue.svg" loading="lazy" alt="Edu Plan Consultants" />
                  </a>
                </li>
                <li className="social-links-item">
                  <a href={INSTAGRAM} rel="nofollow" className="social-links-link">
                    <img className="social-links-icon" src="/vendor/themes/edu/img/icons/instagram-sketched-blue.svg" loading="lazy" alt="Edu Plan Consultants" />
                  </a>
                </li>
                <li className="social-links-item">
                  <a href={LINKEDIN} rel="nofollow" className="social-links-link">
                    <img className="social-links-icon" src="/vendor/themes/edu/img/icons/linkedin-blue.svg" loading="lazy" alt="Edu Plan Consultants" />
                  </a>
                </li>
                <li className="social-links-item">
                  <a href={YOUTUBE} rel="nofollow" className="social-links-link">
                    <img className="social-links-icon" src="/vendor/themes/edu/img/icons/youtube-blue.svg" loading="lazy" alt="Edu Plan Consultants" />
                  </a>
                </li>
                <li className="social-links-item">
                  <div
                    id="menu"
                    className="menu"
                    role="button"
                    tabIndex={0}
                    aria-label="Open menu"
                    aria-expanded={mobileNavOpen}
                    onClick={() => setMobileNavOpen((o) => !o)}
                  >
                    <img className="social-links-icon" src="/vendor/themes/edu/img/icons/menu.svg" loading="lazy" alt="menu" />
                    <img className="social-links-icon" src="/vendor/themes/edu/img/icons/menu_not.svg" loading="lazy" alt="menu" />
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); openDialog() }}
                className="btn connection-info__btn connection-info__btn--red connection-info__btn--sticky"
                rel="nofollow"
              >
                Apply online
              </a>
            </div>
          </div>
        </div>
      </header>

      <MobileNav
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        streams={STREAMS}
        countries={COUNTRIES}
        pages={PAGES}
        logo={HEADER_LOGO}
        onApply={openDialog}
      />

      <SearchModal
        open={searchOpen}
        initialQuery={searchQuery}
        onClose={() => { setSearchOpen(false); setSearchQuery('') }}
      />
    </>
  )
}
