'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { toast } from 'sonner'
import { useSettings } from '@/features/settings/hooks'
import { submitEnquiry } from '@/features/home/services'

/* eslint-disable @next/next/no-img-element */

/** 1:1 port of resources/views/frontend/element/footer.blade.php — content
 *  driven by the /settings API (logo, contact, address, social links, map). */

const FALLBACK = {
  CONTACT_1: '+91 7006 (779) 532',
  CONTACT_2: '+91 7298 (082) 243',
  EMAIL_1: 'info@eduplanconsultants.com',
  EMAIL_2: 'eduplanconsultants@gmail.com',
  LOGO: '/vendor/themes/edu/img/icons/logo_footer.svg',
  WHATSAPP: '917006779532',
  DESC: 'Edu Plan Consultants is a leading education consultancy in Srinagar, J&K. We guide students for MBBS, Engineering, and other courses in India & Abroad.',
  MAP: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3300.123!2d74.79!3d34.083!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDA0JzU5LjkiTiA3NMKwNDknMDkuMyJF!5e0!3m2!1sen!2sin!4v1234567890',
}

const slug = (s: string) => s.replace(/\s+/g, '-').toLowerCase()

export function Footer() {
  const year = new Date().getFullYear()
  const { data: settings } = useSettings()
  const footerFormRef = useRef<HTMLFormElement>(null)

  const onFooterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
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

  // Live values from /settings with fallback constants for SSR + first paint.
  const CONTACT_1 = settings?.contact.primary_phone ?? FALLBACK.CONTACT_1
  const CONTACT_2 = settings?.contact.secondary_phone ?? FALLBACK.CONTACT_2
  const EMAIL_1 = settings?.contact.primary_email ?? FALLBACK.EMAIL_1
  const EMAIL_2 = settings?.contact.secondary_email ?? FALLBACK.EMAIL_2
  const FOOTER_LOGO = settings?.footer.logo ?? FALLBACK.LOGO
  const FOOTER_DESC = settings?.footer.short_note ?? FALLBACK.DESC
  const MAP_EMBED = settings?.website.map_location ?? FALLBACK.MAP
  const WA_PRIMARY = settings?.contact.whatsapp_number ?? FALLBACK.WHATSAPP
  const WA_SECONDARY = CONTACT_2.replace(/\D/g, '')

  return (
    <>
      <a
        href="#"
        className="upBtn"
        onClick={(e) => {
          e.preventDefault()
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }}
      >
        <img src="/vendor/themes/edu/img/icons/arrow_up.svg" alt="Edu Plan Consultants" loading="lazy" className="upArrow" />
      </a>

      <footer className="footer">
        <div className="footer-decarate" />

        <div className="telephones">
          <img src="/vendor/themes/edu/img/icons/telephone.svg" className="telephones__icon" loading="lazy" alt="tel" />
          <div className="telephones__inner">
            <a href={`https://wa.me/${WA_PRIMARY}`} rel="nofollow" className="telephones__link">{CONTACT_1}</a>
            <a href={`https://wa.me/${WA_SECONDARY}`} rel="nofollow" className="telephones__link">{CONTACT_2}</a>
          </div>
        </div>

        <div className="container">
          <h3 className="form-title">Or fill in the form</h3>
          <div role="form" className="wpcf7" lang="ru-RU" dir="ltr">
            <form ref={footerFormRef} className="wpcf7-form init" onSubmit={onFooterSubmit}>
              <input type="hidden" name="type" value="footer" />
              <span className="wpcf7-form-control-wrap" data-name="your-name">
                <input type="text" name="name" defaultValue="" className="wpcf7-form-control wpcf7-text footer-form__input" placeholder="Full Name" />
              </span>
              <span className="wpcf7-form-control-wrap" data-name="your-course">
                <input type="text" name="course" defaultValue="" className="wpcf7-form-control wpcf7-text footer-form__input" placeholder="Type Course Name" />
              </span>
              <span className="wpcf7-form-control-wrap" data-name="your-phone">
                <input type="number" name="tnumber" className="wpcf7-form-control wpcf7-text" placeholder="Type Phone Number" />
              </span>
              <span className="wpcf7-form-control-wrap" data-name="your-mail">
                <input type="email" name="email" defaultValue="" className="wpcf7-form-control wpcf7-text wpcf7-email footer-form__input" placeholder="Type Email" />
              </span>
              <input type="submit" value="Submit" className="wpcf7-form-control has-spinner wpcf7-submit footer-form__btn" />
            </form>
          </div>

          <div className="footer-items">
            <div className="footer-item">
              <img src={FOOTER_LOGO} style={{ marginBottom: 10 }} alt="Edu Plan Consultants-Logo" />
              <p className="footer-item__text">{FOOTER_DESC}</p>
            </div>

            <div className="footer-item footer-item--contact cus_mar_top">
              <ul>
                <li><h3 className="footer-item__title">Quick links</h3></li>
                <li className="footer-item__list-item"><a className="footer-item__subtitle footer-item__hover-link" href={`/${slug('ABOUT EPC')}`}>WHO WE ARE</a></li>
                <li className="footer-item__list-item"><a className="footer-item__subtitle footer-item__hover-link" href={`/${slug('REFUND POLICY')}`}>REFUND POLICY</a></li>
                <li className="footer-item__list-item"><a className="footer-item__subtitle footer-item__hover-link" href={`/${slug('PRIVACY POLICY')}`}>PRIVACY POLICY</a></li>
                <li className="footer-item__list-item"><a className="footer-item__subtitle footer-item__hover-link" href={`/${slug('TERMS AND CONDITIONS')}`}>TERMS &amp; CONDITIONS</a></li>
                <li className="footer-item__list-item"><Link className="footer-item__subtitle footer-item__hover-link" href="/reach-us">REACH US</Link></li>
              </ul>
            </div>

            <div className="footer-item footer-item--contact cus_mar_top">
              <h3 className="footer-item__title">Get In Touch</h3>
              <h4 className="footer-item__subtitle footer-item__subtitle--item">For Admissions:</h4>
              <a href={`https://wa.me/${WA_PRIMARY}`} rel="nofollow" className="footer-item__link"> Call/WhatsApp: {CONTACT_1}</a>
              <a href={`https://wa.me/${WA_SECONDARY}`} rel="nofollow" className="footer-item__link"> Call/WhatsApp: {CONTACT_2}</a>
              <a href={`mailto:${EMAIL_2}`} rel="nofollow" className="footer-item__link"> Email: {EMAIL_2}</a>
              <a href={`mailto:${EMAIL_1}`} rel="nofollow" className="footer-item__link"> Email: {EMAIL_1}</a>
              <br />
              <h4 className="footer-item__subtitle footer-item__subtitle--item footer-item__subtitle--last">For Document Attestation:</h4>
              <a href="https://wa.me/+919018341235" rel="nofollow" className="footer-item__link"> Call/WhatsApp: +91 95416 11235 </a>
              <a href="mailto:amir@edupalanconsultants.com" rel="nofollow" className="footer-item__link"> Email: amir@edupalanconsultants.com</a>
            </div>

            <div className="footer-item footer-item--contact">
              <h3 className="footer-item__title">Find us</h3>
              <div style={{ position: 'relative', width: '100%', height: 0, paddingBottom: '56.25%' }}>
                <iframe
                  src={MAP_EMBED}
                  title="EPC - Location"
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="copiright">© Edu Plan Consultants 2009-{year}. All Rights Reserved.</div>
      </footer>
    </>
  )
}
