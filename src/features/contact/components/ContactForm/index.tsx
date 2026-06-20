'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { submitFeedback } from '@/features/home/services'

/* eslint-disable @next/next/no-img-element */

/** Port of the #contactform from contact.blade.php. */
export function ContactForm() {
  const [submitting, setSubmitting] = useState(false)

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const form = e.currentTarget
    setSubmitting(true)
    try {
      await submitFeedback({
        name: String(fd.get('name') ?? ''),
        email: String(fd.get('email') ?? ''),
        phone: String(fd.get('phone_no') ?? ''),
        message: `Subject: ${fd.get('subject') ?? ''}\n${fd.get('message') ?? ''}`.trim(),
      })
      form.reset()
      toast.success('Your message has been received. Our counselor will contact you soon.')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form
      id="contactform"
      encType="multipart/form-data"
      onSubmit={onSubmit}
    >
      <div className="row">
        <div className="col-12 col-sm-12 col-md-6">
          <div className="form-group">
            <input type="text" className="form-control" name="name" placeholder="Name" required style={{ width: '100%', border: '1px solid black' }} />
          </div>
        </div>
        <div className="col-12 col-sm-12 col-md-6">
          <div className="form-group">
            <input type="email" className="form-control" name="email" placeholder="Email" required style={{ width: '100%', border: '1px solid black' }} />
          </div>
        </div>
        <div className="col-12 col-sm-12 col-md-6">
          <div className="form-group">
            <input type="tel" className="form-control" name="phone_no" placeholder="Phone No" required style={{ width: '100%', border: '1px solid black' }} maxLength={10} />
          </div>
        </div>
        <div className="col-12 col-sm-12 col-md-6">
          <div className="form-group">
            <input type="text" className="form-control" name="subject" placeholder="Subject" required style={{ width: '100%', border: '1px solid black' }} />
          </div>
        </div>
        <div className="col-12 col-sm-12 col-md-12" style={{ marginBottom: '1rem' }}>
          <div className="form-group">
            <textarea name="message" cols={30} rows={5} className="form-control" placeholder="Write Your Message" style={{ width: '100%' }} />
          </div>
          <button type="submit" disabled={submitting} className="contact-btn" style={{ opacity: submitting ? 0.6 : 1 }}>
            <i className="fa fa-paper-plane" /> {submitting ? 'Sending…' : 'Send Message'}
          </button>
        </div>
      </div>
    </form>
  )
}
