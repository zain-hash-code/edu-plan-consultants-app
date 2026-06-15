'use client'

import { useCallback } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Image from 'next/image'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { storageUrl, truncate } from '@/lib/utils'
import { useFeedback } from '../../hooks'
import { submitFeedback } from '../../services'

const feedbackSchema = z.object({
  message: z.string().min(10, 'Please write at least 10 characters'),
  name: z.string().min(2, 'Name required'),
  email: z.string().email('Valid email required'),
})

type FeedbackForm = z.infer<typeof feedbackSchema>

/**
 * Student feedback carousel + leave-feedback form.
 * Matches the .feedback section and feedback-slider from studentfeedback.blade.php.
 */
export function FeedbackCarousel() {
  const { data: feedback, isLoading } = useFeedback()

  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', loop: true })

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FeedbackForm>({ resolver: zodResolver(feedbackSchema) })

  async function onSubmit(values: FeedbackForm) {
    try {
      // TODO: Replace with → await submitFeedback(values) from services/
      await submitFeedback(values)
      toast.success('Feedback submitted! Thank you.')
      reset()
    } catch {
      toast.error('Something went wrong. Please try again.')
    }
  }

  return (
    <section className="feedback relative overflow-hidden py-12 md:py-16">
      {/* Arrow decorations */}
      <div className="epc-container relative">
        <Image
          src="/icons/feedback_arrows_decorate_left.svg"
          alt=""
          width={60}
          height={80}
          className="absolute -left-4 top-0 hidden opacity-50 lg:block"
        />
        <Image
          src="/icons/feedback_arrows_decorate_right.svg"
          alt=""
          width={60}
          height={80}
          className="absolute -right-4 top-0 hidden opacity-50 lg:block"
        />
      </div>

      {/* Grey diamond decoration */}
      <div className="absolute -left-[10rem] top-1/2 hidden h-[10rem] w-[10rem] -translate-y-1/2 rotate-45 rounded-[1.75rem] border-4 border-gray-300 lg:block" />

      <div className="epc-container">
        {/* Title */}
        <div className="mb-8 text-center">
          <h3 className="mb-2 text-2xl font-bold uppercase text-text-dark md:text-[2.875rem]">
            OUR STUDENTS&apos; FEEDBACK
          </h3>
          <div className="title-line mx-auto mb-2">
            <span className="title-line-inner" />
          </div>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-text-medium md:text-base">
            Edu Plan Consultants always values the trust of its students. We are glad to connect
            with people from all over the world. Below you can read the feedback of our students.
          </p>
          <div className="title-line mx-auto mt-2">
            <span className="title-line-inner" />
          </div>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Mobile arrows */}
          <button
            onClick={scrollPrev}
            className="absolute -left-4 top-1/2 z-10 -translate-y-1/2 md:hidden"
            aria-label="Previous"
          >
            <Image src="/icons/header-slider-mobile-prev.svg" width={35} height={35} alt="Prev" />
          </button>
          <button
            onClick={scrollNext}
            className="absolute -right-4 top-1/2 z-10 -translate-y-1/2 md:hidden"
            aria-label="Next"
          >
            <Image src="/icons/header-slider-mobile-next.svg" width={35} height={35} alt="Next" />
          </button>

          {isLoading ? (
            <FeedbackSkeleton />
          ) : (
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex">
                {feedback?.map((item) => {
                  const imgSrc = item.picture.startsWith('mock/')
                    ? `/images/feedback-img${Math.min(item.id, 3)}.png`
                    : storageUrl(item.picture)
                  return (
                    <div
                      key={item.id}
                      className="feedback-item mx-3 w-72 shrink-0 rounded-xl border border-card-border bg-white p-5 shadow-sm md:w-80"
                    >
                      <div className="mb-3 flex items-center gap-3">
                        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full">
                          <Image
                            src={imgSrc}
                            alt={item.title}
                            width={64}
                            height={64}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div>
                          <h3 className="font-semibold text-text-dark">{item.title}</h3>
                        </div>
                      </div>
                      <p className="text-sm leading-relaxed text-text-medium">
                        {truncate(item.description, 300)}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Desktop prev/next */}
          <div className="mt-4 flex justify-center gap-3">
            <button onClick={scrollPrev} className="flex h-10 w-10 items-center justify-center" aria-label="Previous">
              <Image src="/icons/prev-btn-blue.svg" alt="Prev" width={30} height={30} />
            </button>
            <button onClick={scrollNext} className="flex h-10 w-10 items-center justify-center" aria-label="Next">
              <Image src="/icons/next-btn-Blue.svg" alt="Next" width={30} height={30} />
            </button>
          </div>
        </div>

        {/* Leave feedback form */}
        <div className="mt-10">
          <div className="mx-auto max-w-lg rounded-xl bg-brand-blue p-6 shadow-lg">
            <h3 className="mb-1 text-center text-lg font-bold uppercase text-white">
              LEAVE YOUR FEEDBACK
            </h3>
            <p className="mb-4 text-center text-xs text-white/80">
              Your email address will not be published. Required fields are marked *
            </p>
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3">
              <div>
                <textarea
                  {...register('message')}
                  rows={4}
                  placeholder="Comment"
                  className="admission-input resize-none"
                />
                {errors.message && <p className="text-xs text-yellow-300">{errors.message.message}</p>}
              </div>
              <div>
                <input
                  {...register('name')}
                  type="text"
                  placeholder="Name*"
                  maxLength={25}
                  className="admission-input"
                />
                {errors.name && <p className="text-xs text-yellow-300">{errors.name.message}</p>}
              </div>
              <div>
                <input
                  {...register('email')}
                  type="email"
                  placeholder="Email*"
                  className="admission-input"
                />
                {errors.email && <p className="text-xs text-yellow-300">{errors.email.message}</p>}
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[44px] rounded-md bg-brand-red py-3 font-semibold text-white hover:bg-brand-red-dark disabled:opacity-60"
              >
                {isSubmitting ? 'Sending…' : 'Send'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function FeedbackSkeleton() {
  return (
    <div className="flex gap-4 overflow-hidden">
      {[1, 2, 3].map((i) => (
        <div key={i} className="w-72 shrink-0 rounded-xl border bg-white p-5">
          <div className="mb-3 flex gap-3">
            <div className="h-16 w-16 animate-pulse rounded-full bg-bg-light-gray" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-3/4 animate-pulse rounded bg-bg-light-gray" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="h-3 animate-pulse rounded bg-bg-light-gray" />
            <div className="h-3 animate-pulse rounded bg-bg-light-gray" />
            <div className="h-3 w-2/3 animate-pulse rounded bg-bg-light-gray" />
          </div>
        </div>
      ))}
    </div>
  )
}
