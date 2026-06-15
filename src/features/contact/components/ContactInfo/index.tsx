'use client'

import { useSettings } from '@/features/settings/hooks'
import { ContactForm } from '@/features/contact/components/ContactForm'

/* eslint-disable @next/next/no-img-element */

/** Map + form + 4-column contact-info grid for the reach-us page.
 *  Mirrors resources/views/frontend/contact.blade.php — data from /settings. */
export function ContactInfo() {
  const { data: settings } = useSettings()

  const ADDRESS = settings?.contact.address ?? 'Srinagar, Jammu & Kashmir, India'
  const CONTACT_1 = settings?.contact.primary_phone ?? '+91 7006 (779) 532'
  const CONTACT_2 = settings?.contact.secondary_phone ?? '+91 7298 (082) 243'
  const EMAIL_1 = settings?.contact.primary_email ?? 'info@eduplanconsultants.com'
  const EMAIL_2 = settings?.contact.secondary_email ?? 'eduplanconsultants@gmail.com'
  const HOURS = settings?.contact.business_hours ?? 'Monday to Saturday : 10 AM to 6 PM'
  const MAP = settings?.website.map_location ?? ''

  return (
    <>
      <div className="contact-wrapper">
        <div className="row">
          <div className="col-12 col-sm-12 col-md-6">
            <div className="contact-map">
              {MAP && (
                <iframe
                  src={MAP}
                  style={{ border: 0 }}
                  title="Contact us - EPC"
                  allowFullScreen
                  loading="lazy"
                />
              )}
            </div>
          </div>
          <div className="col-12 col-sm-12 col-md-6">
            <div className="contact-form">
              <div className="contact-form-header">
                <h2 style={{ color: '#FF0000' }}>Get In Touch</h2>
                <p>We&apos;re Here to Provide You With the Best and Most Accurate Knowledge of Studying in India &amp; Abroad.</p>
              </div>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>

      <div className="contact-content">
        <div className="row">
          <div className="col-md-12 col-lg-3">
            <div className="contact-info">
              <i className="fa fa-map-marker" />
              <h5>Office Address</h5>
              <p>{ADDRESS}</p>
            </div>
          </div>
          <div className="col-md-12 col-lg-3">
            <div className="contact-info">
              <i className="fa fa-phone" />
              <h5>Call Us</h5>
              <p>{CONTACT_1}</p>
              <p>{CONTACT_2}</p>
            </div>
          </div>
          <div className="col-md-12 col-lg-3">
            <div className="contact-info">
              <i className="fa fa-envelope" />
              <h5>Email Us</h5>
              <p><a href={`mailto:${EMAIL_1}`} style={{ color: 'white' }}>{EMAIL_1}</a></p>
              <p><a href={`mailto:${EMAIL_2}`} style={{ color: 'white' }}>{EMAIL_2}</a></p>
            </div>
          </div>
          <div className="col-md-12 col-lg-3">
            <div className="contact-info">
              <i className="fa fa-clock-o" />
              <h5>Office Open</h5>
              <p>{HOURS}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
