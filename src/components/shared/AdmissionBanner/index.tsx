'use client'

/* eslint-disable @next/next/no-img-element */

/** 1:1 port of resources/views/frontend/element/admissionbanner.blade.php */

interface AdmissionBannerProps {
  /** Sent as data-country on the apply link, used by the admission form. */
  pageTitle?: string
}

export function AdmissionBanner({ pageTitle = '' }: AdmissionBannerProps) {
  const year = new Date().getFullYear()
  const next = String(year + 1).slice(-2)
  return (
    <section className="academic-header" style={{ display: 'block', marginBottom: '2rem' }}>
      <div>
        <div className="academic-header__content">
          <img className="academic-header__icon" src="/vendor/themes/edu/img/icons/graduation-icon.svg" loading="lazy" alt="graduation" />
          <h2 className="academic-header__title">Admissions</h2>
          <div className="academic">
            <span className="academic__years">{year}-{next}</span>
            <h5 className="academic__title">are open!</h5>
          </div>
          <div className="banner">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault()
                const d = document.getElementById('admissionopen') as HTMLDialogElement | null
                d?.showModal()
              }}
              data-country={pageTitle}
              style={{ marginLeft: 'auto' }}
            >
              apply now
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
