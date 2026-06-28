'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { sendEnquiryOtp, verifyEnquiry } from '@/lib/enquiry-api'

export type OtpPhase = 'form' | 'otp' | 'done'

export interface EnquiryPayload {
  name: string
  countryCode: string
  whatsappNo: string
  email: string
  program: string
}

export function useEnquiryOtp() {
  const [phase, setPhase] = useState<OtpPhase>('form')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [countdown, setCountdown] = useState(0)
  const payloadRef = useRef<EnquiryPayload | null>(null)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current) }, [])

  const startCountdown = (seconds: number) => {
    if (timerRef.current) clearInterval(timerRef.current)
    setCountdown(seconds)
    timerRef.current = setInterval(() => {
      setCountdown((s) => {
        if (s <= 1) { clearInterval(timerRef.current!); return 0 }
        return s - 1
      })
    }, 1000)
  }

  const sendOtp = useCallback(async (payload: EnquiryPayload) => {
    setLoading(true)
    setError(null)
    try {
      payloadRef.current = payload
      const res = await sendEnquiryOtp(payload.countryCode, payload.whatsappNo)
      startCountdown(res.expires_in_seconds ?? 300)
      setPhase('otp')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send OTP. Try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  const verify = useCallback(async (otpCode: string) => {
    if (!payloadRef.current) return
    setLoading(true)
    setError(null)
    try {
      await verifyEnquiry({ ...payloadRef.current, otpCode })
      if (timerRef.current) clearInterval(timerRef.current)
      setPhase('done')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Incorrect OTP. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  const resend = useCallback(async () => {
    if (payloadRef.current) await sendOtp(payloadRef.current)
  }, [sendOtp])

  const reset = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current)
    payloadRef.current = null
    setPhase('form')
    setLoading(false)
    setError(null)
    setCountdown(0)
  }, [])

  return { phase, loading, error, countdown, sendOtp, verify, resend, reset }
}
