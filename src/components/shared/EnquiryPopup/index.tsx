'use client'

import { useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { useUiStore } from '@/stores/uiStore'
import { submitEnquiry } from '@/features/home/services'

const schema = z.object({
  f_name: z.string().min(2, 'First name required'),
  l_name: z.string().min(2, 'Last name required'),
  email: z.string().email('Valid email required'),
  phone: z.string().min(10, 'Phone number required').max(15),
  course: z.string().min(2, 'Course required'),
  country: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

/**
 * "Apply Online" popup dialog — matches the <dialog> on the Laravel site exactly.
 * Triggered by "Apply online" buttons throughout the site via useUiStore.
 */
export function EnquiryPopup() {
  const { isEnquiryPopupOpen, enquiryPopupCountry, enquiryPopupUniversity, closeEnquiryPopup } =
    useUiStore()

  const dialogRef = useRef<HTMLDivElement>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      country: enquiryPopupCountry,
    },
  })

  // Close on Escape key
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') closeEnquiryPopup()
    }
    if (isEnquiryPopupOpen) {
      document.addEventListener('keydown', onKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [isEnquiryPopupOpen, closeEnquiryPopup])

  if (!isEnquiryPopupOpen) return null

  async function onSubmit(values: FormValues) {
    try {
      // TODO: Replace with → await submitEnquiry({ ...values, type: 'apply-online' }) from services/
      await submitEnquiry({
        name: `${values.f_name} ${values.l_name}`,
        email: values.email,
        phone: values.phone,
        course: values.course,
        type: 'apply-online',
      })
      toast.success('Application submitted! Our team will contact you shortly.')
      reset()
      closeEnquiryPopup()
    } catch {
      toast.error('Something went wrong. Please try again.')
    }
  }

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center bg-black/50 px-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeEnquiryPopup()
      }}
    >
      {/* Dialog box */}
      <div
        ref={dialogRef}
        className="relative w-full max-w-2xl rounded-[1.25rem] bg-white px-6 py-8 shadow-[0_5px_30px_rgba(0,0,0,0.1)] sm:px-10"
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-dialog-title"
      >
        {/* Close button */}
        <button
          onClick={closeEnquiryPopup}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-text-dark hover:bg-bg-light-gray"
          aria-label="Close"
        >
          <span className="text-xl leading-none">&times;</span>
        </button>

        {/* Title */}
        <h2 className="mb-1 text-center text-xl font-bold sm:text-2xl">
          <span className="font-bold uppercase text-brand-blue">Apply Online In</span>
          <br />
          <span className="font-bold uppercase text-brand-red">MBBS ABROAD</span>
        </h2>
        {enquiryPopupUniversity && (
          <p className="mb-4 text-center text-sm text-text-medium">{enquiryPopupUniversity}</p>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {/* First Name */}
            <div>
              <label className="mb-1 block text-sm font-medium text-text-dark">
                First Name <sup className="text-brand-red">∗</sup>
              </label>
              <input
                {...register('f_name')}
                type="text"
                placeholder="First Name"
                className="admission-input"
              />
              {errors.f_name && (
                <p className="mt-1 text-xs text-brand-red">{errors.f_name.message}</p>
              )}
            </div>

            {/* Last Name */}
            <div>
              <label className="mb-1 block text-sm font-medium text-text-dark">
                Last Name <sup className="text-brand-red">∗</sup>
              </label>
              <input
                {...register('l_name')}
                type="text"
                placeholder="Last Name"
                className="admission-input"
              />
              {errors.l_name && (
                <p className="mt-1 text-xs text-brand-red">{errors.l_name.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="mb-1 block text-sm font-medium text-text-dark">
                Email <sup className="text-brand-red">∗</sup>
              </label>
              <input
                {...register('email')}
                type="email"
                placeholder="Email Address"
                className="admission-input"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-brand-red">{errors.email.message}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="mb-1 block text-sm font-medium text-text-dark">
                Phone <sup className="text-brand-red">∗</sup>
              </label>
              <input
                {...register('phone')}
                type="tel"
                placeholder="Phone Number"
                className="admission-input"
                maxLength={15}
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-brand-red">{errors.phone.message}</p>
              )}
            </div>

            {/* Course */}
            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm font-medium text-text-dark">
                Course <sup className="text-brand-red">∗</sup>
              </label>
              <input
                {...register('course')}
                type="text"
                placeholder="Course (e.g. MBBS in Russia)"
                className="admission-input"
              />
              {errors.course && (
                <p className="mt-1 text-xs text-brand-red">{errors.course.message}</p>
              )}
            </div>
          </div>

          <div className="mt-4 flex justify-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className="min-h-[44px] min-w-[160px] rounded-md brand-gradient px-8 py-3 font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {isSubmitting ? 'Submitting…' : 'Submit Application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
