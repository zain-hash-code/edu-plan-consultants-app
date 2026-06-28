'use client'

import { useState } from 'react'
import { useHomeExams } from '@/features/exams/hooks'
import { examStatus } from '@/features/exams/types'
import { pathFromUrl } from '@/lib/pathFromUrl'
import type { ScholarshipExam } from '@/features/exams/types'

/* eslint-disable @next/next/no-img-element */

const STATUS_META = {
  Open:     { bg: '#16a34a', dot: '#4ade80', label: 'Registration Open' },
  Upcoming: { bg: '#d97706', dot: '#fbbf24', label: 'Upcoming'          },
  Closed:   { bg: '#6b7280', dot: '#9ca3af', label: 'Closed'            },
} as const

function fmt(iso: string | null): string {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

const CSS = `
.exam-slider-track {
  display: flex;
  overflow: hidden;
  transition: transform .35s ease;
  padding: 4px 0 8px;
}
.exam-card {
  flex-shrink: 0;
  width: 300px;
  margin: 0 10px;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 4px 24px rgba(0,16,60,.10);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  border: 1px solid #eef0f8;
}
.exam-card__head {
  position: relative;
  height: 148px;
  overflow: hidden;
  flex-shrink: 0;
}
.exam-card__banner {
  width: 100%; height: 100%; object-fit: cover; display: block;
}
.exam-card__gradient {
  width: 100%; height: 100%;
  background: linear-gradient(135deg,#001264 0%,#0031C4 55%,#1e56e0 100%);
  display: flex; align-items: center; justify-content: center;
}
.exam-card__watermark { width: 80px; opacity: .1; filter: brightness(10); }
.exam-card__overlay {
  position: absolute; inset: 0;
  background: linear-gradient(0deg, rgba(0,14,80,.82) 0%, rgba(0,14,80,.1) 55%, transparent 100%);
  display: flex; flex-direction: column; justify-content: flex-end;
  padding: .85rem .9rem;
}
.exam-card__status {
  display: inline-flex; align-items: center; gap: 5px;
  font-size: .62rem; font-weight: 700; letter-spacing: .05em;
  text-transform: uppercase; color: #fff;
  padding: 3px 9px; border-radius: 20px;
  position: absolute; top: 10px; left: 10px;
}
.exam-card__status-dot {
  width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0;
}
.exam-card__title {
  margin: 0; color: #fff; font-size: .9rem; font-weight: 700;
  line-height: 1.35;
  display: -webkit-box; -webkit-line-clamp: 2;
  -webkit-box-orient: vertical; overflow: hidden;
}
.exam-card__body {
  padding: .9rem; display: flex; flex-direction: column; gap: .6rem; flex: 1;
}
.exam-card__dates { display: flex; flex-direction: column; gap: .22rem; }
.exam-card__date-row {
  display: flex; align-items: baseline; gap: 6px;
  font-size: .73rem; color: #444;
}
.exam-card__date-lbl {
  font-weight: 700; font-size: .68rem; text-transform: uppercase;
  letter-spacing: .03em; width: 34px; flex-shrink: 0;
}
.exam-card__date-lbl--reg  { color: #0031C4; }
.exam-card__date-lbl--exam { color: #e30613; }
.exam-card__stats {
  display: flex; border-radius: 10px; overflow: hidden;
  border: 1px solid #e6e9f4;
}
.exam-card__stat {
  flex: 1; text-align: center; padding: .45rem .25rem;
  border-right: 1px solid #e6e9f4;
}
.exam-card__stat:last-child { border-right: none; }
.exam-card__stat-val {
  display: block; font-size: .88rem; font-weight: 700; color: #0a2540;
}
.exam-card__stat-key {
  display: block; font-size: .6rem; color: #8a93a6;
  text-transform: uppercase; letter-spacing: .04em; margin-top: 1px;
}
.exam-card__cta {
  display: block; text-align: center; text-decoration: none;
  background: linear-gradient(90deg,#e30613,#b00510);
  color: #fff; font-weight: 700; font-size: .84rem;
  padding: .6rem 1rem; border-radius: 8px;
  margin-top: auto; transition: opacity .2s;
}
.exam-card__cta:hover { opacity: .88; color: #fff; }
.exam-card__cta--secondary {
  background: #f1f4fb; color: #0031C4;
}
.exam-card__cta--secondary:hover { background: #e4eaf8; color: #0031C4; }

/* Controls row */
.exam-controls {
  display: flex; align-items: center;
  justify-content: space-between;
  flex-wrap: wrap; gap: .6rem;
  margin-top: .9rem; padding-top: .9rem;
  border-top: 1px solid #e6e9f4;
}
.exam-tabs { display: inline-flex; gap: .4rem; }
.exam-tab {
  display: inline-flex; align-items: center; gap: 5px;
  font-size: .8rem; font-weight: 700; padding: .45rem 1rem;
  border-radius: 30px; border: 2px solid #e6e9f4;
  background: #fff; color: #555; cursor: pointer;
  transition: all .2s; white-space: nowrap;
}
.exam-tab--active {
  background: #e30613; border-color: #e30613; color: #fff;
}
.exam-tab__count {
  background: rgba(255,255,255,.25); border-radius: 20px;
  padding: 0 6px; font-size: .65rem; font-weight: 700; line-height: 1.6;
}
.exam-tab:not(.exam-tab--active) .exam-tab__count {
  background: #f1f4fb; color: #0031C4;
}
.exam-navs { display: flex; gap: .4rem; }

/* Mobile */
@media (max-width: 767px) {
  .exam-slider-track {
    overflow-x: auto !important;
    transform: none !important;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    padding-left: 1rem; padding-right: 1rem;
    gap: 0;
  }
  .exam-card {
    scroll-snap-align: start;
    width: min(82vw, 280px);
    margin: 0 8px 0 0;
  }
  .exam-card:first-child { margin-left: 0; }
}
`

function ExamCard({ exam }: { exam: ScholarshipExam }) {
  const status = examStatus(exam)
  const { bg, dot, label } = STATUS_META[status]
  const href = pathFromUrl(exam.frontend_url) ?? `/scholarship-exams/${exam.slug}`
  const isOpen = status === 'Open'

  const hasStats = exam.total_marks || exam.passing_marks || exam.duration_minutes

  return (
    <div className="exam-card">
      {/* Header */}
      <div className="exam-card__head">
        {exam.banner_image
          ? <img src={exam.banner_image} alt={exam.title} className="exam-card__banner" />
          : (
            <div className="exam-card__gradient">
              <img src="/vendor/themes/edu/img/icons/logo.svg" alt="" className="exam-card__watermark" />
            </div>
          )
        }
        <div className="exam-card__overlay">
          <h4 className="exam-card__title">{exam.title}</h4>
        </div>
        <span className="exam-card__status" style={{ background: bg }}>
          <span className="exam-card__status-dot" style={{ background: dot }} />
          {label}
        </span>
      </div>

      {/* Body */}
      <div className="exam-card__body">
        {/* Dates */}
        <div className="exam-card__dates">
          {exam.registration_start_at && (
            <div className="exam-card__date-row">
              <span className="exam-card__date-lbl exam-card__date-lbl--reg">Reg</span>
              <span>
                {fmt(exam.registration_start_at)}
                {exam.registration_end_at && <> &ndash; {fmt(exam.registration_end_at)}</>}
              </span>
            </div>
          )}
          {exam.exam_start_at && (
            <div className="exam-card__date-row">
              <span className="exam-card__date-lbl exam-card__date-lbl--exam">Exam</span>
              <span>
                {fmt(exam.exam_start_at)}
                {exam.exam_end_at && <> &ndash; {fmt(exam.exam_end_at)}</>}
              </span>
            </div>
          )}
        </div>

        {/* Stats strip */}
        {hasStats && (
          <div className="exam-card__stats">
            {exam.total_marks && (
              <div className="exam-card__stat">
                <span className="exam-card__stat-val">{exam.total_marks}</span>
                <span className="exam-card__stat-key">Marks</span>
              </div>
            )}
            {exam.passing_marks && (
              <div className="exam-card__stat">
                <span className="exam-card__stat-val">{exam.passing_marks}</span>
                <span className="exam-card__stat-key">Pass</span>
              </div>
            )}
            {exam.duration_minutes && (
              <div className="exam-card__stat">
                <span className="exam-card__stat-val">{exam.duration_minutes}m</span>
                <span className="exam-card__stat-key">Duration</span>
              </div>
            )}
          </div>
        )}

        {/* CTA */}
        <a
          href={href}
          rel="canonical"
          className={`exam-card__cta${isOpen ? '' : ' exam-card__cta--secondary'}`}
        >
          {isOpen ? 'Apply Now →' : 'View Details →'}
        </a>
      </div>
    </div>
  )
}

function SkeletonCard() {
  return (
    <div className="exam-card" style={{ flexShrink: 0 }}>
      <div className="exam-card__head" style={{ background: '#e8ecf4' }} />
      <div className="exam-card__body">
        <div style={{ background: '#ddd', height: 14, borderRadius: 6, marginBottom: 6 }} />
        <div style={{ background: '#eee', height: 11, borderRadius: 6, width: '70%' }} />
        <div style={{ background: '#eee', height: 11, borderRadius: 6, width: '55%', marginTop: 4 }} />
        <div style={{ background: '#e8ecf4', height: 52, borderRadius: 10, marginTop: 8 }} />
        <div style={{ background: '#ddd', height: 36, borderRadius: 8, marginTop: 8 }} />
      </div>
    </div>
  )
}

type Tab = 'current' | 'upcoming'

export function ExamSlider() {
  const { data, isLoading } = useHomeExams()
  const [tab, setTab]           = useState<Tab>('current')
  const [scrollIdx, setScrollIdx] = useState(0)

  const current  = data?.current  ?? []
  const upcoming = data?.upcoming ?? []
  const exams: ScholarshipExam[] = tab === 'current' ? current : upcoming

  if (!isLoading && current.length === 0 && upcoming.length === 0) return null

  const CARD_W = 320
  const switchTab = (t: Tab) => { setTab(t); setScrollIdx(0) }
  const total = exams.length
  const next  = () => setScrollIdx((i) => Math.min(i + 1, Math.max(total - 1, 0)))
  const prev  = () => setScrollIdx((i) => Math.max(i - 1, 0))

  return (
    <section className="universities" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <style>{CSS}</style>

      {/* Heading */}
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

      {/* Slider */}
      <div className="uni__contents">
        <div
          className="exam-slider-track"
          style={{ transform: `translateX(-${scrollIdx * CARD_W}px)` }}
        >
          {isLoading
            ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
            : exams.length > 0
              ? exams.map((exam) => <ExamCard key={exam.id} exam={exam} />)
              : (
                  <div style={{ padding: '1.5rem 1rem', color: '#888', fontSize: '0.9rem' }}>
                    No {tab} exams at the moment.
                  </div>
                )
          }
        </div>

        {/* Controls */}
        <div className="container">
          <div className="exam-controls">
            {/* Tabs */}
            <div className="exam-tabs">
              {(['current', 'upcoming'] as Tab[]).map((t) => {
                const count = t === 'current' ? current.length : upcoming.length
                return (
                  <button
                    key={t}
                    className={`exam-tab${tab === t ? ' exam-tab--active' : ''}`}
                    onClick={() => switchTab(t)}
                  >
                    {t === 'current' ? 'Current' : 'Upcoming'}
                    {count > 0 && <span className="exam-tab__count">{count}</span>}
                  </button>
                )
              })}
            </div>

            {/* Prev / Next */}
            <div className="exam-navs">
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
                disabled={scrollIdx >= total - 1}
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
