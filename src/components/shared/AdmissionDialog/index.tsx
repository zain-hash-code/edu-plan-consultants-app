'use client'

import { useRef, useState, useEffect } from 'react'
import { toast } from 'sonner'
import { useEnquiryOtp } from '@/hooks/useEnquiryOtp'
import { CountryCodeSelect } from '@/components/shared/CountryCodeSelect'

/** "Apply Online" modal — opened by the header Apply Online button. */

export function AdmissionDialog() {
  const { phase, loading, error, countdown, sendOtp, verify, resend, reset } = useEnquiryOtp()
  const [dialCode, setDialCode] = useState('+91')
  const [otp, setOtp] = useState('')
  const otpRef = useRef<HTMLInputElement>(null)

  const close = () => {
    const d = document.getElementById('admissionopen') as HTMLDialogElement | null
    d?.close()
    reset()
    setOtp('')
  }

  useEffect(() => {
    if (phase === 'otp') otpRef.current?.focus()
  }, [phase])

  useEffect(() => {
    if (phase !== 'done') return
    toast.success('Your Admission Request has been received. We will contact you shortly.')
    const t = setTimeout(close, 2500)
    return () => clearTimeout(t)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase])

  const onFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    await sendOtp({
      name: String(fd.get('f_name') ?? '').trim(),
      countryCode: dialCode,
      whatsappNo: String(fd.get('contactno') ?? '').replace(/\D/g, ''),
      email: String(fd.get('email') ?? '').trim(),
      program: String(fd.get('program') ?? '').trim() || 'General Enquiry',
    })
  }

  const onOtpSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    await verify(otp.trim())
  }

  return (
    <dialog id="admissionopen" style={{ overflow: 'visible' }}>
      <h2 className="mfontsize" style={{ textAlign: 'center' }}>
        <span style={{ color: '#0031C4', textTransform: 'uppercase' }}>Apply Online</span>
      </h2>
      <div>
        {phase === 'otp' || phase === 'done' ? (
          /* ── OTP / Done step — same modal shell, same button styles ── */
          <form className="onlineformsubmit wpcf7-form init" onSubmit={onOtpSubmit}>
            <div className="row" style={{ padding: 0, marginRight: 0, marginLeft: 0 }}>
              {phase === 'done' ? (
                <div className="col-sm-12" style={{ padding: '24px 0', textAlign: 'center' }}>
                  <p style={{ fontSize: 16, color: '#0031C4', fontWeight: 600 }}>✓ Application Submitted!</p>
                  <p style={{ color: '#555', marginTop: 8 }}>We&apos;ll be in touch shortly.</p>
                </div>
              ) : (
                <>
                  <div className="col-sm-12">
                    <p className="text-apply-name" style={{ marginBottom: 6 }}>
                      An OTP has been sent to your WhatsApp number. Please enter it to confirm.
                    </p>
                  </div>
                  <div className="col-sm-12 col-md-6 col-lg-6">
                    <p className="text-apply-name">
                      OTP Code<sup style={{ color: '#ff0000' }}>∗</sup><br />
                      <span className="wpcf7-form-control-wrap">
                        <input
                          ref={otpRef}
                          type="text"
                          inputMode="numeric"
                          value={otp}
                          onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 8))}
                          required
                          maxLength={8}
                          placeholder="Enter OTP"
                          className="wpcf7-form-control wpcf7-text admission-form__input"
                        />
                      </span>
                    </p>
                  </div>
                  <div className="col-sm-12 col-md-6 col-lg-6" style={{ display: 'flex', alignItems: 'flex-end', paddingBottom: 8 }}>
                    <button
                      type="button"
                      disabled={loading || countdown > 0}
                      onClick={() => { resend(); setOtp('') }}
                      className="wpcf7-form-control wpcf7-text admission-form__input"
                      style={{ cursor: countdown > 0 ? 'default' : 'pointer', background: 'none', border: '1px solid #ccc', textAlign: 'center' }}
                    >
                      {countdown > 0 ? `Resend in ${countdown}s` : 'Resend OTP'}
                    </button>
                  </div>
                  {error && (
                    <div className="col-sm-12">
                      <p style={{ color: '#d00', fontSize: 13, marginBottom: 4 }}>{error}</p>
                    </div>
                  )}
                </>
              )}
              <div className="col-sm-12 col-md-12 col-lg-12">
                <div style={{ float: 'right' }}>
                  <button
                    type="button"
                    className="btn btn-sm btn-cancel"
                    style={{ border: 'unset', color: 'white', backgroundColor: 'red' }}
                    onClick={close}
                  >
                    Close
                  </button>
                  &nbsp;
                  {phase === 'otp' && (
                    <button
                      type="submit"
                      disabled={loading || otp.length < 4}
                      className="btn btn-sm btn-submit"
                      style={{ border: 'unset', color: 'white', backgroundColor: '#0031C4', opacity: loading || otp.length < 4 ? 0.6 : 1 }}
                    >
                      <span>{loading ? 'Verifying…' : 'Verify & Submit'}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </form>
        ) : (
          /* ── Main form step ── */
          <form
            id="applyonlineformsubmit"
            encType="multipart/form-data"
            className="onlineformsubmit wpcf7-form init"
            onSubmit={onFormSubmit}
          >
            <input type="hidden" name="type" value="applyonline" />
            <div>
              <div className="row" style={{ padding: 0, marginRight: 0, marginLeft: 0 }}>
                <div className="col-sm-12 col-md-6 col-lg-6">
                  <p className="text-apply-name">
                    Name<sup className="required-asterisk">∗</sup><br />
                    <span className="wpcf7-form-control-wrap" data-name="firstname">
                      <input type="text" name="f_name" required defaultValue="" size={40} className="wpcf7-form-control wpcf7-text admission-form__input" placeholder="Name" />
                    </span>
                  </p>
                </div>
                <div className="col-sm-12 col-md-6 col-lg-6">
                  <div className="text-apply-name" style={{ margin: '1em 0' }}>
                    WhatsApp No.<sup style={{ color: '#ff0000' }}>∗</sup><br />
                    <span className="wpcf7-form-control-wrap" style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                      <CountryCodeSelect
                        value={dialCode}
                        onChange={setDialCode}
                        buttonStyle={{
                          minHeight: 0,
                          height: 'auto',
                          padding: '0.875rem 0.625rem',
                          border: 'none',
                          borderRadius: '0.375rem',
                          marginBottom: '0.75rem',
                          background: '#fff',
                          boxShadow: 'inset 0 0.125rem 0.375rem rgba(0,0,0,0.2)',
                        }}
                      />
                      <input type="tel" name="contactno" required defaultValue="" className="wpcf7-form-control wpcf7-text admission-form__input" placeholder="WhatsApp No." maxLength={15} style={{ flex: 1, minWidth: 0 }} />
                    </span>
                  </div>
                </div>
                <div className="col-sm-12 col-md-6 col-lg-6">
                  <p className="text-apply-name">
                    Email-Id.<sup style={{ color: '#ff0000' }}>∗</sup><br />
                    <span className="wpcf7-form-control-wrap">
                      <input type="email" name="email" defaultValue="" size={40} required className="wpcf7-form-control wpcf7-text admission-form__input" placeholder="Email" />
                    </span>
                  </p>
                </div>
                <div className="col-sm-12 col-md-6 col-lg-6">
                  <p className="text-apply-name">
                    Program<sup style={{ color: '#ff0000' }}>∗</sup><br />
                    <span className="wpcf7-form-control-wrap">
                      <input type="text" name="program" defaultValue="" size={40} required className="wpcf7-form-control wpcf7-text admission-form__input" placeholder="e.g. MBBS" />
                    </span>
                  </p>
                </div>
                {error && (
                  <div className="col-sm-12">
                    <p style={{ color: '#d00', fontSize: 13, marginBottom: 4 }}>{error}</p>
                  </div>
                )}
                <div className="col-sm-12 col-md-12 col-lg-12">
                  <div style={{ float: 'right' }}>
                    <button
                      type="button"
                      className="btn btn-sm btn-cancel"
                      style={{ border: 'unset', color: 'white', backgroundColor: 'red' }}
                      onClick={close}
                    >
                      Close
                    </button>
                    &nbsp;
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn btn-sm btn-submit"
                      style={{ border: 'unset', color: 'white', backgroundColor: '#0031C4', opacity: loading ? 0.6 : 1 }}
                    >
                      <span>{loading ? 'Sending OTP…' : 'Submit'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
      <button onClick={close} aria-label="close" className="x">❌</button>
    </dialog>
  )
}
