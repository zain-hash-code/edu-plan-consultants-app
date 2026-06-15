'use client'

/**
 * Admissions-open banner — matches .academic-header section in admissionbanner.blade.php.
 * Shows "Admissions YYYY-YY are open!" with an "Apply Now" CTA.
 */

import Image from 'next/image'
import { useUiStore } from '@/stores/uiStore'

export function AdmissionBanner() {
  const { openEnquiryPopup } = useUiStore()
  const now = new Date()
  const year = now.getFullYear()
  const nextYearShort = String(year + 1).slice(-2)

  return (
    <section className="academic-header mb-8 block">
      <div className="epc-container">
        <div
          className="academic-header__content flex flex-wrap items-center justify-center gap-4 rounded-xl brand-gradient py-6 text-center text-white shadow-lg sm:gap-8"
        >
          <Image
            src="/icons/graduation-icon.svg"
            alt="Graduation"
            width={56}
            height={56}
            className="h-14 w-14"
          />

          <h2 className="text-xl font-bold uppercase sm:text-2xl md:text-3xl">
            Admissions
          </h2>

          <div className="flex flex-col items-center">
            <span className="text-4xl font-black leading-none sm:text-5xl">
              {year}-{nextYearShort}
            </span>
            <h5 className="text-base font-medium uppercase sm:text-lg">are open!</h5>
          </div>

          <button
            onClick={() => openEnquiryPopup()}
            className="ml-auto min-h-[44px] rounded-full bg-brand-red px-8 py-3 text-sm font-bold uppercase text-white transition-opacity hover:opacity-90"
          >
            Apply Now
          </button>
        </div>
      </div>
    </section>
  )
}
