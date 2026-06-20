'use client'

import { useState } from 'react'
import { useScholarshipExams } from '@/features/exams/hooks'
import { examStatus } from '@/features/exams/types'
import { pathFromUrl } from '@/lib/pathFromUrl'
import type { ScholarshipExam, ExamStatus } from '@/features/exams/types'

/* eslint-disable @next/next/no-img-element */

const CARD_W = 300

const STATUS_COLORS: Record<ExamStatus, { bg: string; text: string }> = {
  Open: { bg: '#16a34a', text: '#fff' },
  Upcoming: { bg: '#d97706', text: '#fff' },
  Closed: { bg: '#6b7280', text: '#fff' },
}

function formatDate(iso: string | null): string {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

function ExamCard({ exam }: { exam: ScholarshipExam }) {
  const status = examStatus(exam)
  const { bg, text } = STATUS_COLORS[status]
  const href = pathFromUrl(exam.frontend_url) ?? `/${exam.slug}`

  return (
    <div className="slider-item js-slider-item-universities js--universes" style={{ minWidth: CARD_W }}>
      <div className="js-slider-item-universities_container_thumbnail">
        <div
          className="js-slider-item-universities_container_thumbnail_for_post"
          style={{
            background: '#e8f0fe',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 160,
            position: 'relative',
          }}
        >
          {exam.image ? (
            <img
              src={exam.image}
              alt={exam.title}
              loading="lazy"
              style={{ width: '100%', height: 160, objectFit: 'cover' }}
            />
          ) : (
            <img
              src="/vendor/themes/edu/img/icons/logo.svg"
              alt={exam.title}
              loading="lazy"
              style={{ width: 90, opacity: 0.3 }}
            />
          )}
          <span
            style={{
              position: 'absolute',
              top: 10,
              right: 10,
              background: bg,
              color: text,
              fontSize: '0.7rem',
              fontWeight: 700,
              padding: '3px 10px',
              borderRadius: 20,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
            }}
          >
            {status}
          </span>
        </div>
      </div>
      <div className="slider-item__content">
        <div className="slider-item__header"><h4 style={{ fontSize: '0.95rem' }}>{exam.title}</h4></div>
        {(exam.registration_start_at || exam.exam_start_at) && (
          <div style={{ fontSize: '0.78rem', color: '#555', marginTop: '0.4rem' }}>
            {exam.registration_start_at && (
              <span>Reg: {formatDate(exam.registration_start_at)}</span>
            )}
            {exam.exam_start_at && (
              <span style={{ marginLeft: '0.5rem' }}>· Exam: {formatDate(exam.exam_start_at)}</span>
            )}
          </div>
        )}
        {exam.short_description && (
          <div className="slider-item__info" style={{ marginTop: '0.5rem', fontSize: '0.82rem' }}>
            {exam.short_description.slice(0, 80)}…
          </div>
        )}
        <a href={href} rel="canonical" className="btn slider-item__btn" style={{ marginTop: '0.75rem' }}>
          {status === 'Open' ? 'Apply Now →' : 'View Details →'}
        </a>
      </div>
    </div>
  )
}

function ExamSkeleton() {
  return (
    <section className="universities" style={{ paddingTop: '2rem', paddingBottom: '1rem' }}>
      <div className="container">
        <div className="title-block">
          <div className="line"><span className="line-circle" /></div>
          <h3 className="title-block__header">SCHOLARSHIP &amp; EXAMINATIONS</h3>
        </div>
      </div>
      <div className="uni__contents">
        <div className="slider-wrap universities__slider" style={{ display: 'flex', gap: 20, overflow: 'hidden' }}>
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="slider-item js-slider-item-universities" style={{ minWidth: CARD_W }}>
              <div style={{ background: '#e0e0e0', height: 160, borderRadius: 6, animation: 'pulse 1.5s ease-in-out infinite' }} />
              <div style={{ padding: '0.75rem 0' }}>
                <div style={{ background: '#ddd', height: 16, borderRadius: 4, marginBottom: 8, animation: 'pulse 1.5s ease-in-out infinite' }} />
                <div style={{ background: '#ddd', height: 12, borderRadius: 4, width: '70%', animation: 'pulse 1.5s ease-in-out infinite' }} />
              </div>
            </div>
          ))}
        </div>
        <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}`}</style>
      </div>
    </section>
  )
}

export function ExamSlider() {
  const { data: exams = [], isLoading } = useScholarshipExams()
  const [scrollIdx, setScrollIdx] = useState(0)

  if (isLoading) return <ExamSkeleton />
  if (exams.length === 0) return null

  const next = () => setScrollIdx((i) => Math.min(i + 1, exams.length - 1))
  const prev = () => setScrollIdx((i) => Math.max(i - 1, 0))

  return (
    <section className="universities" style={{ paddingTop: '2rem', paddingBottom: '1rem' }}>
      <div className="container">
        <div className="universities-wrap">
          <div className="title-block">
            <div className="line"><span className="line-circle" /></div>
            <h3 className="title-block__header">SCHOLARSHIP &amp; EXAMINATIONS</h3>
            <p className="title-block__info">
              Register for our scholarship exams and unlock your path to top medical colleges.
            </p>
          </div>
        </div>
      </div>

      <div className="uni__contents">
        <div
          className="slider-wrap universities__slider"
          style={{
            display: 'flex',
            overflow: 'hidden',
            transform: `translateX(-${scrollIdx * CARD_W}px)`,
            transition: 'transform 0.3s ease',
          }}
        >
          {exams.map((exam) => (
            <ExamCard key={exam.id} exam={exam} />
          ))}
        </div>

        <div className="container">
          <div className="slider-nav">
            <div className="slider-line"><ul className="slider-line__list" /></div>
            <div className="btn-wrap btn-wrap--university">
              <button
                className="slider-nav-btn slider-nav-btn--blue slider-nav-btn--prev"
                onClick={prev}
                aria-label="Previous"
                disabled={scrollIdx === 0}
              >
                <img src="/vendor/themes/edu/img/icons/prev-btn-blue.svg" alt="prev" loading="lazy" />
                <img src="/vendor/themes/edu/img/icons/prev-btn-blue-white.svg" alt="" loading="lazy" />
                <img src="/vendor/themes/edu/img/icons/header-slider-mobile-prev.svg" alt="" loading="lazy" width={33} height={33} />
              </button>
              <button
                className="slider-nav-btn slider-nav-btn--next"
                onClick={next}
                aria-label="Next"
                disabled={scrollIdx >= exams.length - 1}
              >
                <img src="/vendor/themes/edu/img/icons/next-btn-Blue.svg" alt="next" loading="lazy" />
                <img src="/vendor/themes/edu/img/icons/next-btn-Blue-white.svg" alt="" loading="lazy" />
                <img src="/vendor/themes/edu/img/icons/header-slider-mobile-next.svg" alt="" loading="lazy" width={33} height={33} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
