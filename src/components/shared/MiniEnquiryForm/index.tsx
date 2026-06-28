'use client'

import { useRef, useState, useEffect } from 'react'
import { toast } from 'sonner'
import { useEnquiryOtp } from '@/hooks/useEnquiryOtp'
import { CountryCodeSelect } from '@/components/shared/CountryCodeSelect'

interface Props {
  /** 'header' = horizontal mini form; 'footer' = footer form row */
  variant: 'header' | 'footer'
}

export function MiniEnquiryForm({ variant }: Props) {
  const { phase, loading, error, countdown, sendOtp, verify, resend, reset } = useEnquiryOtp()
  const [dialCode, setDialCode] = useState('+91')
  const [otp, setOtp] = useState('')
  const otpRef = useRef<HTMLInputElement>(null)

  const isHeader = variant === 'header'
  const inputCls = isHeader ? 'wpcf7-form-control wpcf7-text' : 'wpcf7-form-control wpcf7-text footer-form__input'

  useEffect(() => {
    if (phase === 'otp') otpRef.current?.focus()
  }, [phase])

  useEffect(() => {
    if (phase !== 'done') return
    toast.success('Enquiry submitted! We will contact you shortly.')
    const t = setTimeout(reset, 3500)
    return () => clearTimeout(t)
  }, [phase, reset])

  const onFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    await sendOtp({
      name: String(fd.get('name') ?? '').trim(),
      countryCode: dialCode,
      whatsappNo: String(fd.get('tnumber') ?? '').replace(/\D/g, ''),
      email: String(fd.get('email') ?? '').trim(),
      program: String(fd.get('program') ?? '').trim() || 'General Enquiry',
    })
  }

  const onOtpSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    await verify(otp.trim())
  }

  const formClass = isHeader ? 'wpcf7-form init' : 'footer-form wpcf7-form init'

  /* ── Success ── */
  if (phase === 'done') {
    return (
      <div className={formClass} style={{ justifyContent: 'center' }}>
        <p style={{ color: isHeader ? '#0031C4' : '#fff', fontWeight: 600, fontSize: 14, margin: 0, padding: '6px 0' }}>
          ✓ Thank you! We&apos;ll be in touch shortly.
        </p>
      </div>
    )
  }

  /* ── OTP verification ── */
  if (phase === 'otp') {
    return (
      <form className={formClass} onSubmit={onOtpSubmit} style={{ alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 12, color: isHeader ? '#333' : '#fff', whiteSpace: 'nowrap' }}>
          OTP sent on WhatsApp
        </span>
        <input
          ref={otpRef}
          type="text"
          inputMode="numeric"
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 8))}
          placeholder="Enter OTP"
          required
          maxLength={8}
          className={inputCls}
          style={{ width: 120 }}
        />
        <button
          type="submit"
          disabled={loading || otp.length < 4}
          className={isHeader ? 'wpcf7-form-control wpcf7-submit btn btn--submit admission-form__btn apply_form_mini_btn' : 'wpcf7-form-control wpcf7-submit footer-form__btn'}
        >
          {loading ? '…' : 'Verify'}
        </button>
        <button
          type="button"
          disabled={loading || countdown > 0}
          onClick={() => { resend(); setOtp('') }}
          style={{ background: 'none', border: 'none', cursor: countdown > 0 ? 'default' : 'pointer', fontSize: 12, color: isHeader ? '#666' : '#dfe7ff', padding: 0 }}
        >
          {countdown > 0 ? `Resend in ${countdown}s` : 'Resend'}
        </button>
        {error && <span style={{ color: isHeader ? '#d00' : '#ffd2d2', fontSize: 12, width: '100%' }}>{error}</span>}
      </form>
    )
  }

  /* ── Main form ── */
  if (isHeader) {
    return (
      <form className={formClass} onSubmit={onFormSubmit}>
        <input type="hidden" name="type" value="top-header" readOnly />
        <div className="apply_form_mini_label">
          <input type="text" name="name" required maxLength={50} className="wpcf7-form-control wpcf7-text apply_form_mini_input_fname" placeholder="Full Name" />
        </div>
        <div className="apply_form_mini_label">
          <input type="text" name="program" className="wpcf7-form-control wpcf7-text apply_form_mini_input_country" placeholder="Course" />
        </div>
        <div className="apply_form_mini_label" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <CountryCodeSelect
            value={dialCode}
            onChange={setDialCode}
            buttonStyle={{ height: '1.75rem', minHeight: '1.75rem', borderRadius: '1.875rem', fontSize: '0.75rem', padding: '0 6px' }}
          />
          <input type="tel" name="tnumber" required className="wpcf7-form-control wpcf7-text wpcf7-tel apply_form_mini_input_tnumber" placeholder="WhatsApp No." style={{ width: '6rem' }} />
        </div>
        <div className="apply_form_mini_label">
          <input type="email" name="email" required className="wpcf7-form-control wpcf7-text wpcf7-email apply_form_mini_input_email" placeholder="Email Address" />
        </div>
        <div>
          <button type="submit" disabled={loading} className="wpcf7-form-control wpcf7-submit btn btn--submit admission-form__btn apply_form_mini_btn">
            {loading ? '…' : 'Submit'}
          </button>
        </div>
        {error && <div style={{ color: '#d00', fontSize: 11, width: '100%', paddingTop: 2 }}>{error}</div>}
      </form>
    )
  }

  /* footer */
  return (
    <form className={formClass} onSubmit={onFormSubmit}>
      <input type="hidden" name="type" value="footer" readOnly />
      <span className="wpcf7-form-control-wrap" data-name="your-name">
        <input type="text" name="name" required className="wpcf7-form-control wpcf7-text footer-form__input" placeholder="Full Name" />
      </span>
      <span className="wpcf7-form-control-wrap" data-name="your-course">
        <input type="text" name="program" className="wpcf7-form-control wpcf7-text footer-form__input" placeholder="Type Course Name" />
      </span>
      <span className="wpcf7-form-control-wrap" data-name="your-phone" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
        <CountryCodeSelect value={dialCode} onChange={setDialCode} buttonStyle={{ minHeight: 38 }} />
        <input type="tel" name="tnumber" required className="wpcf7-form-control wpcf7-text footer-form__input" placeholder="WhatsApp Number" style={{ width: '9rem', margin: 0 }} />
      </span>
      <span className="wpcf7-form-control-wrap" data-name="your-mail">
        <input type="email" name="email" required className="wpcf7-form-control wpcf7-text wpcf7-email footer-form__input" placeholder="Type Email" />
      </span>
      <button type="submit" disabled={loading} className="wpcf7-form-control has-spinner wpcf7-submit footer-form__btn">
        {loading ? '…' : 'Submit'}
      </button>
      {error && <span style={{ color: '#ffd2d2', fontSize: 12, width: '100%', display: 'block', marginTop: 6 }}>{error}</span>}
    </form>
  )
}
