import { apiPost } from '@/services/api-client'

export interface OtpSendData {
  phone: string
  expires_in_seconds: number
}

export interface OtpVerifyData {
  id: number
  phone: string
  otp_verified: boolean
}

export async function sendEnquiryOtp(countryCode: string, whatsappNo: string): Promise<OtpSendData> {
  const { data } = await apiPost<OtpSendData>('/website-enquiry-form', {
    action: 'send_otp',
    country_code: countryCode,
    whatsapp_no: whatsappNo,
  })
  return data
}

export async function verifyEnquiry(params: {
  name: string
  countryCode: string
  whatsappNo: string
  email: string
  program: string
  otpCode: string
}): Promise<OtpVerifyData> {
  const { data } = await apiPost<OtpVerifyData>('/website-enquiry-form', {
    action: 'verify',
    name: params.name,
    country_code: params.countryCode,
    whatsapp_no: params.whatsappNo,
    email: params.email,
    program: params.program,
    otp_code: params.otpCode,
  })
  return data
}
