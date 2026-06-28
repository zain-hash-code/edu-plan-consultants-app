'use client'

import { useMemo, useState } from 'react'
import { useCourses } from '@/features/courses/hooks'
import { InnerPageShell } from '@/components/shared/InnerPageShell'
import { pathFromUrl } from '@/lib/pathFromUrl'

/* eslint-disable @next/next/no-img-element */

/** Listing of every course from GET /courses, with stream filter tabs. */
export function CoursesList() {
  const { data, isLoading, isError } = useCourses()
  const items = useMemo(() => data?.items ?? [], [data])
  const [activeStream, setActiveStream] = useState<number | 'all'>('all')

  const streams = useMemo(() => {
    const map = new Map<number, string>()
    for (const c of items) {
      if (c.stream?.id) map.set(c.stream.id, c.stream.name)
    }
    return [...map.entries()]
      .map(([id, name]) => ({ id, name }))
      .sort((a, b) => a.name.localeCompare(b.name))
  }, [items])

  const filtered =
    activeStream === 'all' ? items : items.filter((c) => c.stream?.id === activeStream)

  const courseHref = (c: (typeof items)[number]) => {
    const rel = pathFromUrl(c.frontend_url)
    if (rel) return rel
    const streamSlug = c.stream?.slug ?? String(c.stream_id)
    return `/${streamSlug}/${c.slug}`
  }

  return (
    <InnerPageShell title="Courses" pageBg="/images/innerbanner1.jpg">
      <div className="container">
        <div className="crs-wrap">
          {/* Filter tabs */}
          {!isLoading && streams.length > 0 && (
            <div className="crs-filters">
              <button
                className={`crs-pill${activeStream === 'all' ? ' is-active' : ''}`}
                onClick={() => setActiveStream('all')}
              >
                All Courses
              </button>
              {streams.map((s) => (
                <button
                  key={s.id}
                  className={`crs-pill${activeStream === s.id ? ' is-active' : ''}`}
                  onClick={() => setActiveStream(s.id)}
                >
                  {s.name}
                </button>
              ))}
            </div>
          )}

          {/* Loading skeletons */}
          {isLoading && (
            <div className="crs-grid">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="crs-card">
                  <div className="crs-card__img crs-skel" />
                  <div className="crs-card__body">
                    <div className="crs-skel" style={{ height: 16, borderRadius: 4 }} />
                    <div className="crs-skel" style={{ height: 12, width: '60%', borderRadius: 4 }} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Error */}
          {isError && !isLoading && (
            <p className="crs-msg">Unable to load courses right now. Please try again later.</p>
          )}

          {/* Empty */}
          {!isLoading && !isError && filtered.length === 0 && (
            <p className="crs-msg">No courses found.</p>
          )}

          {/* Grid */}
          {!isLoading && filtered.length > 0 && (
            <div className="crs-grid">
              {filtered.map((c) => {
                const img = c.picture ?? c.image_url ?? null
                return (
                  <a key={c.id} href={courseHref(c)} className="crs-card" rel="canonical">
                    {img ? (
                      <img className="crs-card__img" src={img} alt={c.title} loading="lazy" />
                    ) : (
                      <div className="crs-card__img crs-card__ph">
                        <span>{c.title.slice(0, 1)}</span>
                      </div>
                    )}
                    <div className="crs-card__body">
                      {c.stream?.name && <span className="crs-card__stream">{c.stream.name}</span>}
                      <h3 className="crs-card__title">{c.title}</h3>
                      <span className="crs-card__cta">View Course →</span>
                    </div>
                  </a>
                )
              })}
            </div>
          )}
        </div>
      </div>

      <style>{CSS}</style>
    </InnerPageShell>
  )
}

const CSS = `
@keyframes crs-pulse { 0%,100%{opacity:1} 50%{opacity:.45} }
.crs-wrap { width: 100%; padding: 0.5rem 0 2rem; }
.crs-filters {
  display: flex; flex-wrap: wrap; gap: .5rem; justify-content: center;
  margin: 0 auto 1.75rem; max-width: 980px;
}
.crs-pill {
  border: 1px solid #d7def0; background: #fff; color: #284;
  color: #34507a; font-size: .8rem; font-weight: 600;
  padding: .45rem 1rem; border-radius: 30px; cursor: pointer;
  transition: all .15s;
}
.crs-pill:hover { border-color: #0031C4; color: #0031C4; }
.crs-pill.is-active { background: #0031C4; border-color: #0031C4; color: #fff; }
.crs-grid {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.25rem;
}
.crs-card {
  display: flex; flex-direction: column; background: #fff;
  border: 1px solid #eef0f8; border-radius: 14px; overflow: hidden;
  box-shadow: 0 3px 18px rgba(0,16,60,.08); text-decoration: none;
  transition: transform .2s, box-shadow .2s;
}
.crs-card:hover { transform: translateY(-3px); box-shadow: 0 10px 30px rgba(0,16,60,.15); }
.crs-card__img { width: 100%; height: 160px; object-fit: cover; display: block; }
.crs-card__ph {
  display: flex; align-items: center; justify-content: center;
  background: linear-gradient(135deg,#e8f0fe,#c7d7fc); color: #0031C4;
  font-size: 2.4rem; font-weight: 800;
}
.crs-card__body { padding: .85rem 1rem 1rem; display: flex; flex-direction: column; gap: .4rem; flex: 1; }
.crs-card__stream {
  font-size: .66rem; font-weight: 700; text-transform: uppercase;
  letter-spacing: .04em; color: #e30613;
}
.crs-card__title {
  font-size: .92rem; font-weight: 700; color: #0a2540; line-height: 1.35; margin: 0;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}
.crs-card__cta { margin-top: auto; padding-top: .5rem; font-size: .78rem; font-weight: 700; color: #0031C4; }
.crs-skel { background: #e8ecf4; animation: crs-pulse 1.2s ease-in-out infinite; }
.crs-card__body .crs-skel { margin-bottom: .4rem; }
.crs-msg { text-align: center; padding: 3rem 0; color: #5b6b80; font-size: .95rem; }
@media (max-width: 1100px) { .crs-grid { grid-template-columns: repeat(3, 1fr); } }
@media (max-width: 760px)  { .crs-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 460px)  { .crs-grid { grid-template-columns: 1fr; } }
`
