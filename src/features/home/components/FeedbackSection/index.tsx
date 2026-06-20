'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { useFeedback } from '../../hooks'
import { submitFeedback } from '../../services'

/* eslint-disable @next/next/no-img-element */

/** 1:1 port of resources/views/frontend/element/studentfeedback.blade.php */

function FeedbackSkeleton() {
  return (
    <section className="feedback">
      <div className="container">
        <div className="title-block">
          <h3 className="title-block__header">OUR STUDENTS&rsquo; FEEDBACK</h3>
          <div className="line"><span className="line-circle" /></div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', padding: '2rem 0' }}>
          <div style={{ width: 90, height: 90, borderRadius: '50%', background: '#e0e0e0', animation: 'pulse 1.5s ease-in-out infinite' }} />
          <div style={{ width: 200, height: 18, borderRadius: 6, background: '#e0e0e0', animation: 'pulse 1.5s ease-in-out infinite' }} />
          <div style={{ width: '100%', maxWidth: 500, height: 14, borderRadius: 6, background: '#e0e0e0', animation: 'pulse 1.5s ease-in-out infinite' }} />
          <div style={{ width: '80%', maxWidth: 400, height: 14, borderRadius: 6, background: '#e0e0e0', animation: 'pulse 1.5s ease-in-out infinite' }} />
          <div style={{ width: '60%', maxWidth: 300, height: 14, borderRadius: 6, background: '#e0e0e0', animation: 'pulse 1.5s ease-in-out infinite' }} />
        </div>
        <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}`}</style>
      </div>
    </section>
  )
}

export function FeedbackSection() {
  const { data: feedback = [], isLoading } = useFeedback()
  const [idx, setIdx] = useState(0)

  if (isLoading) return <FeedbackSkeleton />

  const count = feedback.length
  const safeIdx = count > 0 ? idx % count : 0
  const next = () => setIdx((i) => (count > 0 ? (i + 1) % count : 0))
  const prev = () => setIdx((i) => (count > 0 ? (i - 1 + count) % count : 0))

  return (
    <section className="feedback">
      <div className="feedback_arrows_decorate container">
        <img src="/vendor/themes/edu/img/icons/feedback_arrows_decorate_left.svg" className="feedback_arrow_decorate_left" loading="lazy" alt="feedback_arrows_decorate_left" />
        <img src="/vendor/themes/edu/img/icons/feedback_arrows_decorate_right.svg" className="feedback_arrow_decorate_right" loading="lazy" alt="feedback_arrows_decorate_right" />
      </div>
      <div className="diamond-decorate diamond-decorate--grey">
        <div className="diamond-decorate-transparent" />
      </div>

      <div className="container">
        <div className="title-block">
          <h3 className="title-block__header">OUR STUDENTS&rsquo; FEEDBACK</h3>
          <div className="line"><span className="line-circle" /></div>
          <p className="title-block__info">
            Edu Plan Consultants always values the trust of its students. We are glad to connect with people from all over the world. Below you can read the feedback of our students.
          </p>
          <div className="line"><span className="line-circle" /></div>
        </div>

        <div className="feedback-slider">
          <button className="feedback-slider-mobile feedback-slider-mobile--prev" onClick={prev} aria-label="Previous">
            <img src="/vendor/themes/edu/img/icons/header-slider-mobile-prev.svg" width={35} height={35} loading="lazy" alt="prev" />
          </button>
          <button className="feedback-slider-mobile feedback-slider-mobile--next" onClick={next} aria-label="Next">
            <img src="/vendor/themes/edu/img/icons/header-slider-mobile-next.svg" width={35} height={35} loading="lazy" alt="next" />
          </button>
          <div className="feedback-slider__nav">
            <div className="feedback-slider__list" />
            <div className="btn-wrap">
              <button className="slider-nav-btn slider-nav-btn--prev js-feedback-slider__prev-btn" onClick={prev} aria-label="Previous">
                <img src="/vendor/themes/edu/img/icons/prev-btn-blue.svg" loading="lazy" alt="prev" />
                <img src="/vendor/themes/edu/img/icons/prev-btn-blue-white.svg" loading="lazy" alt="prev" />
              </button>
              <button className="slider-nav-btn slider-nav-btn--next js-feedback-slider__next-btn" onClick={next} aria-label="Next">
                <img src="/vendor/themes/edu/img/icons/next-btn-Blue.svg" loading="lazy" alt="next" />
                <img src="/vendor/themes/edu/img/icons/next-btn-Blue-white.svg" loading="lazy" alt="next" />
              </button>
            </div>
          </div>

          <div className="feedback-slider__inner">
            {feedback.map((f, i) => (
              <div
                key={f.id}
                className="feedback-item"
                style={{ display: i === safeIdx ? 'block' : 'none' }}
              >
                <div className="feedback-item__inner">
                  <div className="feedback-item__img">
                    {f.picture && <img src={f.picture} loading="lazy" alt={`Edu Plan Consultants-${f.title}`} />}
                  </div>
                  <div className="feedback-item__headers" style={{ height: 'auto' }}>
                    <h3 className="feedback-item__title">{f.title}</h3>
                  </div>
                  <div className="feedback-item__text">{f.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="form-wraps">
          <div role="form" className="wpcf7" lang="ru-RU" dir="ltr">
            <form
              className="wpcf7-form init"
              onSubmit={async (e) => {
                e.preventDefault()
                const fd = new FormData(e.currentTarget)
                const form = e.currentTarget
                try {
                  await submitFeedback({
                    name: String(fd.get('name') ?? ''),
                    email: String(fd.get('email') ?? ''),
                    message: String(fd.get('message') ?? ''),
                  })
                  form.reset()
                  toast.success('Thank you for your feedback!')
                } catch (err) {
                  toast.error(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
                }
              }}
            >
              <div className="form_feedback">
                <br />
                <h3 className="admission-form__header form__header3 form-spacing"> LEAVE YOUR FEEDBACK </h3>
                <p className="admission-form__subtitle form__text3">
                  Your email address will not be published. Required fields are marked *
                </p>
                <div className="feedback_container_form_closed" />
                <span className="wpcf7-form-control-wrap" data-name="your-messeng">
                  <textarea name="message" cols={40} rows={10} className="wpcf7-form-control wpcf7-textarea admission-form__input" placeholder="Comment" />
                </span>
                <span className="wpcf7-form-control-wrap" data-name="your-name">
                  <input type="text" name="name" defaultValue="" size={40} maxLength={25} className="wpcf7-form-control wpcf7-text admission-form__input" placeholder="Name*" />
                </span>
                <span className="wpcf7-form-control-wrap" data-name="your-mail">
                  <input type="email" name="email" defaultValue="" size={40} className="wpcf7-form-control wpcf7-text wpcf7-email admission-form__input" placeholder="Email*" />
                </span>
                <input type="submit" value="Send" className="wpcf7-form-control has-spinner wpcf7-submit btn btn--submit admission-form__btn" />
                <br />
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
