'use client'

import { useRef, useState, useEffect } from 'react'
import { toast } from 'sonner'
import Image from 'next/image'
import { useEnquiryOtp } from '@/hooks/useEnquiryOtp'
import { CountryCodeSelect } from '@/components/shared/CountryCodeSelect'

export function AdmissionSection() {
  const { phase, loading, error, countdown, sendOtp, verify, resend, reset } = useEnquiryOtp()
  const [dialCode, setDialCode] = useState('+91')
  const [otp, setOtp] = useState('')
  const otpRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (phase === 'otp') otpRef.current?.focus()
  }, [phase])

  useEffect(() => {
    if (phase !== 'done') return
    toast.success('Enquiry submitted! We will contact you shortly.')
    const t = setTimeout(reset, 3000)
    return () => clearTimeout(t)
  }, [phase, reset])

  const onFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    await sendOtp({
      name: String(fd.get('name') ?? '').trim(),
      countryCode: dialCode,
      whatsappNo: String(fd.get('phone') ?? '').replace(/\D/g, ''),
      email: String(fd.get('email') ?? '').trim(),
      program: String(fd.get('program') ?? '').trim() || 'General Enquiry',
    })
  }

  const onOtpSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    await verify(otp.trim())
  }

  return (
    <section className="admission relative overflow-hidden py-12 md:py-16">
      {/* Blue diamond decoration */}
      <div className="diamond-decorate absolute -left-[10.4375rem] top-[calc(50%-2.375rem)] hidden h-[10.5rem] w-[10.5rem] rotate-45 rounded-[1.75rem] bg-brand-blue shadow-md lg:block">
        <div className="absolute left-[30%] top-[74%] h-[9.125rem] w-[9.125rem] translate-x-[-50%] translate-y-[-50%] rotate-0 rounded-[1.75rem] border-[0.25rem] border-brand-blue" />
      </div>

      <div className="epc-container">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-12">
          {/* Steps */}
          <div className="flex-1">
            <div className="mb-8 text-center">
              <h3 className="mb-2 text-2xl font-bold uppercase text-text-dark md:text-[2.875rem]">
                ONLINE ADMISSION PROCESS
              </h3>
              <div className="title-line mx-auto">
                <span className="title-line-inner" />
              </div>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-text-medium md:text-base">
                We provide the best assistance to make the Admission Process as easy as possible.
                Follow simple steps and consult our managers along the way.
              </p>
              <div className="title-line mx-auto mt-2">
                <span className="title-line-inner" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <Step icon="/icons/step-1.svg" title="Choose the Course" text="Consult with us to define the perfect university just for you." number="01" />
              <Step icon="/icons/step-2.svg" title="Apply Online" text="Start your application online to get the Invitation Letter." number="02" />
              <Step icon="/icons/step-3.svg" title="Obtain a VISA" text="Let us take care of your documents and VISA process." number="03" />
              <Step icon="/icons/step-4.svg" title="Arrive to Study" text="Meet our representative at the airport and start your classes!" number="04" />
            </div>
          </div>

          {/* Admission enquiry form */}
          <div className="w-full lg:w-80">
            <div className="rounded-xl bg-brand-blue p-6 shadow-lg">
              <h3 className="mb-1 text-center text-lg font-bold uppercase text-white">
                COMPLETE THE FORM
              </h3>
              <p className="mb-4 text-center text-xs leading-tight text-white/80">
                Fill in the online application form to apply right now!
              </p>

              {phase === 'done' ? (
                <div className="py-6 text-center">
                  <p className="text-base font-semibold text-white">✓ Submitted!</p>
                  <p className="mt-2 text-xs text-white/80">We&apos;ll be in touch shortly.</p>
                </div>
              ) : phase === 'otp' ? (
                /* ── OTP step — same card styling ── */
                <form onSubmit={onOtpSubmit} className="space-y-3">
                  <p className="text-xs text-white/80">OTP sent to your WhatsApp. Enter it below to confirm.</p>
                  <div>
                    <input
                      ref={otpRef}
                      type="text"
                      inputMode="numeric"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 8))}
                      required
                      maxLength={8}
                      placeholder="Enter OTP"
                      className="admission-input"
                    />
                  </div>
                  {error && <p className="text-xs text-yellow-300">{error}</p>}
                  <button
                    type="submit"
                    disabled={loading || otp.length < 4}
                    className="w-full min-h-[44px] rounded-md bg-brand-red py-3 font-semibold text-white hover:bg-brand-red-dark disabled:opacity-60"
                  >
                    {loading ? 'Verifying…' : 'Verify & Submit'}
                  </button>
                  <button
                    type="button"
                    disabled={loading || countdown > 0}
                    onClick={() => { resend(); setOtp('') }}
                    className="w-full text-xs text-white/70 disabled:opacity-50"
                    style={{ background: 'none', border: 'none', cursor: countdown > 0 ? 'default' : 'pointer', padding: '4px 0' }}
                  >
                    {countdown > 0 ? `Resend OTP in ${countdown}s` : 'Resend OTP'}
                  </button>
                </form>
              ) : (
                /* ── Main form step ── */
                <form onSubmit={onFormSubmit} noValidate className="space-y-3">
                  <div>
                    <input name="name" type="text" required placeholder="Full name" className="admission-input" />
                  </div>
                  <div>
                    <input name="program" type="text" placeholder="Type Course" className="admission-input" />
                  </div>
                  <div>
                    <input name="email" type="email" required placeholder="Type Email" className="admission-input" />
                  </div>
                  {/* Country code + WhatsApp number */}
                  <div style={{ display: 'flex', gap: 6 }}>
                    <CountryCodeSelect value={dialCode} onChange={setDialCode} buttonStyle={{ minHeight: 44, borderRadius: 6 }} />
                    <input name="phone" type="tel" required placeholder="WhatsApp Number" className="admission-input" maxLength={15} style={{ flex: 1, minWidth: 0 }} />
                  </div>
                  {error && <p className="text-xs text-yellow-300">{error}</p>}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full min-h-[44px] rounded-md bg-brand-red py-3 font-semibold text-white hover:bg-brand-red-dark disabled:opacity-60"
                  >
                    {loading ? 'Sending OTP…' : 'Send'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Arrow decoration */}
      <Image
        src="/icons/arrow-decorate_admission.svg"
        alt=""
        width={160}
        height={200}
        className="absolute right-0 top-0 hidden opacity-20 lg:block"
      />
    </section>
  )
}

function Step({ icon, title, text, number }: { icon: string; title: string; text: string; number: string }) {
  return (
    <div className="step_block flex flex-col items-center text-center">
      <Image src={icon} alt={title} width={64} height={64} className="mb-3 h-16 w-16" />
      <h4 className="mb-1 text-sm font-semibold text-text-dark">{title}</h4>
      <p className="mb-2 text-xs leading-relaxed text-text-medium">{text}</p>
      <p className="text-xs uppercase text-text-muted">step</p>
      <p className="text-3xl font-bold text-brand-blue opacity-20">{number}</p>
    </div>
  )
}
